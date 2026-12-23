import fs from "node:fs";
import path from "node:path";
import {
  app,
  BrowserWindow,
  dialog,
  globalShortcut,
  ipcMain,
  Menu,
  nativeImage,
  Notification,
  screen,
  shell,
  Tray,
} from "electron";
import { ChronosDb } from "./db";
import { applyRoundedCorners, pinWidgetToDesktop } from "./win32Desktop";

let db: ChronosDb;
let mainWin: BrowserWindow | null = null;
let calWidget: BrowserWindow | null = null;
let tasksWidget: BrowserWindow | null = null;
let quickAddWin: BrowserWindow | null = null;
let tray: Tray | null = null;
let isQuitting = false;

const PRELOAD_PATH = path.join(__dirname, "preload.js");

function loadWindowRoute(win: BrowserWindow, windowType: string): void {
  const devUrl = process.env.ELECTRON_DEV_URL;
  if (devUrl) {
    win.loadURL(`${devUrl}/?window=${windowType}`);
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"), {
      query: { window: windowType },
    });
  }
}

function broadcast(channel: string, payload?: unknown): void {
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) {
      win.webContents.send(channel, payload);
    }
  }
}

function getAppIcon(): Electron.NativeImage {
  const icoPath = path.join(__dirname, "..", "assets", "icon.png");
  return nativeImage.createFromPath(icoPath);
}

function createMainWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 1024,
    minHeight: 680,
    frame: false,
    backgroundColor: "#141418",
    icon: getAppIcon(),
    show: true,
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  loadWindowRoute(win, "main");
  applyRoundedCorners(win);

  win.on("close", (e) => {
    if (!isQuitting) {
      e.preventDefault();
      win.hide();
    }
  });

  return win;
}

