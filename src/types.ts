export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  path: string;
  type: "file" | "image" | "audio" | "link";
}

export type Priority = "high" | "medium" | "low" | "none";
export type Recurrence = "none" | "daily" | "weekly" | "monthly";

export interface Task {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
  startDate: string | null;
  dueDate: string | null;
  reminderTime: string | null;
  priority: Priority;
  tags: string[];
  recurrence: Recurrence;
  listId: string;
  subtasks: Subtask[];
  attachments: Attachment[];
  planId: string | null;
  notified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  color: string;
  location: string;
  notes: string;
  attachments: Attachment[];
  taskId: string | null;
  createdAt: string;
}

export interface TaskList {
  id: string;
  name: string;
  color: string;
  icon: string;
  sortOrder: number;
  createdAt: string;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  time: string;
  repeatRule: "once" | "daily" | "weekly" | "monthly" | "custom";
  customDays: string[];
  priority: Priority;
  completed: boolean;
  snoozedUntil: string | null;
  notified: boolean;
  createdAt: string;
}

export type NoteBlockType =
  | "text"
  | "heading"
  | "checklist"
  | "image"
  | "audio"
  | "document"
  | "link";

export interface NoteBlock {
  id: string;
  type: NoteBlockType;
  content: string;
  checked?: boolean;
  meta?: {
    name?: string;
    url?: string;
    dataUrl?: string;
    highlight?: string;
    fontSize?: "sm" | "md" | "lg";
  };
}

export interface Note {
  id: string;
  title: string;
  category: string;
  pinned: boolean;
  favorite: boolean;
  archived: boolean;
  blocks: NoteBlock[];
  createdAt: string;
  updatedAt: string;
}

export interface FocusMode {
  id: string;
  name: string;
  icon: string;
  color: string;
  dnd: boolean;
  muteNotifications: boolean;
  allowedApps: string[];
  active: boolean;
}

export interface Routine {
  id: string;
  name: string;
  modeId: string;
  days: string[];
  startTime: string;
  endTime: string;
  scheduleType: "weekly" | "daily" | "monthly";
  enabled: boolean;
}

export interface CourseShortcut {
  id: string;
  title: string;
  platform: string;
  url: string;
  color: string;
}

export interface PlanMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Plan {
  id: string;
  name: string;
  objective: string;
  strategy: string;
  timeline: string;
  resources: string;
  investment: string;
  milestones: PlanMilestone[];
  createdAt: string;
}

export interface Tracker {
  id: string;
  name: string;
  unit: string;
  dailyTarget: number;
  color: string;
  icon: string;
  createdAt: string;
}

export interface TrackerLog {
  id: string;
  trackerId: string;
  date: string;
  value: number;
  note: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  kind: "income" | "expense";
  amount: number;
  category: string;
  date: string;
  description: string;
  createdAt: string;
}

export interface HealthMeasurement {
  id: string;
  date: string;
  weightKg: number;
  heightCm: number;
  note: string;
}

export interface Workout {
  id: string;
  title: string;
  durationMin: number;
  calories: number;
  date: string;
  completed: boolean;
  notes: string;
}

export interface RadialShortcut {
  position: number;
  actionId: string;
  label: string;
  color: string;
}

export interface YogaSessionRecord {
  id: string;
  poseId: string;
  poseName: string;
  category: "yoga" | "workout" | "breathing";
  asanasPracticed: Array<{
    poseId: string;
    poseName: string;
    sanskritName?: string;
    category?: string;
    holdTimeSeconds: number;
    repsCompleted?: number;
    cyclesCompleted?: number;
    accuracyPercentage: number;
  }>;
  plannedHoldTimeSeconds: number;
  actualHoldTimeSeconds: number;
  repsCompleted: number;
  cyclesCompleted: number;
  caloriesEstimate: number;
  accuracyPercentage: number;
  startedAt: string;
  endedAt: string;
  completed: boolean;
}

export interface AppData {
  tasks: Task[];
  events: CalendarEvent[];
  lists: TaskList[];
  reminders: Reminder[];
  notes: Note[];
  modes: FocusMode[];
  routines: Routine[];
  courses: CourseShortcut[];
  plans: Plan[];
  trackers: Tracker[];
  trackerLogs: TrackerLog[];
  transactions: Transaction[];
  healthMeasurements: HealthMeasurement[];
  workouts: Workout[];
  radialShortcuts: RadialShortcut[];
  yogaSessions: YogaSessionRecord[];
  settings: Record<string, string>;
}

export type PrimarySection = "home" | "money" | "health" | "settings";

export type AppScreen =
  | "home"
  | "money"
  | "health"
  | "settings"
  | "tasks"
  | "notes"
  | "calendar"
  | "events"
  | "reminders"
  | "modes"
  | "plans"
  | "trackers"
  | "yoga"
  | "ai";

export interface ChronosApi {
  getAllData: () => Promise<AppData>;
  mutate: (action: string, payload?: unknown) => Promise<unknown>;
  createTask: (input: unknown) => Promise<Task>;
  updateTask: (input: unknown) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  createEvent: (input: unknown) => Promise<CalendarEvent>;
  deleteEvent: (id: string) => Promise<void>;
  scheduleTaskOnCalendar: (
    taskId: string,
    date: string,
    startTime: string,
    endTime: string
  ) => Promise<void>;
  createList: (name: string, color: string) => Promise<TaskList>;
  deleteList: (id: string) => Promise<void>;
  setSelectedDate: (date: string | null) => Promise<void>;
  toggleWidgetsVisible: () => Promise<boolean>;
  toggleWidgetsLocked: () => Promise<boolean>;
  showMainWindow: () => Promise<void>;
  showQuickAdd: () => Promise<void>;
  hideQuickAdd: () => Promise<void>;
  setAutostartEnabled: (enabled: boolean) => Promise<void>;
  openExternalUrl: (url: string) => Promise<void>;
  pickFile: (filters?: Array<{ name: string; extensions: string[] }>) => Promise<string | null>;
  exportBackup: () => Promise<boolean>;
  importBackup: () => Promise<boolean>;
  windowControl: (action: "minimize" | "toggleMaximize" | "hide") => Promise<void>;
  onDbUpdated: (cb: () => void) => () => void;
  onSelectedDateChanged: (cb: (date: string | null) => void) => () => void;
  onQuickAddOpened: (cb: () => void) => () => void;
}

declare global {
  interface Window {
    chronos: ChronosApi;
  }
}
