mod db;
mod win32_desktop;

use chrono::Local;
use db::{load_all_data, AppData, CalendarEvent, DbState, Subtask, Task, TaskList};
use rusqlite::params;
use serde::Deserialize;
use std::sync::{Arc, Mutex};
use tauri::{
    menu::{CheckMenuItem, Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Emitter, Manager, State, WindowEvent,
};
use tauri_plugin_autostart::ManagerExt;
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};
use tauri_plugin_notification::NotificationExt;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateTaskInput {
    pub title: String,
    pub notes: Option<String>,
    pub due_date: Option<String>,
    pub reminder_time: Option<String>,
    pub priority: Option<String>,
    pub tags: Option<Vec<String>>,
    pub recurrence: Option<String>,
    pub list_id: Option<String>,
    pub subtasks: Option<Vec<Subtask>>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateTaskInput {
    pub id: String,
    pub title: Option<String>,
    pub notes: Option<String>,
    pub completed: Option<bool>,
    pub due_date: Option<Option<String>>,
    pub reminder_time: Option<Option<String>>,
    pub priority: Option<String>,
    pub tags: Option<Vec<String>>,
    pub recurrence: Option<String>,
    pub list_id: Option<String>,
    pub subtasks: Option<Vec<Subtask>>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateEventInput {
    pub title: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
    pub color: Option<String>,
    pub notes: Option<String>,
    pub task_id: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateListInput {
    pub name: String,
    pub color: String,
    pub icon: Option<String>,
}

fn gen_id(prefix: &str) -> String {
    let ts = Local::now().timestamp_nanos_opt().unwrap_or(0);
    format!("{}-{}", prefix, ts)
}

fn emit_sync(app: &AppHandle) {
    let _ = app.emit("db-updated", ());
}

#[tauri::command]
fn get_all_data(state: State<DbState>) -> Result<AppData, String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    load_all_data(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
fn create_task(app: AppHandle, state: State<DbState>, input: CreateTaskInput) -> Result<Task, String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let id = gen_id("task");
    let now_iso = Local::now().to_rfc3339();
    let notes = input.notes.unwrap_or_default();
    let priority = input.priority.unwrap_or_else(|| "none".to_string());
    let tags = input.tags.unwrap_or_default();
    let recurrence = input.recurrence.unwrap_or_else(|| "none".to_string());
    let list_id = input.list_id.unwrap_or_else(|| "inbox".to_string());
    let subtasks = input.subtasks.unwrap_or_default();

    let tags_json = serde_json::to_string(&tags).map_err(|e| e.to_string())?;
    let subtasks_json = serde_json::to_string(&subtasks).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO tasks (id, title, notes, completed, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, notified, created_at, updated_at)
         VALUES (?1, ?2, ?3, 0, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 0, ?11, ?11)",
        params![
            id,
            input.title,
            notes,
            input.due_date,
            input.reminder_time,
            priority,
            tags_json,
            recurrence,
            list_id,
            subtasks_json,
            now_iso
        ],
    )
    .map_err(|e| e.to_string())?;

    let task = Task {
        id,
        title: input.title,
        notes,
        completed: false,
        due_date: input.due_date,
        reminder_time: input.reminder_time,
        priority,
        tags,
        recurrence,
        list_id,
        subtasks,
        notified: false,
        created_at: now_iso.clone(),
        updated_at: now_iso,
    };

    emit_sync(&app);
    Ok(task)
}

#[tauri::command]
fn update_task(app: AppHandle, state: State<DbState>, input: UpdateTaskInput) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let now_iso = Local::now().to_rfc3339();

    let mut current: Task = conn
        .query_row(
            "SELECT id, title, notes, completed, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, notified, created_at, updated_at FROM tasks WHERE id = ?1",
            params![input.id],
            |row| {
                let tags_str: String = row.get(7)?;
                let subtasks_str: String = row.get(10)?;
                Ok(Task {
                    id: row.get(0)?,
                    title: row.get(1)?,
                    notes: row.get(2)?,
                    completed: row.get::<_, i32>(3)? != 0,
                    due_date: row.get(4)?,
                    reminder_time: row.get(5)?,
                    priority: row.get(6)?,
                    tags: serde_json::from_str(&tags_str).unwrap_or_default(),
                    recurrence: row.get(8)?,
                    list_id: row.get(9)?,
                    subtasks: serde_json::from_str(&subtasks_str).unwrap_or_default(),
                    notified: row.get::<_, i32>(11)? != 0,
                    created_at: row.get(12)?,
                    updated_at: row.get(13)?,
                })
            },
        )
        .map_err(|e| e.to_string())?;

    if let Some(t) = input.title {
        current.title = t;
    }
    if let Some(n) = input.notes {
        current.notes = n;
    }
    if let Some(c) = input.completed {
        current.completed = c;
    }
    if let Some(dd) = input.due_date {
        current.due_date = dd;
        current.notified = false;
    }
    if let Some(rt) = input.reminder_time {
        current.reminder_time = rt;
        current.notified = false;
    }
    if let Some(p) = input.priority {
        current.priority = p;
    }
    if let Some(tags) = input.tags {
        current.tags = tags;
    }
    if let Some(rec) = input.recurrence {
        current.recurrence = rec;
    }
    if let Some(lid) = input.list_id {
        current.list_id = lid;
    }
    if let Some(sub) = input.subtasks {
        current.subtasks = sub;
    }

    let tags_json = serde_json::to_string(&current.tags).map_err(|e| e.to_string())?;
    let subtasks_json = serde_json::to_string(&current.subtasks).map_err(|e| e.to_string())?;

    conn.execute(
        "UPDATE tasks SET title=?1, notes=?2, completed=?3, due_date=?4, reminder_time=?5, priority=?6, tags=?7, recurrence=?8, list_id=?9, subtasks=?10, notified=?11, updated_at=?12 WHERE id=?13",
        params![
            current.title,
            current.notes,
            if current.completed { 1 } else { 0 },
            current.due_date,
            current.reminder_time,
            current.priority,
            tags_json,
            current.recurrence,
            current.list_id,
            subtasks_json,
            if current.notified { 1 } else { 0 },
            now_iso,
            current.id
        ],
    )
    .map_err(|e| e.to_string())?;

    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn toggle_task(app: AppHandle, state: State<DbState>, id: String) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let now_iso = Local::now().to_rfc3339();
    conn.execute(
        "UPDATE tasks SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END, updated_at = ?1 WHERE id = ?2",
        params![now_iso, id],
    )
    .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn delete_task(app: AppHandle, state: State<DbState>, id: String) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    conn.execute("DELETE FROM tasks WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn create_event(
    app: AppHandle,
    state: State<DbState>,
    input: CreateEventInput,
) -> Result<CalendarEvent, String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let id = gen_id("evt");
    let now_iso = Local::now().to_rfc3339();
    let color = input.color.unwrap_or_else(|| "#D4A359".to_string());
    let notes = input.notes.unwrap_or_default();

    conn.execute(
        "INSERT INTO events (id, title, date, start_time, end_time, color, notes, task_id, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
        params![
            id,
            input.title,
            input.date,
            input.start_time,
            input.end_time,
            color,
            notes,
            input.task_id,
            now_iso
        ],
    )
    .map_err(|e| e.to_string())?;

    let evt = CalendarEvent {
        id,
        title: input.title,
        date: input.date,
        start_time: input.start_time,
        end_time: input.end_time,
        color,
        notes,
        task_id: input.task_id,
        created_at: now_iso,
    };

    emit_sync(&app);
    Ok(evt)
}

#[tauri::command]
fn delete_event(app: AppHandle, state: State<DbState>, id: String) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    conn.execute("DELETE FROM events WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn schedule_task_on_calendar(
    app: AppHandle,
    state: State<DbState>,
    task_id: String,
    date: String,
    start_time: String,
    end_time: String,
) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let now_iso = Local::now().to_rfc3339();
    let title: String = conn
        .query_row("SELECT title FROM tasks WHERE id = ?1", params![task_id], |r| r.get(0))
        .map_err(|e| e.to_string())?;

    conn.execute(
        "UPDATE tasks SET due_date = ?1, reminder_time = ?2, notified = 0, updated_at = ?3 WHERE id = ?4",
        params![date, start_time, now_iso, task_id],
    )
    .map_err(|e| e.to_string())?;

    let evt_id = gen_id("evt");
    conn.execute(
        "INSERT INTO events (id, title, date, start_time, end_time, color, notes, task_id, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, '#D4A359', '', ?6, ?7)",
        params![evt_id, title, date, start_time, end_time, task_id, now_iso],
    )
    .map_err(|e| e.to_string())?;

    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn create_list(
    app: AppHandle,
    state: State<DbState>,
    input: CreateListInput,
) -> Result<TaskList, String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    let id = gen_id("list");
    let now_iso = Local::now().to_rfc3339();
    let icon = input.icon.unwrap_or_else(|| "folder".to_string());
    let max_order: i32 = conn
        .query_row("SELECT COALESCE(MAX(sort_order), 0) FROM lists", [], |r| r.get(0))
        .unwrap_or(0);

    conn.execute(
        "INSERT INTO lists (id, name, color, icon, sort_order, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        params![id, input.name, input.color, icon, max_order + 1, now_iso],
    )
    .map_err(|e| e.to_string())?;

    let list = TaskList {
        id,
        name: input.name,
        color: input.color,
        icon,
        sort_order: max_order + 1,
        created_at: now_iso,
    };

    emit_sync(&app);
    Ok(list)
}

