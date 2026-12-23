import { useCallback, useEffect, useState } from "react";
import { AppData, Attachment, Priority, Recurrence, Subtask } from "../types";

const EMPTY_DATA: AppData = {
  tasks: [],
  events: [],
  lists: [],
  reminders: [],
  notes: [],
  modes: [],
  routines: [],
  courses: [],
  plans: [],
  trackers: [],
  trackerLogs: [],
  transactions: [],
  healthMeasurements: [],
  workouts: [],
  radialShortcuts: [],
  yogaSessions: [],
  settings: {},
};

export function useChronosData() {
  const [data, setData] = useState<AppData>(EMPTY_DATA);
  const [selectedDate, setSelectedDateState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await window.chronos.getAllData();
      setData(res);
    } catch (err) {
      console.error("Failed to load TaskOra data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const unlistenDb = window.chronos.onDbUpdated(() => refresh());
    const unlistenDate = window.chronos.onSelectedDateChanged((date) => {
      setSelectedDateState(date ?? null);
    });
    return () => {
      unlistenDb();
      unlistenDate();
    };
  }, [refresh]);

  const mutate = useCallback(async (action: string, payload?: unknown) => {
    return window.chronos.mutate(action, payload);
  }, []);

  const createTask = useCallback(
    async (input: {
      title: string;
      notes?: string;
      startDate?: string | null;
      dueDate?: string | null;
      reminderTime?: string | null;
      priority?: Priority;
      tags?: string[];
      recurrence?: Recurrence;
      listId?: string;
      subtasks?: Subtask[];
      attachments?: Attachment[];
      planId?: string | null;
    }) => window.chronos.createTask(input),
    []
  );

  const updateTask = useCallback(
    async (input: {
      id: string;
      title?: string;
      notes?: string;
      completed?: boolean;
      startDate?: string | null;
      dueDate?: string | null;
      reminderTime?: string | null;
      priority?: Priority;
      tags?: string[];
      recurrence?: Recurrence;
      listId?: string;
      subtasks?: Subtask[];
      attachments?: Attachment[];
      planId?: string | null;
    }) => window.chronos.updateTask(input),
    []
  );

  const toggleTask = useCallback(async (id: string) => window.chronos.toggleTask(id), []);
  const deleteTask = useCallback(async (id: string) => window.chronos.deleteTask(id), []);

  const createEvent = useCallback(
    async (input: {
      title: string;
      date: string;
      startTime: string;
      endTime: string;
      color?: string;
      location?: string;
      notes?: string;
      attachments?: Attachment[];
      taskId?: string | null;
    }) => window.chronos.createEvent(input),
    []
  );

  const deleteEvent = useCallback(async (id: string) => window.chronos.deleteEvent(id), []);

  const scheduleTaskOnCalendar = useCallback(
    async (taskId: string, date: string, startTime: string, endTime: string) =>
      window.chronos.scheduleTaskOnCalendar(taskId, date, startTime, endTime),
    []
  );

  const createList = useCallback(
    async (name: string, color: string) => window.chronos.createList(name, color),
    []
  );
  const deleteList = useCallback(async (id: string) => window.chronos.deleteList(id), []);

  const setSelectedDate = useCallback(async (date: string | null) => {
    setSelectedDateState(date);
    await window.chronos.setSelectedDate(date);
  }, []);

  const toggleWidgetsVisible = useCallback(
    async () => window.chronos.toggleWidgetsVisible(),
    []
  );
  const toggleWidgetsLocked = useCallback(
    async () => window.chronos.toggleWidgetsLocked(),
    []
  );
  const showMainWindow = useCallback(async () => window.chronos.showMainWindow(), []);
  const showQuickAdd = useCallback(async () => window.chronos.showQuickAdd(), []);
  const hideQuickAdd = useCallback(async () => window.chronos.hideQuickAdd(), []);
  const setAutostartEnabled = useCallback(
    async (enabled: boolean) => window.chronos.setAutostartEnabled(enabled),
    []
  );
  const openExternalUrl = useCallback(
    async (url: string) => window.chronos.openExternalUrl(url),
    []
  );
  const pickFile = useCallback(
    async (filters?: Array<{ name: string; extensions: string[] }>) =>
      window.chronos.pickFile(filters),
    []
  );
  const exportBackup = useCallback(async () => window.chronos.exportBackup(), []);
  const importBackup = useCallback(async () => window.chronos.importBackup(), []);

  return {
    data,
    loading,
    selectedDate,
    refresh,
    mutate,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
    createEvent,
    deleteEvent,
    scheduleTaskOnCalendar,
    createList,
    deleteList,
    setSelectedDate,
    toggleWidgetsVisible,
    toggleWidgetsLocked,
    showMainWindow,
    showQuickAdd,
    hideQuickAdd,
    setAutostartEnabled,
    openExternalUrl,
    pickFile,
    exportBackup,
    importBackup,
  };
}
