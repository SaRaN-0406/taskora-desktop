import { AppData } from "../types";
import { formatTime12h, getTodayISO, getTomorrowISO, parseQuickTaskInput } from "./nlp";

export interface AiActionResult {
  reply: string;
  executedAction?: string;
}

export interface AiExecutors {
  createTask: (input: {
    title: string;
    dueDate?: string | null;
    reminderTime?: string | null;
    tags?: string[];
    listId?: string;
    priority?: "high" | "medium" | "low" | "none";
    recurrence?: "none" | "daily" | "weekly" | "monthly";
  }) => Promise<unknown>;
  createEvent: (input: {
    title: string;
    date: string;
    startTime: string;
    endTime: string;
  }) => Promise<unknown>;
  mutate: (action: string, payload?: unknown) => Promise<unknown>;
}

export async function processOfflineAiCommand(
  rawInput: string,
  data: AppData,
  executors: AiExecutors
): Promise<AiActionResult> {
  const text = rawInput.trim();
  const lower = text.toLowerCase();
  const today = getTodayISO();
  const tomorrow = getTomorrowISO();
  const currency = data.settings.currency_symbol || "₹";

  // 1. Daily Summary / Query
  if (
    lower.includes("pending tasks") ||
    lower.includes("what are my tasks") ||
    lower.includes("daily summary") ||
    lower.includes("today's summary") ||
    lower.includes("my schedule")
  ) {
    const pendingToday = data.tasks.filter((t) => !t.completed && t.dueDate === today);
    const eventsToday = data.events.filter((e) => e.date === today);
    const remsToday = data.reminders.filter((r) => !r.completed && r.date === today);

    const taskLines =
      pendingToday.length > 0
        ? pendingToday.map((t) => `• ${t.title}${t.reminderTime ? ` (${formatTime12h(t.reminderTime)})` : ""}`).join("\n")
        : "• No pending tasks for today!";

    return {
      reply: `Here is your summary for today (${today}):\n\nPending Tasks (${pendingToday.length}):\n${taskLines}\n\nEvents: ${eventsToday.length} • Active Reminders: ${remsToday.length}`,
      executedAction: "summary",
    };
  }

  // 1b. Exercise AI summary / query (Yoga, Workouts, Breathing)
  if (
    lower.includes("exercise") ||
    lower.includes("workout") ||
    lower.includes("fitness") ||
    lower.includes("yoga") ||
    lower.includes("asana") ||
    lower.includes("pranayama") ||
    lower.includes("breathing")
  ) {
    const sessions = data.yogaSessions ?? [];
    const totalMin = Math.round(sessions.reduce((acc, s) => acc + s.actualHoldTimeSeconds, 0) / 60);
    const totalKcal = Math.round(sessions.reduce((acc, s) => acc + s.caloriesEstimate, 0));
    return {
      reply:
        sessions.length > 0
          ? `AI Exercise Coach Summary: You've completed ${sessions.length} session${sessions.length === 1 ? "" : "s"} (${totalMin} min total, ~${totalKcal} kcal). Open the Exercise AI tab in the sidebar for live MediaPipe form coaching, rep counters, yoga poses, and breathing pacers!`
          : `You haven't logged an AI Exercise Coach session yet. Open the Exercise AI tab in the sidebar to practice workouts (squats, push-ups, lunges, etc.), yoga poses, and guided breathing with real-time webcam coaching.`,
      executedAction: "exerciseSummary",
    };
  }

  // 2. Health / Water intake: "Add 500 ml of water"
  const waterMatch = text.match(/(\d+(?:\.\d+)?)\s*(ml|l|litres?|liters?)\s*(?:of\s+)?water/i);
  if (waterMatch || (lower.includes("water") && /\d+/.test(text))) {
    let ml = waterMatch ? parseFloat(waterMatch[1]) : parseFloat(text.match(/\d+(?:\.\d+)?/)![0]);
    if (waterMatch && /^l/i.test(waterMatch[2])) {
      ml = ml * 1000;
    }
    const waterTracker = data.trackers.find((t) => t.id === "trk-water" || t.name.toLowerCase().includes("water"));
    if (waterTracker) {
      await executors.mutate("logTracker", {
        trackerId: waterTracker.id,
        date: today,
        value: ml,
        note: "Logged via TaskOra AI",
      });
      return {
        reply: `Logged ${ml} ml of water in your ${waterTracker.name} tracker for today.`,
        executedAction: "logWater",
      };
    }
  }

  // 3. Money: "Add 150 rupees for today's travel expense" or "income 5000 salary"
  const moneyMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:rupees|rs|inr|\$|€|£)?/i);
  if (
    moneyMatch &&
    (lower.includes("expense") ||
      lower.includes("spent") ||
      lower.includes("rupees") ||
      lower.includes("income") ||
      lower.includes("earned") ||
      lower.includes("paid"))
  ) {
    const amount = parseFloat(moneyMatch[1]);
    const isIncome = lower.includes("income") || lower.includes("earned") || lower.includes("salary");
    const categories = ["Food", "Travel", "Education", "Shopping", "Bills", "Personal", "Allowance & Stipend"];
    const matchedCat =
      categories.find((c) => lower.includes(c.toLowerCase())) ??
      (isIncome ? "Allowance & Stipend" : "Personal");
    const date = lower.includes("tomorrow") ? tomorrow : today;

    await executors.mutate("createTransaction", {
      kind: isIncome ? "income" : "expense",
      amount,
      category: matchedCat,
      date,
      description: text,
    });
    return {
      reply: `Saved ${isIncome ? "income" : "expense"} of ${currency}${amount} under "${matchedCat}" for ${date}.`,
      executedAction: "createTransaction",
    };
  }

  // 4. Reminder: "Remind me to study tomorrow at 6 AM"
  if (lower.startsWith("remind me") || lower.includes("create a reminder") || lower.includes("set a reminder")) {
    const cleaned = text
      .replace(/^(?:please\s+)?(?:remind\s+me\s+(?:to\s+)?|create\s+a\s+reminder\s+(?:to\s+)?|set\s+a\s+reminder\s+(?:to\s+)?)/i, "")
      .trim();
    const parsed = parseQuickTaskInput(cleaned, data.lists, today);
    const date = parsed.dueDate ?? today;
    const time = parsed.reminderTime ?? "09:00";

    await executors.mutate("createReminder", {
      title: parsed.title,
      date,
      time,
      repeatRule: parsed.recurrence === "daily" || parsed.recurrence === "weekly" ? parsed.recurrence : "once",
      priority: parsed.priority === "none" ? "medium" : parsed.priority,
    });

    return {
      reply: `Reminder set: "${parsed.title}" on ${date} at ${formatTime12h(time)}.`,
      executedAction: "createReminder",
    };
  }

  // 5. Event: "Schedule a project meeting next Monday at 10 AM"
  if (lower.includes("schedule") || lower.includes("event") || lower.includes("meeting")) {
    const cleaned = text
      .replace(/^(?:please\s+)?(?:schedule\s+(?:a|an)?\s*|create\s+(?:a|an)\s+event\s+(?:for|called)?\s*)/i, "")
      .trim();
    const parsed = parseQuickTaskInput(cleaned, data.lists, today);
    const date = parsed.dueDate ?? today;
    const startTime = parsed.reminderTime ?? "10:00";
    const [h, m] = startTime.split(":").map(Number);
    const endTime = `${String(Math.min(h + 1, 23)).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

    await executors.createEvent({
      title: parsed.title,
      date,
      startTime,
      endTime,
    });

    return {
      reply: `Event scheduled: "${parsed.title}" on ${date} from ${formatTime12h(startTime)} to ${formatTime12h(endTime)}.`,
      executedAction: "createEvent",
    };
  }

  // 6. Task (explicit or fallback): "Create a task to complete my electronics assignment tomorrow"
  if (lower.includes("task") || lower.startsWith("add ") || lower.startsWith("create ")) {
    const cleaned = text
      .replace(/^(?:please\s+)?(?:create|add)\s+(?:a\s+)?(?:task\s+(?:to|for)?\s*)?/i, "")
      .trim();
    const parsed = parseQuickTaskInput(cleaned, data.lists, today);
    await executors.createTask({
      title: parsed.title,
      dueDate: parsed.dueDate,
      reminderTime: parsed.reminderTime,
      tags: parsed.tags,
      listId: parsed.listId,
      priority: parsed.priority,
      recurrence: parsed.recurrence,
    });

    return {
      reply: `Task created: "${parsed.title}"${parsed.dueDate ? ` (Due: ${parsed.dueDate})` : ""}${
        parsed.reminderTime ? ` at ${formatTime12h(parsed.reminderTime)}` : ""
      }.`,
      executedAction: "createTask",
    };
  }

  return {
    reply: `I'm your offline TaskOra AI assistant. Try commands like:\n• "Create a task to complete my electronics assignment tomorrow"\n• "Schedule a project meeting next Monday at 10 AM"\n• "Add 150 rupees for today's travel expense"\n• "Remind me to study tomorrow at 6 AM"\n• "Add 500 ml of water"\n• "What are my pending tasks today?"`,
  };
}