#[tauri::command]
fn delete_list(app: AppHandle, state: State<DbState>, id: String) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    conn.execute("UPDATE tasks SET list_id = 'inbox' WHERE list_id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    conn.execute("DELETE FROM lists WHERE id = ?1", params![id])
        .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn set_selected_date(app: AppHandle, date: Option<String>) {
    let _ = app.emit("selected-date-changed", date);
}

#[tauri::command]
fn set_setting(app: AppHandle, state: State<DbState>, key: String, value: String) -> Result<(), String> {
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    conn.execute(
        "INSERT INTO settings (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        params![key, value],
    )
    .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

#[tauri::command]
fn toggle_widgets_visible(app: AppHandle, state: State<DbState>) -> Result<bool, String> {
    let new_val = {
        let conn = state.conn.lock().map_err(|e| e.to_string())?;
        let cur: String = conn
            .query_row("SELECT value FROM settings WHERE key='widgets_visible'", [], |r| r.get(0))
            .unwrap_or_else(|_| "true".to_string());
        let next = cur != "true";
        conn.execute(
            "INSERT INTO settings (key, value) VALUES ('widgets_visible', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            params![if next { "true" } else { "false" }],
        )
        .map_err(|e| e.to_string())?;
        next
    };

    for label in ["widget-calendar", "widget-tasks"] {
        if let Some(w) = app.get_webview_window(label) {
            if new_val {
                let _ = w.show();
                win32_desktop::configure_widget_window(&w);
            } else {
                let _ = w.hide();
            }
        }
    }
    emit_sync(&app);
    Ok(new_val)
}

#[tauri::command]
fn toggle_widgets_locked(app: AppHandle, state: State<DbState>) -> Result<bool, String> {
    let new_val = {
        let conn = state.conn.lock().map_err(|e| e.to_string())?;
        let cur: String = conn
            .query_row("SELECT value FROM settings WHERE key='widgets_locked'", [], |r| r.get(0))
            .unwrap_or_else(|_| "false".to_string());
        let next = cur != "true";
        conn.execute(
            "INSERT INTO settings (key, value) VALUES ('widgets_locked', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            params![if next { "true" } else { "false" }],
        )
        .map_err(|e| e.to_string())?;
        next
    };
    emit_sync(&app);
    Ok(new_val)
}

#[tauri::command]
fn show_main_window(app: AppHandle) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
    }
}

