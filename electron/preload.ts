import { contextBridge, ipcRenderer } from "electron";

const api = {
  getAllData: () => ipcRenderer.invoke("get-all-data"),
  mutate: (action: string, payload?: unknown) => ipcRenderer.invoke("db-mutate", action, payload),
  createTask: (input: unknown) => ipcRenderer.invoke("create-task", input),
  updateTask: (input: unknown) => ipcRenderer.invoke("update-task", input),
  toggleTask: (id: string) => ipcRenderer.invoke("toggle-task", id),
  deleteTask: (id: string) => ipcRenderer.invoke("delete-task", id),
  createEvent: (input: unknown) => ipcRenderer.invoke("create-event", input),
  deleteEvent: (id: string) => ipcRenderer.invoke("delete-event", id),
  scheduleTaskOnCalendar: (
    taskId: string,
    date: string,
    startTime: string,
    endTime: string
  ) => ipcRenderer.invoke("schedule-task-on-calendar", taskId, date, startTime, endTime),
  createList: (name: string, color: string) => ipcRenderer.invoke("create-list", name, color),
  deleteList: (id: string) => ipcRenderer.invoke("delete-list", id),
  setSelectedDate: (date: string | null) => ipcRenderer.invoke("set-selected-date", date),
  toggleWidgetsVisible: () => ipcRenderer.invoke("toggle-widgets-visible"),
  toggleWidgetsLocked: () => ipcRenderer.invoke("toggle-widgets-locked"),
  showMainWindow: () => ipcRenderer.invoke("show-main-window"),
  showQuickAdd: () => ipcRenderer.invoke("show-quick-add"),
  hideQuickAdd: () => ipcRenderer.invoke("hide-quick-add"),
  setAutostartEnabled: (enabled: boolean) => ipcRenderer.invoke("set-autostart-enabled", enabled),
  openExternalUrl: (url: string) => ipcRenderer.invoke("open-external-url", url),
  pickFile: (filters?: Array<{ name: string; extensions: string[] }>) =>
    ipcRenderer.invoke("pick-file", filters),
  exportBackup: () => ipcRenderer.invoke("export-backup"),
  importBackup: () => ipcRenderer.invoke("import-backup"),
  windowControl: (action: "minimize" | "toggleMaximize" | "hide") =>
    ipcRenderer.invoke("window-control", action),
  onDbUpdated: (cb: () => void) => {
    const listener = () => cb();
    ipcRenderer.on("db-updated", listener);
    return () => ipcRenderer.removeListener("db-updated", listener);
  },
  onSelectedDateChanged: (cb: (date: string | null) => void) => {
    const listener = (_e: Electron.IpcRendererEvent, date: string | null) => cb(date);
    ipcRenderer.on("selected-date-changed", listener);
    return () => ipcRenderer.removeListener("selected-date-changed", listener);
  },
  onQuickAddOpened: (cb: () => void) => {
    const listener = () => cb();
    ipcRenderer.on("quick-add-opened", listener);
    return () => ipcRenderer.removeListener("quick-add-opened", listener);
  },
};

contextBridge.exposeInMainWorld("chronos", api);
