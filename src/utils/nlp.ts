import { Priority, Recurrence, TaskList } from "../types";

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getTodayISO(): string {
  return toISODate(new Date());
}

export function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toISODate(d);
}

export function formatTime12h(time24: string | null | undefined): string {
  if (!time24) return "";
  const [hStr, mStr] = time24.split(":");
  const h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatDateShort(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  const today = getTodayISO();
  const tomorrow = getTomorrowISO();
  if (isoDate === today) return "Today";
  if (isoDate === tomorrow) return "Tomorrow";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export interface CalendarCell {
  day: number | null;
  isoDate: string | null;
  isToday: boolean;
}

/**
 * Monday-start 7-column calendar grid matching reference.png (M T W T F S S)
 */
export function getMondayCalendarGrid(year: number, monthIndex0: number): CalendarCell[] {
  const firstDay = new Date(year, monthIndex0, 1);
  const daysInMonth = new Date(year, monthIndex0 + 1, 0).getDate();
  // JS getDay(): 0=Sun, 1=Mon...6=Sat -> Monday-start offset: (day + 6) % 7
  const startOffset = (firstDay.getDay() + 6) % 7;
  const todayISO = getTodayISO();

  const cells: CalendarCell[] = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push({ day: null, isoDate: null, isToday: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(monthIndex0 + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({
      day: d,
      isoDate: iso,
      isToday: iso === todayISO,
    });
  }
  return cells;
}

export interface ParsedQuickAdd {
  title: string;
  dueDate: string | null;
  reminderTime: string | null;
  tags: string[];
  listId: string;
  priority: Priority;
  recurrence: Recurrence;
}

/**
 * Natural language parser for inputs like:
 * "Team sync tomorrow at 11:30 AM #Work !high weekly"
 */
export function parseQuickTaskInput(raw: string, lists: TaskList[], defaultDueDate?: string | null): ParsedQuickAdd {
  let text = raw.trim();
  let dueDate: string | null = defaultDueDate ?? null;
  let reminderTime: string | null = null;
  const tags: string[] = [];
  let listId = "inbox";
  let priority: Priority = "none";
  let recurrence: Recurrence = "none";

  // 1. Extract #tags and match against custom lists
  text = text.replace(/#([A-Za-z0-9_-]+)/g, (_, tag: string) => {
    const matchedList = lists.find((l) => l.name.toLowerCase() === tag.toLowerCase());
    if (matchedList) {
      listId = matchedList.id;
    }
    if (!tags.includes(tag)) {
      tags.push(tag);
    }
    return "";
  });

  // 2. Extract priority (!high, !medium, !low, !p1, !p2, !p3)
  text = text.replace(/!(high|medium|med|low|p1|p2|p3)\b/gi, (_, p: string) => {
    const low = p.toLowerCase();
    if (low === "high" || low === "p1") priority = "high";
    else if (low === "medium" || low === "med" || low === "p2") priority = "medium";
    else if (low === "low" || low === "p3") priority = "low";
    return "";
  });

  // 3. Extract recurrence (daily, every day, weekly, every week)
  text = text.replace(/\b(every\s+day|daily|every\s+week|weekly)\b/gi, (_, rec: string) => {
    const low = rec.toLowerCase();
    recurrence = low.includes("week") ? "weekly" : "daily";
    return "";
  });

  // 4. Extract time: "at 11:30 AM", "at 2pm", "14:30", "9:00am"
  text = text.replace(
    /\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\b(?:at\s+)(\d{1,2}):(\d{2})\b/gi,
    (_, h12, m12, ampm, h24, m24) => {
      if (h12 !== undefined) {
        let hour = parseInt(h12, 10);
        const min = m12 ? parseInt(m12, 10) : 0;
        const period = ampm.toLowerCase();
        if (period === "pm" && hour < 12) hour += 12;
        if (period === "am" && hour === 12) hour = 0;
        if (hour >= 0 && hour <= 23 && min >= 0 && min <= 59) {
          reminderTime = `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
        }
      } else if (h24 !== undefined) {
        const hour = parseInt(h24, 10);
        const min = parseInt(m24, 10);
        if (hour >= 0 && hour <= 23 && min >= 0 && min <= 59) {
          reminderTime = `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
        }
      }
      return "";
    }
  );

  // 5. Extract relative dates: today, tomorrow, next <weekday>, YYYY-MM-DD
  text = text.replace(/\b(today|tomorrow)\b/gi, (_, kw: string) => {
    dueDate = kw.toLowerCase() === "today" ? getTodayISO() : getTomorrowISO();
    return "";
  });

  text = text.replace(/\b(\d{4}-\d{2}-\d{2})\b/, (_, iso: string) => {
    dueDate = iso;
    return "";
  });

  text = text.replace(
    /\bnext\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,
    (_, dayName: string) => {
      const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
      const target = days.indexOf(dayName.toLowerCase());
      const now = new Date();
      let diff = (target - now.getDay() + 7) % 7;
      if (diff === 0) diff = 7;
      now.setDate(now.getDate() + diff);
      dueDate = toISODate(now);
      return "";
    }
  );

  // Clean up extra whitespace
  const title = text.replace(/\s{2,}/g, " ").trim() || raw.trim();

  return {
    title,
    dueDate,
    reminderTime,
    tags,
    listId,
    priority,
    recurrence,
  };
}
