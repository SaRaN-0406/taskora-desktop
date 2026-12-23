import { useMemo, useRef, useState } from "react";
import {
  Activity,
  Bell,
  Calendar,
  Check,
  CheckSquare,
  Dumbbell,
  Eye,
  ExternalLink,
  Layers,
  Lock,
  MapPin,
  MoreHorizontal,
  Plus,
  Repeat,
  Target,
  Unlock,
  X,
} from "lucide-react";
import { useChronosData } from "../hooks/useChronosData";
import { formatDateShort, formatTime12h, getTodayISO, parseQuickTaskInput } from "../utils/nlp";

type WidgetTab = "all" | "tasks" | "events" | "reminders" | "trackers" | "plans" | "modes";

export function TasksWidget() {
  const {
    data,
    mutate,
    selectedDate,
    setSelectedDate,
    toggleTask,
    createTask,
    createEvent,
    showMainWindow,
    toggleWidgetsLocked,
  } = useChronosData();

  const [activeTab, setActiveTab] = useState<WidgetTab>("all");
  const [inputText, setInputText] = useState("");
  const [showCompleted, setShowCompleted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isLocked = data.settings.widgets_locked === "true";
  const todayISO = getTodayISO();
  const targetDate = selectedDate ?? todayISO;

  // Filter Tasks
  const visibleTasks = useMemo(() => {
    return data.tasks.filter((t) => {
      if (!showCompleted && t.completed) return false;
      if (selectedDate) {
        return t.dueDate === selectedDate;
      }
      return t.dueDate === todayISO || t.dueDate === null;
    });
  }, [data.tasks, selectedDate, todayISO, showCompleted]);

  // Filter Events
  const visibleEvents = useMemo(() => {
    return data.events.filter((e) => {
      if (selectedDate) return e.date === selectedDate;
      return e.date === todayISO;
    });
  }, [data.events, selectedDate, todayISO]);

  // Filter Reminders
  const visibleReminders = useMemo(() => {
    return data.reminders.filter((r) => {
      if (!showCompleted && r.completed) return false;
      if (selectedDate) return r.date === selectedDate;
      return r.date === todayISO;
    });
  }, [data.reminders, selectedDate, todayISO, showCompleted]);

  // Active Plans (show ongoing plans and progress)
  const visiblePlans = useMemo(() => {
    return data.plans;
  }, [data.plans]);

  // Trackers for current day
  const visibleTrackers = useMemo(() => {
    return data.trackers.map((trk) => {
      const todayLogs = data.trackerLogs.filter(
        (l) => l.trackerId === trk.id && l.date === targetDate
      );
      const currentVal = todayLogs.reduce((sum, l) => sum + l.value, 0);
      const pct = Math.min(100, Math.round((currentVal / Math.max(1, trk.dailyTarget)) * 100));
      return {
        ...trk,
        currentVal,
        pct,
      };
    });
  }, [data.trackers, data.trackerLogs, targetDate]);

  // Handle Quick Add depending on active tab
  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    if (activeTab === "events") {
      // Create quick event
      const [startTime, endTime] = ["10:00", "11:00"];
      await createEvent({
        title: trimmed,
        date: targetDate,
        startTime,
        endTime,
        color: "#D4A359",
      });
    } else if (activeTab === "reminders") {
      // Create reminder
      await mutate("createReminder", {
        title: trimmed,
        date: targetDate,
        time: "09:00",
        repeatRule: "once",
        priority: "medium",
      });
    } else if (activeTab === "plans") {
      // Create new plan
      await mutate("createPlan", {
        name: trimmed,
        timeline: "1 month",
        milestones: [],
      });
    } else if (activeTab === "trackers") {
      // Create habit tracker
      await mutate("createTracker", {
        name: trimmed,
        unit: "times",
        dailyTarget: 1,
        color: "#D4A359",
      });
    } else {
      // Default: Tasks or All -> parse NLP
      const parsed = parseQuickTaskInput(trimmed, data.lists, targetDate);
      await createTask({
        title: parsed.title,
        dueDate: parsed.dueDate,
        reminderTime: parsed.reminderTime,
        tags: parsed.tags,
        listId: parsed.listId,
        priority: parsed.priority,
        recurrence: parsed.recurrence,
      });
    }

    setInputText("");
  };

  const handleLogTracker = async (trackerId: string, addVal: number) => {
    await mutate("logTracker", {
      trackerId,
      date: targetDate,
      value: addVal,
      note: "Logged from Desktop Widget",
    });
  };

  const activeMode = useMemo(
    () => data.modes.find((m) => m.active) ?? null,
    [data.modes]
  );

  const visibleWorkouts = useMemo(() => {
    return data.workouts.filter((w) => w.date === targetDate);
  }, [data.workouts, targetDate]);

  const counts = {
    tasks: visibleTasks.filter((t) => !t.completed).length,
    events: visibleEvents.length,
    reminders: visibleReminders.filter((r) => !r.completed).length,
    trackers: visibleTrackers.length,
    plans: visiblePlans.length,
    modes: data.routines.filter((r) => r.enabled).length,
  };

  const inputPlaceholder =
    activeTab === "events"
      ? "Add event for " + (selectedDate ? formatDateShort(selectedDate) : "today") + "..."
      : activeTab === "reminders"
      ? "Add a reminder..."
      : activeTab === "trackers"
      ? "Create a new daily tracker..."
      : activeTab === "plans"
      ? "Create a new plan / goal..."
      : "Add task (e.g. Call client at 3 PM)...";

  return (
    <div className="h-full w-full rounded-[18px] bg-[#161619]/82 border border-white/[0.09] px-3.5 py-3 flex flex-col text-[#EAEAEF] overflow-hidden relative shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div
        style={{ WebkitAppRegion: isLocked ? "no-drag" : "drag" } as React.CSSProperties}
        className={`flex items-center justify-between shrink-0 ${
          isLocked ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <div
          style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}
          className="flex items-center gap-1.5 min-w-0"
        >
          <span className="text-[12.5px] font-semibold tracking-[0.06em] text-[#F4F4F6] uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A359]" />
            TASKORA
          </span>

          {activeMode && (
            <button
              onClick={() => setActiveTab("modes")}
              title="Active Focus Mode"
              className="text-[9.5px] px-1.5 py-0.5 rounded-full bg-white/[0.07] text-zinc-300 hover:text-white truncate max-w-[78px] cursor-pointer"
            >
              {activeMode.name}
            </button>
          )}

          {selectedDate && (
            <button
              onClick={() => setSelectedDate(null)}
              title="Clear date filter"
              className="flex items-center gap-1 text-[9.5px] font-medium px-1.5 py-0.5 rounded-full bg-[#D4A359]/20 text-[#D4A359] hover:bg-[#D4A359]/30 transition-colors cursor-pointer"
            >
              <span>{formatDateShort(selectedDate)}</span>
              <X className="w-2.5 h-2.5" />
            </button>
          )}
        </div>

        <div
          style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}
          className="flex items-center gap-0.5 shrink-0"
        >
          <button
            onClick={() => inputRef.current?.focus()}
            title="Add item"
            className="p-1 rounded-md text-[#8E8E95] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            title="Widget options"
            className="p-1 rounded-md text-[#8E8E95] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div
          className="absolute right-3 top-9 z-30 w-44 rounded-xl bg-[#1E1E24]/95 border border-white/10 shadow-xl py-1 text-[11.5px] text-[#E4E4E8]"
          onMouseLeave={() => setMenuOpen(false)}
        >
          <button
            onClick={() => {
              setShowCompleted((s) => !s);
              setMenuOpen(false);
            }}
            className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-white/[0.07] text-left cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4A359]" />
            <span>{showCompleted ? "Hide Completed" : "Show Completed"}</span>
          </button>
          <button
            onClick={() => {
              toggleWidgetsLocked();
              setMenuOpen(false);
            }}
            className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-white/[0.07] text-left cursor-pointer"
          >
            {isLocked ? (
              <Unlock className="w-3.5 h-3.5 text-[#D4A359]" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-[#D4A359]" />
            )}
            <span>{isLocked ? "Unlock Position" : "Lock Position"}</span>
          </button>
          <div className="h-px bg-white/[0.07] my-1" />
          <button
            onClick={() => {
              showMainWindow();
              setMenuOpen(false);
            }}
            className="w-full px-3 py-1.5 flex items-center gap-2 hover:bg-white/[0.07] text-left cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4A359]" />
            <span>Open TaskOra App</span>
          </button>
        </div>
      )}

      {/* Category Pills Navigation Strip */}
      <div className="flex items-center gap-1 overflow-x-auto my-2 pb-0.5 no-scrollbar shrink-0 text-[10.5px]">
        {[
          { id: "all" as WidgetTab, label: "All", count: counts.tasks + counts.events + counts.reminders },
          { id: "tasks" as WidgetTab, label: "Tasks", count: counts.tasks },
          { id: "events" as WidgetTab, label: "Events", count: counts.events },
          { id: "reminders" as WidgetTab, label: "Alerts", count: counts.reminders },
          { id: "trackers" as WidgetTab, label: "Habits", count: counts.trackers },
          { id: "plans" as WidgetTab, label: "Plans", count: counts.plans },
          { id: "modes" as WidgetTab, label: "Modes", count: counts.modes },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-2 py-0.5 rounded-full whitespace-nowrap transition-all cursor-pointer font-medium ${
                active
                  ? "bg-[#D4A359] text-[#141416] shadow-[0_0_10px_rgba(212,163,89,0.35)]"
                  : "bg-white/[0.05] text-[#9E9EA7] hover:text-white hover:bg-white/[0.08]"
              }`}
            >
              {tab.label}
              {tab.count > 0 && <span className="ml-1 opacity-75 font-normal">({tab.count})</span>}
            </button>
          );
        })}
      </div>

      {/* Body List Container */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 min-h-0 text-[12px]">
        {/* === SECTION: ALL TAB === */}
        {activeTab === "all" && (
          <div className="space-y-3">
            {/* Events section */}
            {visibleEvents.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#D4A359] flex items-center gap-1">
                  <Calendar className="w-2.5 h-2.5" /> Events
                </div>
                {visibleEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between bg-white/[0.04] border border-white/[0.05] rounded-lg px-2.5 py-1.5"
                  >
                    <div className="min-w-0 pr-1">
                      <div className="font-medium text-white truncate text-[11.5px]">{ev.title}</div>
                      {ev.location && (
                        <div className="text-[10px] text-[#8E8E95] flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-[#D4A359]" /> {ev.location}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-[#D4A359] shrink-0 font-medium">
                      {formatTime12h(ev.startTime)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Reminders section */}
            {visibleReminders.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  <Bell className="w-2.5 h-2.5" /> Reminders
                </div>
                {visibleReminders.map((rem) => (
                  <div
                    key={rem.id}
                    onClick={() => mutate("toggleReminder", { id: rem.id })}
                    className="flex items-center justify-between bg-white/[0.04] border border-white/[0.05] rounded-lg px-2.5 py-1.5 cursor-pointer group"
                  >
                    <div className="flex items-center gap-2 min-w-0 pr-1">
                      <span
                        className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center transition-all ${
                          rem.completed ? "bg-amber-400 border-amber-400 text-black" : "border-white/35 group-hover:border-amber-400"
                        }`}
                      >
                        {rem.completed && <Check className="w-2 h-2 stroke-[3]" />}
                      </span>
                      <span className={`truncate text-[11.5px] ${rem.completed ? "line-through text-white/35" : "text-[#E4E4E8]"}`}>
                        {rem.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#A1A1AA] shrink-0">
                      {formatTime12h(rem.time)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Tasks section */}
            <div className="space-y-1">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA] flex items-center gap-1">
                <CheckSquare className="w-2.5 h-2.5" /> Tasks
              </div>
              {visibleTasks.length === 0 ? (
                <div className="text-[11px] text-[#7C7C84] py-1">No tasks for today.</div>
              ) : (
                visibleTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="group flex items-center gap-2 cursor-pointer py-1 bg-white/[0.02] hover:bg-white/[0.05] rounded-md px-2"
                  >
                    <button
                      type="button"
                      aria-label={`Toggle ${task.title}`}
                      className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                        task.completed
                          ? "bg-[#D4A359] border-[#D4A359] text-[#141416]"
                          : "border-white/35 group-hover:border-[#D4A359]"
                      }`}
                    >
                      {task.completed && <Check className="w-2 h-2 stroke-[3]" />}
                    </button>
                    <span
                      className={`text-[12px] leading-snug truncate transition-colors flex-1 ${
                        task.completed ? "line-through text-white/35" : "text-[#E4E4E8] group-hover:text-white"
                      }`}
                    >
                      {task.title}
                    </span>
                    {task.reminderTime && (
                      <span className="text-[10px] text-[#A1A1AA] shrink-0">
                        {formatTime12h(task.reminderTime)}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Quick Habits Glance in All Tab */}
            {visibleTrackers.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-400 flex items-center gap-1">
                  <Activity className="w-2.5 h-2.5" /> Habits Progress
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {visibleTrackers.slice(0, 4).map((trk) => (
                    <div
                      key={trk.id}
                      onClick={() => handleLogTracker(trk.id, trk.dailyTarget >= 100 ? 250 : 1)}
                      className="bg-white/[0.03] border border-white/[0.05] hover:border-sky-400/40 rounded-lg p-1.5 cursor-pointer transition-all"
                    >
                      <div className="flex justify-between text-[10px] text-zinc-300 truncate">
                        <span className="truncate">{trk.name}</span>
                        <span className="text-sky-400 font-medium">{trk.pct}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-white/[0.08] mt-1 overflow-hidden">
                        <div
                          className="h-full bg-sky-400 transition-all"
                          style={{ width: `${trk.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active Plans & Workouts Glance in All Tab */}
            {(visiblePlans.length > 0 || visibleWorkouts.length > 0) && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <Target className="w-2.5 h-2.5" /> Plans &amp; Wellness
                </div>
                {visiblePlans.slice(0, 2).map((plan) => {
                  const doneM = plan.milestones.filter((m) => m.completed).length;
                  const totalM = plan.milestones.length;
                  const pct = totalM > 0 ? Math.round((doneM / totalM) * 100) : 0;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setActiveTab("plans")}
                      className="bg-white/[0.03] border border-white/[0.05] rounded-lg px-2.5 py-1.5 flex items-center justify-between cursor-pointer"
                    >
                      <span className="text-[11px] text-zinc-200 truncate">{plan.name}</span>
                      <span className="text-[10px] text-[#D4A359] font-medium shrink-0">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
                {visibleWorkouts.map((wk) => (
                  <div
                    key={wk.id}
                    onClick={() => mutate("toggleWorkout", { id: wk.id })}
                    className="bg-white/[0.03] border border-white/[0.05] rounded-lg px-2.5 py-1.5 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 text-[11px] truncate">
                      <Dumbbell className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className={wk.completed ? "line-through text-zinc-500" : "text-zinc-200"}>
                        {wk.title}
                      </span>
                    </span>
                    <span className="text-[10px] text-zinc-400 shrink-0">{wk.durationMin}m</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* === SECTION: TASKS TAB === */}
        {activeTab === "tasks" && (
          <div className="space-y-1.5">
            {visibleTasks.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-[11.5px] text-[#7C7C84]">
                No tasks for {selectedDate ? formatDateShort(selectedDate) : "today"}
              </div>
            ) : (
              visibleTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="group flex items-center gap-2 cursor-pointer py-1.5 px-2 bg-white/[0.03] hover:bg-white/[0.06] rounded-xl transition-all"
                >
                  <button
                    type="button"
                    aria-label={`Toggle ${task.title}`}
                    className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                      task.completed
                        ? "bg-[#D4A359] border-[#D4A359] text-[#141416]"
                        : "border-white/35 group-hover:border-[#D4A359]"
                    }`}
                  >
                    {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </button>
                  <span
                    className={`text-[12px] leading-snug truncate transition-colors flex-1 ${
                      task.completed ? "line-through text-white/35" : "text-[#E4E4E8] group-hover:text-white"
                    }`}
                  >
                    {task.title}
                  </span>
                  {task.reminderTime && (
                    <span className="text-[10.5px] text-[#A1A1AA] shrink-0">
                      • {formatTime12h(task.reminderTime)}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* === SECTION: EVENTS TAB === */}
        {activeTab === "events" && (
          <div className="space-y-2">
            {visibleEvents.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-[11.5px] text-[#7C7C84]">
                No events scheduled for {selectedDate ? formatDateShort(selectedDate) : "today"}
              </div>
            ) : (
              visibleEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white/[0.04] border border-[#D4A359]/30 rounded-xl p-2 space-y-1"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-white truncate">{ev.title}</span>
                    <span className="text-[10.5px] text-[#D4A359] font-medium shrink-0">
                      {formatTime12h(ev.startTime)} - {formatTime12h(ev.endTime)}
                    </span>
                  </div>
                  {ev.location && (
                    <div className="text-[10.5px] text-[#9E9EA7] flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#D4A359]" />
                      <span>{ev.location}</span>
                    </div>
                  )}
                  {ev.notes && <div className="text-[10px] text-zinc-400 line-clamp-1">{ev.notes}</div>}
                </div>
              ))
            )}
          </div>
        )}

        {/* === SECTION: REMINDERS TAB === */}
        {activeTab === "reminders" && (
          <div className="space-y-1.5">
            {visibleReminders.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-[11.5px] text-[#7C7C84]">
                No active reminders for {selectedDate ? formatDateShort(selectedDate) : "today"}
              </div>
            ) : (
              visibleReminders.map((rem) => (
                <div
                  key={rem.id}
                  onClick={() => mutate("toggleReminder", { id: rem.id })}
                  className="flex items-center justify-between bg-white/[0.04] hover:bg-white/[0.07] rounded-xl px-2.5 py-2 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-1">
                    <span
                      className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                        rem.completed ? "bg-amber-400 border-amber-400 text-black" : "border-white/35"
                      }`}
                    >
                      {rem.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-[12px] truncate ${
                          rem.completed ? "line-through text-white/35" : "text-white"
                        }`}
                      >
                        {rem.title}
                      </div>
                      <div className="text-[10px] text-zinc-400">
                        {rem.repeatRule !== "once" ? `Repeats ${rem.repeatRule}` : "One-time"}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#D4A359] font-medium shrink-0">
                    {formatTime12h(rem.time)}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {/* === SECTION: TRACKERS TAB === */}
        {activeTab === "trackers" && (
          <div className="space-y-2">
            {visibleTrackers.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-[11.5px] text-[#7C7C84]">
                No habit trackers found.
              </div>
            ) : (
              visibleTrackers.map((trk) => (
                <div
                  key={trk.id}
                  className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[12px] font-semibold text-white">{trk.name}</div>
                      <div className="text-[10.5px] text-[#8E8E95]">
                        {trk.currentVal} / {trk.dailyTarget} {trk.unit} ({trk.pct}%)
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleLogTracker(trk.id, trk.dailyTarget >= 100 ? 250 : 1)}
                        className="px-2 py-0.5 rounded-md bg-[#D4A359]/20 hover:bg-[#D4A359]/35 text-[#D4A359] text-[10.5px] font-medium cursor-pointer transition-colors"
                      >
                        +{trk.dailyTarget >= 100 ? "250" : "1"}
                      </button>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D4A359] to-amber-400 rounded-full transition-all duration-300"
                      style={{ width: `${trk.pct}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* === SECTION: PLANS TAB === */}
        {activeTab === "plans" && (
          <div className="space-y-2">
            {visiblePlans.length === 0 ? (
              <div className="h-32 flex items-center justify-center text-[11.5px] text-[#7C7C84]">
                No goals or plans registered.
              </div>
            ) : (
              visiblePlans.map((plan) => {
                const doneM = plan.milestones.filter((m) => m.completed).length;
                const totalM = plan.milestones.length;
                const pct = totalM > 0 ? Math.round((doneM / totalM) * 100) : 0;
                return (
                  <div
                    key={plan.id}
                    className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-1.5 font-semibold text-white truncate">
                        <Target className="w-3.5 h-3.5 text-[#D4A359]" />
                        <span className="truncate">{plan.name}</span>
                      </div>
                      <span className="text-[10px] text-zinc-400 shrink-0">{plan.timeline}</span>
                    </div>
                    {plan.objective && (
                      <p className="text-[10.5px] text-[#9E9EA7] line-clamp-1">{plan.objective}</p>
                    )}
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                      <span>Milestones: {doneM}/{totalM}</span>
                      <span className="text-[#D4A359] font-medium">{pct}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
                      <div className="h-full bg-[#D4A359]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* === SECTION: MODES & ROUTINES TAB === */}
        {activeTab === "modes" && (
          <div className="space-y-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#D4A359] flex items-center gap-1">
              <Layers className="w-2.5 h-2.5" /> Focus Modes
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {data.modes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => mutate("activateMode", { id: mode.id })}
                  className={`rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer border ${
                    mode.active
                      ? "bg-[#D4A359]/20 border-[#D4A359] text-white"
                      : "bg-white/[0.04] border-white/[0.06] text-zinc-300 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-semibold truncate">{mode.name}</span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: mode.color }}
                    />
                  </div>
                  <div className="text-[9.5px] text-zinc-400 mt-0.5">
                    {mode.dnd ? "DND On" : "Normal"}
                  </div>
                </button>
              ))}
            </div>

            {data.routines.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                  <Repeat className="w-2.5 h-2.5" /> Routines
                </div>
                {data.routines.map((rtn) => (
                  <div
                    key={rtn.id}
                    onClick={() => mutate("toggleRoutine", { id: rtn.id })}
                    className="bg-white/[0.04] border border-white/[0.06] rounded-xl px-2.5 py-1.5 flex items-center justify-between cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-[11.5px] font-medium truncate">{rtn.name}</div>
                      <div className="text-[9.5px] text-zinc-400">
                        {rtn.startTime} – {rtn.endTime}
                      </div>
                    </div>
                    <span
                      className={`text-[9.5px] px-1.5 py-0.5 rounded-full shrink-0 ${
                        rtn.enabled ? "bg-[#D4A359]/25 text-[#D4A359]" : "bg-white/5 text-zinc-500"
                      }`}
                    >
                      {rtn.enabled ? "ON" : "OFF"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Inline Quick Add Input */}
      <form onSubmit={handleQuickAdd} className="mt-2 shrink-0">
        <div className="flex items-center gap-2 bg-white/[0.06] hover:bg-white/[0.08] focus-within:bg-white/[0.09] border border-white/[0.06] focus-within:border-[#D4A359]/50 rounded-xl px-2.5 py-1.5 transition-colors">
          <Plus className="w-3.5 h-3.5 text-[#8E8E95] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={inputPlaceholder}
            className="bg-transparent text-[11.5px] text-[#F4F4F6] placeholder:text-[#8E8E95] outline-none w-full"
          />
        </div>
      </form>
    </div>
  );
}