function createWidgets(): void {
  const primary = screen.getPrimaryDisplay();
  const { x: waX, y: waY, width: waW } = primary.workArea;
  const margin = 24;
  const widgetW = 292;
  const calH = 268;
  const tasksH = 340;
  const gap = 14;
  const posX = waX + waW - widgetW - margin;
  const posYCal = waY + margin;
  const posYTasks = posYCal + calH + gap;

  const widgetsVisible = db.getSetting("widgets_visible", "true") === "true";
  const widgetsLocked = db.getSetting("widgets_locked", "false") === "true";

  calWidget = new BrowserWindow({
    width: widgetW,
    height: calH,
    x: posX,
    y: posYCal,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    backgroundMaterial: "acrylic",
    roundedCorners: true,
    resizable: false,
    skipTaskbar: true,
    hasShadow: false,
    movable: !widgetsLocked,
    focusable: true,
    show: widgetsVisible,
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  loadWindowRoute(calWidget, "widget-calendar");
  calWidget.once("ready-to-show", () => {
    if (calWidget) pinWidgetToDesktop(calWidget);
  });

  tasksWidget = new BrowserWindow({
    width: widgetW,
    height: tasksH,
    x: posX,
    y: posYTasks,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    backgroundMaterial: "acrylic",
    roundedCorners: true,
    resizable: false,
    skipTaskbar: true,
    hasShadow: false,
    movable: !widgetsLocked,
    focusable: true,
    show: widgetsVisible,
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  loadWindowRoute(tasksWidget, "widget-tasks");
  tasksWidget.once("ready-to-show", () => {
    if (tasksWidget) pinWidgetToDesktop(tasksWidget);
  });
}

function createQuickAddWindow(): void {
  quickAddWin = new BrowserWindow({
    width: 620,
    height: 150,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    backgroundMaterial: "acrylic",
    roundedCorners: true,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    show: false,
    center: true,
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  loadWindowRoute(quickAddWin, "quick-add");
  quickAddWin.once("ready-to-show", () => {
    if (quickAddWin) applyRoundedCorners(quickAddWin);
  });
  quickAddWin.on("blur", () => {
    if (quickAddWin && quickAddWin.isVisible()) {
      quickAddWin.hide();
    }
  });
}

function toggleQuickAdd(): void {
  if (!quickAddWin) return;
  if (quickAddWin.isVisible()) {
    quickAddWin.hide();
  } else {
    quickAddWin.center();
    quickAddWin.show();
    quickAddWin.focus();
    quickAddWin.webContents.send("quick-add-opened");
  }
}

function toggleWidgetsVisibleState(): boolean {
  const next = db.getSetting("widgets_visible", "true") !== "true";
  db.setSetting("widgets_visible", next ? "true" : "false");
  for (const w of [calWidget, tasksWidget]) {
    if (w && !w.isDestroyed()) {
      if (next) {
        w.showInactive();
        pinWidgetToDesktop(w);
      } else {
        w.hide();
      }
    }
  }
  refreshTrayMenu();
  broadcast("db-updated");
  return next;
}

function toggleWidgetsLockedState(): boolean {
  const next = db.getSetting("widgets_locked", "false") !== "true";
  db.setSetting("widgets_locked", next ? "true" : "false");
  for (const w of [calWidget, tasksWidget]) {
    if (w && !w.isDestroyed()) {
      w.setMovable(!next);
    }
  }
  refreshTrayMenu();
  broadcast("db-updated");
  return next;
}

function setAutostartState(enabled: boolean): void {
  app.setLoginItemSettings({ openAtLogin: enabled });
  db.setSetting("autostart", enabled ? "true" : "false");
  refreshTrayMenu();
  broadcast("db-updated");
}

function refreshTrayMenu(): void {
  if (!tray) return;
  const widgetsVisible = db.getSetting("widgets_visible", "true") === "true";
  const widgetsLocked = db.getSetting("widgets_locked", "false") === "true";
  const autostart = db.getSetting("autostart", "false") === "true";

  const menu = Menu.buildFromTemplate([
    {
      label: "Open TaskOra",
      click: () => {
        if (mainWin) {
          mainWin.show();
          if (mainWin.isMinimized()) mainWin.restore();
          mainWin.focus();
        }
      },
    },
    {
      label: "Quick Add Task (Ctrl+Shift+Space)",
      click: () => toggleQuickAdd(),
    },
    { type: "separator" },
    {
      label: "Toggle Desktop Widgets",
      type: "checkbox",
      checked: widgetsVisible,
      click: () => toggleWidgetsVisibleState(),
    },
    {
      label: "Lock Widget Positions",
      type: "checkbox",
      checked: widgetsLocked,
      click: () => toggleWidgetsLockedState(),
    },
    {
      label: "Start with Windows",
      type: "checkbox",
      checked: autostart,
      click: () => setAutostartState(!autostart),
    },
    { type: "separator" },
    {
      label: "Quit",
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(menu);
}

function setupTray(): void {
  tray = new Tray(getAppIcon().resize({ width: 16, height: 16 }));
  tray.setToolTip("TaskOra — Personal Life OS");
  tray.on("click", () => {
    if (mainWin) {
      mainWin.show();
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    }
  });
  refreshTrayMenu();
}

function setupIpc(): void {
  ipcMain.handle("get-all-data", () => db.getAllData());

  ipcMain.handle("db-mutate", (_e, action: string, payload?: Record<string, unknown>) => {
    const res = db.mutate(action, payload ?? {});
    broadcast("db-updated");
    return res;
  });

  ipcMain.handle("create-task", (_e, input) => {
    const task = db.createTask(input);
    broadcast("db-updated");
    return task;
  });

  ipcMain.handle("update-task", (_e, input) => {
    db.updateTask(input);
    broadcast("db-updated");
  });

  ipcMain.handle("toggle-task", (_e, id: string) => {
    db.toggleTask(id);
    broadcast("db-updated");
  });

  ipcMain.handle("delete-task", (_e, id: string) => {
    db.deleteTask(id);
    broadcast("db-updated");
  });

  ipcMain.handle("create-event", (_e, input) => {
    const evt = db.createEvent(input);
    broadcast("db-updated");
    return evt;
  });

  ipcMain.handle("delete-event", (_e, id: string) => {
    db.deleteEvent(id);
    broadcast("db-updated");
  });

  ipcMain.handle(
    "schedule-task-on-calendar",
    (_e, taskId: string, date: string, startTime: string, endTime: string) => {
      db.scheduleTaskOnCalendar(taskId, date, startTime, endTime);
      broadcast("db-updated");
    }
  );

  ipcMain.handle("create-list", (_e, name: string, color: string) => {
    const list = db.createList(name, color);
    broadcast("db-updated");
    return list;
  });

  ipcMain.handle("delete-list", (_e, id: string) => {
    db.deleteList(id);
    broadcast("db-updated");
  });

  ipcMain.handle("set-selected-date", (_e, date: string | null) => {
    broadcast("selected-date-changed", date);
  });

  ipcMain.handle("toggle-widgets-visible", () => toggleWidgetsVisibleState());
  ipcMain.handle("toggle-widgets-locked", () => toggleWidgetsLockedState());

  ipcMain.handle("show-main-window", () => {
    if (mainWin) {
      mainWin.show();
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    }
  });

  ipcMain.handle("show-quick-add", () => {
    if (quickAddWin) {
      quickAddWin.center();
      quickAddWin.show();
      quickAddWin.focus();
      quickAddWin.webContents.send("quick-add-opened");
    }
  });

  ipcMain.handle("hide-quick-add", () => {
    quickAddWin?.hide();
  });

  ipcMain.handle("set-autostart-enabled", (_e, enabled: boolean) => {
    setAutostartState(enabled);
  });

  ipcMain.handle("open-external-url", async (_e, url: string) => {
    if (/^https?:\/\//i.test(url)) {
      await shell.openExternal(url);
    }
  });

  ipcMain.handle(
    "pick-file",
    async (_e, filters?: Array<{ name: string; extensions: string[] }>) => {
      const res = await dialog.showOpenDialog(mainWin!, {
        properties: ["openFile"],
        filters,
      });
      if (res.canceled || res.filePaths.length === 0) return null;
      return res.filePaths[0];
    }
  );

  ipcMain.handle("export-backup", async () => {
    const res = await dialog.showSaveDialog(mainWin!, {
      title: "Export TaskOra Backup",
      defaultPath: `taskora-backup-${new Date().toISOString().slice(0, 10)}.json`,
      filters: [{ name: "JSON Backup", extensions: ["json"] }],
    });
    if (res.canceled || !res.filePath) return false;
    fs.writeFileSync(res.filePath, db.exportJson(), "utf-8");
    return true;
  });

  ipcMain.handle("import-backup", async () => {
    const res = await dialog.showOpenDialog(mainWin!, {
      title: "Import TaskOra Backup",
      properties: ["openFile"],
      filters: [{ name: "JSON Backup", extensions: ["json"] }],
    });
    if (res.canceled || res.filePaths.length === 0) return false;
    const raw = fs.readFileSync(res.filePaths[0], "utf-8");
    db.importJson(raw);
    broadcast("db-updated");
    return true;
  });

  ipcMain.handle("window-control", (e, action: "minimize" | "toggleMaximize" | "hide") => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) return;
    if (action === "minimize") win.minimize();
    else if (action === "toggleMaximize") {
      if (win.isMaximized()) win.unmaximize();
      else win.maximize();
    } else if (action === "hide") {
      win.hide();
    }
  });
}

function startReminderLoop(): void {
  setInterval(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    const activeModes = db.getAllData().modes.filter((md) => md.active && md.muteNotifications);
    if (activeModes.length > 0) return;

    const due = db.popDueReminders(`${y}-${m}-${d}`, `${hh}:${mm}`);
    for (const item of due) {
      if (Notification.isSupported()) {
        new Notification({
          title: `TaskOra ${item.kind}`,
          body: item.title,
          icon: getAppIcon(),
        }).show();
      }
    }
  }, 15_000);
}

app.setAppUserModelId("com.taskora.desktop");

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWin) {
      mainWin.show();
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    }
  });

  app.whenReady().then(async () => {
    db = await ChronosDb.create(app.getPath("userData"));
    setupIpc();
    mainWin = createMainWindow();
    createWidgets();
    createQuickAddWindow();
    setupTray();
    startReminderLoop();

    globalShortcut.register("CommandOrControl+Shift+Space", () => {
      toggleQuickAdd();
    });
  });
}

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

app.on("before-quit", () => {
  isQuitting = true;
});

app.on("window-all-closed", () => {
  if (process.platform === "darwin" && isQuitting) {
    app.quit();
  }
});
