import { useMemo, useState } from "react";
import {
  Activity,
  Bell,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  MoreVertical,
  Repeat,
  Sparkles,
  Target,
} from "lucide-react";
import { AppData, AppScreen } from "../types";
import {
  formatDateShort,
  formatTime12h,
  getMondayCalendarGrid,
  getTodayISO,
  toISODate,
} from "../utils/nlp";

interface HomeDashboardProps {
  data: AppData;
  onNavigate: (screen: AppScreen) => void;
  onToggleTask: (id: string) => Promise<unknown>;
  onToggleWidgets: () => Promise<unknown>;
  onQuickAdd: () => Promise<unknown>;
}

export function HomeDashboard({
  data,
  onNavigate,
  onToggleTask,
  onToggleWidgets,
  onQuickAdd,
}: HomeDashboardProps) {
  const todayISO = getTodayISO();
  const [selectedDay, setSelectedDay] = useState(todayISO);
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());
  const [menuOpen, setMenuOpen] = useState(false);

  const dayStrip = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() - 2 + i);
      return {
        iso: toISODate(d),
        dayShort: d.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: d.getDate(),
      };
    });
  }, []);

  const dayTasks = useMemo(
    () => data.tasks.filter((t) => t.dueDate === selectedDay),
    [data.tasks, selectedDay]
  );
  const dayEvents = useMemo(
    () => data.events.filter((e) => e.date === selectedDay),
    [data.events, selectedDay]
  );
  const dayReminders = useMemo(
    () => data.reminders.filter((r) => r.date === selectedDay),
    [data.reminders, selectedDay]
  );

  const completedCount = dayTasks.filter((t) => t.completed).length;
  const pendingCount = dayTasks.filter((t) => !t.completed).length;
  const taskProgressPct =
    dayTasks.length > 0 ? Math.round((completedCount / dayTasks.length) * 100) : 0;

  const trackerProgressPct = useMemo(() => {
    if (data.trackers.length === 0) return 0;
    const ratios = data.trackers.map((trk) => {
      const sum = data.trackerLogs
        .filter((l) => l.trackerId === trk.id && l.date === selectedDay)
        .reduce((acc, l) => acc + l.value, 0);
      return Math.min(1, sum / Math.max(1, trk.dailyTarget));
    });
    return Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100);
  }, [data.trackers, data.trackerLogs, selectedDay]);

  const activeRoutinesCount = data.routines.filter((r) => r.enabled).length;
  const dayBalancePct = Math.round((taskProgressPct + trackerProgressPct) / 2);

  const calCells = useMemo(
    () => getMondayCalendarGrid(calYear, calMonth),
    [calYear, calMonth]
  );

  const datesWithActivity = useMemo(() => {
    const s = new Set<string>();
    data.tasks.forEach((t) => t.dueDate && s.add(t.dueDate));
    data.events.forEach((e) => s.add(e.date));
    data.reminders.forEach((r) => s.add(r.date));
    return s;
  }, [data.tasks, data.events, data.reminders]);

  const selectedDateLabel = useMemo(() => {
    const [y, m, d] = selectedDay.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }, [selectedDay]);

  const activeMode = data.modes.find((m) => m.active);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* A. Today's Overview + G. Three-dot Menu */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-wider text-orange-400">
            <span>TaskOra Control Panel</span>
            {activeMode && (
              <span className="px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 text-[10.5px]">
                {activeMode.name} Mode Active
              </span>
            )}
          </div>
          <h1 className="text-[24px] font-semibold tracking-tight mt-0.5">
            {selectedDateLabel}
          </h1>
          <p className="text-[13px] text-zinc-400">
            {completedCount} completed • {pendingCount} pending tasks • {dayEvents.length} events •{" "}
            {dayReminders.length} reminders
          </p>
        </div>

        <div className="flex items-center gap-2.5 relative">
          <button
            onClick={() => onNavigate("ai")}
            className="neu-btn px-3.5 py-2 rounded-xl flex items-center gap-2 text-[12.5px] font-medium text-orange-400 hover:text-orange-300 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask TaskOra AI</span>
          </button>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="neu-btn p-2.5 rounded-xl text-zinc-300 hover:text-white cursor-pointer"
            title="More options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {menuOpen && (
            <div
              onMouseLeave={() => setMenuOpen(false)}
              className="absolute right-0 top-12 z-30 w-52 rounded-2xl neu-card p-1.5 text-[12.5px]"
            >
              <button
                onClick={() => {
                  onQuickAdd();
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] cursor-pointer"
              >
                Quick Capture (Ctrl+Shift+Space)
              </button>
              <button
                onClick={() => {
                  onToggleWidgets();
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] cursor-pointer"
              >
                Toggle Desktop Widgets
              </button>
              <button
                onClick={() => {
                  onNavigate("notes");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] cursor-pointer"
              >
                Open Rich Notes
              </button>
              <button
                onClick={() => {
                  onNavigate("events");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] cursor-pointer"
              >
                Manage Events
              </button>
              <button
                onClick={() => {
                  onNavigate("reminders");
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] cursor-pointer"
              >
                Manage Reminders
              </button>
            </div>
          )}
        </div>
      </div>

      {/* B. Horizontal Day Selector */}
      <div className="neu-card rounded-2xl p-3 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 overflow-x-auto pb-1">
          {dayStrip.map((d) => {
            const active = d.iso === selectedDay;
            const isToday = d.iso === todayISO;
            return (
              <button
                key={d.iso}
                onClick={() => setSelectedDay(d.iso)}
                className={`min-w-[54px] py-2 px-2.5 rounded-xl flex flex-col items-center gap-0.5 transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-b from-orange-500 to-amber-600 text-white shadow-[0_6px_18px_rgba(249,115,22,0.35)]"
                    : "neu-inset text-zinc-300 hover:text-white"
                }`}
              >
                <span className="text-[10.5px] uppercase opacity-80">{d.dayShort}</span>
                <span className="text-[14px] font-semibold">{d.dayNum}</span>
                {isToday && !active && <span className="w-1 h-1 rounded-full bg-orange-400" />}
              </button>
            );
          })}
        </div>
        <button
          onClick={() => onNavigate("calendar")}
          title="Open Full Calendar"
          className="neu-btn p-3 rounded-xl text-orange-400 hover:text-orange-300 shrink-0 cursor-pointer"
        >
          <CalendarIcon className="w-5 h-5" />
        </button>
      </div>

      {/* D. Quick Access */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { screen: "modes" as AppScreen, title: "Modes", sub: `${activeMode?.name ?? "Normal"} active`, icon: Layers, color: "#A78BFA" },
          { screen: "plans" as AppScreen, title: "Plans", sub: `${data.plans.length} active goals`, icon: Target, color: "#F97316" },
          { screen: "trackers" as AppScreen, title: "Trackers", sub: `${data.trackers.length} daily habits`, icon: Activity, color: "#38BDF8" },
          { screen: "modes" as AppScreen, title: "Routines", sub: `${activeRoutinesCount} automated`, icon: Repeat, color: "#34D399" },
        ].map((item) => (
          <button
            key={item.title}
            onClick={() => onNavigate(item.screen)}
            className="neu-btn rounded-2xl p-4 flex items-center gap-3.5 text-left hover:border-orange-500/40 cursor-pointer"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${item.color}20`, color: item.color }}
            >
              <item.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold">{item.title}</div>
              <div className="text-[11.5px] text-zinc-400 truncate">{item.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Main 3-Column Bento Grid: Schedule + Calendar Panel + Progress/Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* E. Today's Schedule */}
        <div className="neu-card rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">
              {selectedDay === todayISO ? "Today's Schedule" : `Schedule • ${formatDateShort(selectedDay)}`}
            </h2>
            <button
              onClick={() => onNavigate("tasks")}
              className="text-[12px] text-orange-400 hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {dayEvents.map((ev) => (
              <div
                key={ev.id}
                onClick={() => onNavigate("events")}
                className="neu-inset rounded-xl p-3 border-l-4 border-orange-500 cursor-pointer"
              >
                <div className="flex items-center justify-between text-[12.5px] font-medium">
                  <span>{ev.title}</span>
                  <span className="text-[11px] text-orange-400">
                    {formatTime12h(ev.startTime)}
                  </span>
                </div>
                {ev.location && (
                  <div className="text-[11px] text-zinc-400 mt-0.5">{ev.location}</div>
                )}
              </div>
            ))}

            {dayReminders.map((rem) => (
              <div
                key={rem.id}
                onClick={() => onNavigate("reminders")}
                className="neu-inset rounded-xl p-3 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Bell className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className={`text-[12.5px] truncate ${rem.completed ? "line-through text-zinc-500" : ""}`}>
                    {rem.title}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-400 shrink-0">
                  {formatTime12h(rem.time)}
                </span>
              </div>
            ))}

            {dayTasks.map((t) => (
              <div
                key={t.id}
                onClick={() => onToggleTask(t.id)}
                className="neu-inset rounded-xl p-3 flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                      t.completed
                        ? "bg-orange-500 border-orange-500 text-white"
                        : "border-zinc-500 group-hover:border-orange-400"
                    }`}
                  >
                    {t.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span className={`text-[12.5px] truncate ${t.completed ? "line-through text-zinc-500" : ""}`}>
                    {t.title}
                  </span>
                </div>
                {t.reminderTime && (
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" />
                    {formatTime12h(t.reminderTime)}
                  </span>
                )}
              </div>
            ))}

            {dayTasks.length === 0 && dayEvents.length === 0 && dayReminders.length === 0 && (
              <div className="py-10 text-center text-[12.5px] text-zinc-500">
                Nothing scheduled for this day yet.
              </div>
            )}
          </div>
        </div>

        {/* C. Calendar Panel */}
        <div className="neu-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-semibold">
              {new Date(calYear, calMonth, 1).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  if (calMonth === 0) {
                    setCalYear((y) => y - 1);
                    setCalMonth(11);
                  } else setCalMonth((m) => m - 1);
                }}
                className="neu-btn p-1.5 rounded-lg cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  if (calMonth === 11) {
                    setCalYear((y) => y + 1);
                    setCalMonth(0);
                  } else setCalMonth((m) => m + 1);
                }}
                className="neu-btn p-1.5 rounded-lg cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center text-[11px] text-zinc-500 mb-1.5">
            {["M", "T", "W", "T", "F", "S", "S"].map((w, i) => (
              <div key={i}>{w}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 flex-1 items-center">
            {calCells.map((cell, idx) => {
              if (!cell.day || !cell.isoDate) return <div key={idx} className="h-8" />;
              const active = cell.isoDate === selectedDay;
              const hasAct = datesWithActivity.has(cell.isoDate);
              return (
                <button
                  key={cell.isoDate}
                  onClick={() => setSelectedDay(cell.isoDate!)}
                  className={`relative h-8 w-8 mx-auto rounded-full text-[12px] flex items-center justify-center cursor-pointer transition-all ${
                    active
                      ? "bg-orange-500 text-white font-semibold shadow-[0_0_14px_rgba(249,115,22,0.45)]"
                      : cell.isToday
                        ? "ring-1 ring-orange-400 text-orange-400 font-semibold"
                        : "hover:bg-white/[0.07]"
                  }`}
                >
                  {cell.day}
                  {hasAct && (
                    <span
                      className={`absolute bottom-0.5 w-1 h-1 rounded-full ${
                        active ? "bg-white" : "bg-orange-400"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* F. Progress & Day Balance */}
        <div className="neu-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Progress &amp; Day Balance</h2>
            <span className="text-[13px] font-semibold text-orange-400">{dayBalancePct}%</span>
          </div>

          {/* Circular Balance Gauge */}
          <div className="flex items-center justify-center py-1">
            <div className="relative w-32 h-32 rounded-full neu-inset flex items-center justify-center">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={`${(dayBalancePct / 100) * 264} 264`}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-[20px] font-bold">{dayBalancePct}%</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider">Balanced</div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 text-[12px]">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-zinc-400">Task Completion</span>
                <span className="font-medium">{taskProgressPct}%</span>
              </div>
              <div className="h-2 rounded-full neu-inset overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                  style={{ width: `${taskProgressPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-zinc-400">Habit &amp; Tracker Progress</span>
                <span className="font-medium">{trackerProgressPct}%</span>
              </div>
              <div className="h-2 rounded-full neu-inset overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                  style={{ width: `${trackerProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between pt-1 text-zinc-400">
              <span>Active Routines</span>
              <span className="text-zinc-200 font-medium">{activeRoutinesCount} scheduled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
