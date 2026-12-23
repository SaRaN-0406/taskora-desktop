use chrono::Local;
use rusqlite::{params, Connection, Result};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::Mutex;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Subtask {
    pub id: String,
    pub title: String,
    pub completed: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Task {
    pub id: String,
    pub title: String,
    pub notes: String,
    pub completed: bool,
    pub due_date: Option<String>,
    pub reminder_time: Option<String>,
    pub priority: String,
    pub tags: Vec<String>,
    pub recurrence: String,
    pub list_id: String,
    pub subtasks: Vec<Subtask>,
    pub notified: bool,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CalendarEvent {
    pub id: String,
    pub title: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
    pub color: String,
    pub notes: String,
    pub task_id: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TaskList {
    pub id: String,
    pub name: String,
    pub color: String,
    pub icon: String,
    pub sort_order: i32,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppData {
    pub tasks: Vec<Task>,
    pub events: Vec<CalendarEvent>,
    pub lists: Vec<TaskList>,
    pub settings: HashMap<String, String>,
}

pub struct DbState {
    pub conn: Mutex<Connection>,
}

pub fn init_db(db_path: PathBuf) -> Result<Connection> {
    if let Some(parent) = db_path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    let conn = Connection::open(db_path)?;
    conn.execute_batch(
        "
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS lists (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            color TEXT NOT NULL DEFAULT '#D4A359',
            icon TEXT NOT NULL DEFAULT 'folder',
            sort_order INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS tasks (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            notes TEXT NOT NULL DEFAULT '',
            completed INTEGER NOT NULL DEFAULT 0,
            due_date TEXT,
            reminder_time TEXT,
            priority TEXT NOT NULL DEFAULT 'none',
            tags TEXT NOT NULL DEFAULT '[]',
            recurrence TEXT NOT NULL DEFAULT 'none',
            list_id TEXT NOT NULL DEFAULT 'inbox',
            subtasks TEXT NOT NULL DEFAULT '[]',
            notified INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS events (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            date TEXT NOT NULL,
            start_time TEXT NOT NULL,
            end_time TEXT NOT NULL,
            color TEXT NOT NULL DEFAULT '#D4A359',
            notes TEXT NOT NULL DEFAULT '',
            task_id TEXT,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
        ",
    )?;

    seed_if_empty(&conn)?;
    Ok(conn)
}

fn seed_if_empty(conn: &Connection) -> Result<()> {
    let task_count: i64 = conn.query_row("SELECT COUNT(*) FROM tasks", [], |r| r.get(0))?;
    let list_count: i64 = conn.query_row("SELECT COUNT(*) FROM lists", [], |r| r.get(0))?;

    let now = Local::now();
    let today = now.format("%Y-%m-%d").to_string();
    let tomorrow = (now + chrono::Duration::days(1))
        .format("%Y-%m-%d")
        .to_string();
    let now_iso = now.to_rfc3339();

    if list_count == 0 {
        let lists = vec![
            ("work", "Work", "#D4A359", "briefcase", 1),
            ("design", "Design", "#A78BFA", "sparkles", 2),
            ("personal", "Personal", "#60A5FA", "user", 3),
        ];
        for (id, name, color, icon, order) in lists {
            conn.execute(
                "INSERT INTO lists (id, name, color, icon, sort_order, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
                params![id, name, color, icon, order, now_iso],
            )?;
        }
    }

    if task_count == 0 {
        let seed_tasks = vec![
            (
                "task-seed-1",
                "Review design proposal",
                "Check typography, spacing, and gold accent tokens across widgets.",
                Some(today.as_str()),
                None,
                "high",
                r#"["Design"]"#,
                "none",
                "design",
                r#"[{"id":"sub-1","title":"Verify acrylic blur contrast","completed":true},{"id":"sub-2","title":"Sign off final mockups","completed":false}]"#,
            ),
            (
                "task-seed-2",
                "Team sync",
                "Weekly sprint alignment with engineering and product.",
                Some(today.as_str()),
                Some("11:30"),
                "medium",
                r#"["Work","Meeting"]"#,
                "weekly",
                "work",
                r#"[]"#,
            ),
            (
                "task-seed-3",
                "Update project documentation",
                "Document SQLite schema and IPC event contracts.",
                Some(today.as_str()),
                None,
                "low",
                r#"["Docs"]"#,
                "none",
                "work",
                r#"[]"#,
            ),
            (
                "task-seed-4",
                "Code review & testing",
                "Verify multi-window sync and global shortcut behavior.",
                Some(today.as_str()),
                None,
                "medium",
                r#"["Engineering"]"#,
                "daily",
                "work",
                r#"[]"#,
            ),
            (
                "task-seed-5",
                "Prepare Q4 roadmap slides",
                "Outline milestones for desktop widget ecosystem.",
                Some(tomorrow.as_str()),
                Some("14:00"),
                "high",
                r#"["Work","Strategy"]"#,
                "none",
                "work",
                r#"[]"#,
            ),
            (
                "task-seed-6",
                "Evening run & mobility",
                "5km around the park.",
                Some(tomorrow.as_str()),
                Some("18:30"),
                "low",
                r#"["Health"]"#,
                "daily",
                "personal",
                r#"[]"#,
            ),
            (
                "task-seed-7",
                "Organize desktop wallpaper pack",
                "",
                None,
                None,
                "none",
                r#"["Personal"]"#,
                "none",
                "inbox",
                r#"[]"#,
            ),
        ];

        for (id, title, notes, due, rem, prio, tags, rec, list_id, subtasks) in seed_tasks {
            conn.execute(
                "INSERT INTO tasks (id, title, notes, completed, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, notified, created_at, updated_at)
                 VALUES (?1, ?2, ?3, 0, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 0, ?11, ?11)",
                params![id, title, notes, due, rem, prio, tags, rec, list_id, subtasks, now_iso],
            )?;
        }

        // Seed calendar events
        conn.execute(
            "INSERT INTO events (id, title, date, start_time, end_time, color, notes, task_id, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![
                "evt-seed-1",
                "Team sync",
                today,
                "11:30",
                "12:30",
                "#D4A359",
                "Weekly sprint alignment",
                Some("task-seed-2"),
                now_iso
            ],
        )?;
        conn.execute(
            "INSERT INTO events (id, title, date, start_time, end_time, color, notes, task_id, created_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)",
            params![
                "evt-seed-2",
                "Design Critique",
                today,
                "15:00",
                "16:00",
                "#A78BFA",
                "Review widget acrylic polish",
                Option::<String>::None,
                now_iso
            ],
        )?;
    }

    // Default settings
    let defaults = [
        ("widgets_visible", "true"),
        ("widgets_locked", "false"),
        ("autostart", "false"),
    ];
    for (k, v) in defaults {
        conn.execute(
            "INSERT OR IGNORE INTO settings (key, value) VALUES (?1, ?2)",
            params![k, v],
        )?;
    }

    Ok(())
}

pub fn load_all_data(conn: &Connection) -> Result<AppData> {
    let mut task_stmt = conn.prepare(
        "SELECT id, title, notes, completed, due_date, reminder_time, priority, tags, recurrence, list_id, subtasks, notified, created_at, updated_at
         FROM tasks ORDER BY completed ASC, CASE WHEN due_date IS NULL THEN 1 ELSE 0 END, due_date ASC, CASE WHEN reminder_time IS NULL THEN 1 ELSE 0 END, reminder_time ASC, created_at DESC",
    )?;
    let tasks = task_stmt
        .query_map([], |row| {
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
        })?
        .collect::<Result<Vec<_>>>()?;

    let mut evt_stmt = conn.prepare(
        "SELECT id, title, date, start_time, end_time, color, notes, task_id, created_at FROM events ORDER BY date ASC, start_time ASC",
    )?;
    let events = evt_stmt
        .query_map([], |row| {
            Ok(CalendarEvent {
                id: row.get(0)?,
                title: row.get(1)?,
                date: row.get(2)?,
                start_time: row.get(3)?,
                end_time: row.get(4)?,
                color: row.get(5)?,
                notes: row.get(6)?,
                task_id: row.get(7)?,
                created_at: row.get(8)?,
            })
        })?
        .collect::<Result<Vec<_>>>()?;

    let mut list_stmt = conn.prepare(
        "SELECT id, name, color, icon, sort_order, created_at FROM lists ORDER BY sort_order ASC, created_at ASC",
    )?;
    let lists = list_stmt
        .query_map([], |row| {
            Ok(TaskList {
                id: row.get(0)?,
                name: row.get(1)?,
                color: row.get(2)?,
                icon: row.get(3)?,
                sort_order: row.get(4)?,
                created_at: row.get(5)?,
            })
        })?
        .collect::<Result<Vec<_>>>()?;

    let mut set_stmt = conn.prepare("SELECT key, value FROM settings")?;
    let mut settings = HashMap::new();
    let rows = set_stmt.query_map([], |row| {
        Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?))
    })?;
    for r in rows {
        if let Ok((k, v)) = r {
            settings.insert(k, v);
        }
    }

    Ok(AppData {
        tasks,
        events,
        lists,
        settings,
    })
}