#[tauri::command]
fn show_quick_add(app: AppHandle) {
    if let Some(w) = app.get_webview_window("quick-add") {
        let _ = w.center();
        let _ = w.show();
        let _ = w.set_focus();
        let _ = app.emit_to("quick-add", "quick-add-opened", ());
    }
}

#[tauri::command]
fn hide_quick_add(app: AppHandle) {
    if let Some(w) = app.get_webview_window("quick-add") {
        let _ = w.hide();
    }
}

#[tauri::command]
fn set_autostart_enabled(app: AppHandle, state: State<DbState>, enabled: bool) -> Result<(), String> {
    let autostart_manager = app.autolaunch();
    if enabled {
        let _ = autostart_manager.enable();
    } else {
        let _ = autostart_manager.disable();
    }
    let conn = state.conn.lock().map_err(|e| e.to_string())?;
    conn.execute(
        "INSERT INTO settings (key, value) VALUES ('autostart', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        params![if enabled { "true" } else { "false" }],
    )
    .map_err(|e| e.to_string())?;
    emit_sync(&app);
    Ok(())
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(|app, shortcut, event| {
                    if event.state() == ShortcutState::Pressed {
                        let target = Shortcut::new(
                            Some(Modifiers::CONTROL | Modifiers::SHIFT),
                            Code::Space,
                        );
                        if shortcut == &target {
                            if let Some(w) = app.get_webview_window("quick-add") {
                                if w.is_visible().unwrap_or(false) {
                                    let _ = w.hide();
                                } else {
                                    let _ = w.center();
                                    let _ = w.show();
                                    let _ = w.set_focus();
                                    let _ = app.emit_to("quick-add", "quick-add-opened", ());
                                }
                            }
                        }
                    }
                })
                .build(),
        )
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir()?;
            let db_path = app_data_dir.join("chronos.db");
            let conn = db::init_db(db_path).expect("Failed to initialize SQLite database");

            let widgets_visible: bool = conn
                .query_row("SELECT value FROM settings WHERE key='widgets_visible'", [], |r| r.get::<_, String>(0))
                .map(|v| v == "true")
                .unwrap_or(true);
            let widgets_locked: bool = conn
                .query_row("SELECT value FROM settings WHERE key='widgets_locked'", [], |r| r.get::<_, String>(0))
                .map(|v| v == "true")
                .unwrap_or(false);
            let autostart_on: bool = conn
                .query_row("SELECT value FROM settings WHERE key='autostart'", [], |r| r.get::<_, String>(0))
                .map(|v| v == "true")
                .unwrap_or(false);

            app.manage(DbState {
                conn: Mutex::new(conn),
            });

            // Position & configure desktop widgets
            win32_desktop::position_widgets_on_primary_monitor(app.handle());
            for label in ["widget-calendar", "widget-tasks"] {
                if let Some(w) = app.get_webview_window(label) {
                    win32_desktop::configure_widget_window(&w);
                    if !widgets_visible {
                        let _ = w.hide();
                    }
                }
            }
            if let Some(qa) = app.get_webview_window("quick-add") {
                win32_desktop::configure_quick_add_window(&qa);
            }

            // Register global shortcut Ctrl+Shift+Space
            let shortcut = Shortcut::new(Some(Modifiers::CONTROL | Modifiers::SHIFT), Code::Space);
            let _ = app.global_shortcut().register(shortcut);

            // System Tray setup
            let open_item = MenuItem::with_id(app, "open_app", "Open App", true, None::<&str>)?;
            let quick_add_item = MenuItem::with_id(
                app,
                "quick_add",
                "Quick Add Task (Ctrl+Shift+Space)",
                true,
                None::<&str>,
            )?;
            let toggle_widgets_item = CheckMenuItem::with_id(
                app,
                "toggle_widgets",
                "Toggle Desktop Widgets",
                true,
                widgets_visible,
                None::<&str>,
            )?;
            let lock_widgets_item = CheckMenuItem::with_id(
                app,
                "lock_widgets",
                "Lock Widget Positions",
                true,
                widgets_locked,
                None::<&str>,
            )?;
            let autostart_item = CheckMenuItem::with_id(
                app,
                "autostart",
                "Start with Windows",
                true,
                autostart_on,
                None::<&str>,
            )?;
            let sep = PredefinedMenuItem::separator(app)?;
            let quit_item = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;

            let tray_menu = Menu::with_items(
                app,
                &[
                    &open_item,
                    &quick_add_item,
                    &sep,
                    &toggle_widgets_item,
                    &lock_widgets_item,
                    &autostart_item,
                    &sep,
                    &quit_item,
                ],
            )?;

            let toggle_widgets_ref = Arc::new(toggle_widgets_item);
            let lock_widgets_ref = Arc::new(lock_widgets_item);
            let autostart_ref = Arc::new(autostart_item);

            let icon = app.default_window_icon().cloned().unwrap();
            TrayIconBuilder::new()
                .icon(icon)
                .tooltip("Chronos — Task & Calendar")
                .menu(&tray_menu)
                .show_menu_on_left_click(false)
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        let app = tray.app_handle();
                        if let Some(w) = app.get_webview_window("main") {
                            let _ = w.show();
                            let _ = w.unminimize();
                            let _ = w.set_focus();
                        }
                    }
                })
                .on_menu_event(move |app, event| match event.id.as_ref() {
                    "open_app" => {
                        if let Some(w) = app.get_webview_window("main") {
                            let _ = w.show();
                            let _ = w.unminimize();
                            let _ = w.set_focus();
                        }
                    }
                    "quick_add" => {
                        if let Some(w) = app.get_webview_window("quick-add") {
                            let _ = w.center();
                            let _ = w.show();
                            let _ = w.set_focus();
                            let _ = app.emit_to("quick-add", "quick-add-opened", ());
                        }
                    }
                    "toggle_widgets" => {
                        let state: State<DbState> = app.state();
                        if let Ok(visible) = toggle_widgets_visible(app.clone(), state) {
                            let _ = toggle_widgets_ref.set_checked(visible);
                        }
                    }
                    "lock_widgets" => {
                        let state: State<DbState> = app.state();
                        if let Ok(locked) = toggle_widgets_locked(app.clone(), state) {
                            let _ = lock_widgets_ref.set_checked(locked);
                        }
                    }
                    "autostart" => {
                        let state: State<DbState> = app.state();
                        let next = {
                            let conn = state.conn.lock().unwrap();
                            let cur: String = conn
                                .query_row("SELECT value FROM settings WHERE key='autostart'", [], |r| r.get(0))
                                .unwrap_or_else(|_| "false".to_string());
                            cur != "true"
                        };
                        let _ = set_autostart_enabled(app.clone(), state, next);
                        let _ = autostart_ref.set_checked(next);
                    }
                    "quit" => {
                        app.exit(0);
                    }
                    _ => {}
                })
                .build(app)?;

            // Background thread for native Windows toast reminder notifications
            let app_handle = app.handle().clone();
            std::thread::spawn(move || loop {
                std::thread::sleep(std::time::Duration::from_secs(20));
                let now = Local::now();
                let today_str = now.format("%Y-%m-%d").to_string();
                let time_str = now.format("%H:%M").to_string();

                let state: State<DbState> = app_handle.state();
                let due_tasks: Vec<(String, String)> = {
                    if let Ok(conn) = state.conn.lock() {
                        let mut found = Vec::new();
                        if let Ok(mut stmt) = conn.prepare(
                            "SELECT id, title FROM tasks WHERE completed = 0 AND notified = 0 AND due_date = ?1 AND reminder_time = ?2",
                        ) {
                            if let Ok(rows) = stmt.query_map(params![today_str, time_str], |r| {
                                Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?))
                            }) {
                                for r in rows.flatten() {
                                    found.push(r);
                                }
                            }
                        }
                        for (id, _) in &found {
                            let _ = conn.execute(
                                "UPDATE tasks SET notified = 1 WHERE id = ?1",
                                params![id],
                            );
                        }
                        found
                    } else {
                        Vec::new()
                    }
                };

                for (_id, title) in due_tasks {
                    let _ = app_handle
                        .notification()
                        .builder()
                        .title("Chronos Reminder")
                        .body(&title)
                        .show();
                }
            });

            Ok(())
        })
        .on_window_event(|window, event| {
            if window.label() == "main" {
                if let WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    let _ = window.hide();
                }
            }
        })
        .invoke_handler(tauri::generate_handler![
            get_all_data,
            create_task,
            update_task,
            toggle_task,
            delete_task,
            create_event,
            delete_event,
            schedule_task_on_calendar,
            create_list,
            delete_list,
            set_selected_date,
            set_setting,
            toggle_widgets_visible,
            toggle_widgets_locked,
            show_main_window,
            show_quick_add,
            hide_quick_add,
            set_autostart_enabled
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
