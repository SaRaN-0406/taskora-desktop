import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, GripVertical, Plus, Trash2 } from "lucide-react";
import { CalendarEvent, Task } from "../types";
import { formatTime12h, getMondayCalendarGrid, getTodayISO, toISODate } from "../utils/nlp";

interface FullCalendarViewProps {
  tasks: Task[];
  events: CalendarEvent[];
  onScheduleTask: (taskId: string, date: string, startTime: string, endTime: string) => Promise<unknown>;
  onCreateEvent: (input: {
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    color?: string;
  }) => Promise<unknown>;
  onDeleteEvent: (id: string) => Promise<unknown>;
  onSelectTask: (task: Task) => void;
}

const HOURS = Array.from({ length: 16 }, (_, i) => i + 7); // 07:00 to 22:00
const WEEKDAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getMondayOfWeek(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = (day + 6) % 7;
  d.setDate(d.getDate() - diff);
  return d;
}

export function FullCalendarView({
  tasks,
  events,
  onScheduleTask,
  onCreateEvent,
  onDeleteEvent,
  onSelectTask,
}: FullCalendarViewProps) {
  const [mode, setMode] = useState<"week" | "month">("week");
  const [cursorDate, setCursorDate] = useState(new Date());
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [hoverSlot, setHoverSlot] = useState<string | null>(null);
  const [newEvtModal, setNewEvtModal] = useState<{ date: string; hour: number } | null>(null);
  const [newEvtTitle, setNewEvtTitle] = useState("");

  const todayISO = getTodayISO();

  const weekDays = useMemo(() => {
    const mon = getMondayOfWeek(cursorDate);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(mon);
      d.setDate(mon.getDate() + i);
      return {
        date: d,
        iso: toISODate(d),
        label: WEEKDAY_NAMES[i],
        dayNum: d.getDate(),
      };
    });
  }, [cursorDate]);

  const monthCells = useMemo(
    () => getMondayCalendarGrid(cursorDate.getFullYear(), cursorDate.getMonth()),
    [cursorDate]
  );

  const backlogTasks = useMemo(
    () => tasks.filter((t) => !t.completed),
    [tasks]
  );

  const navigatePrev = () => {
    const d = new Date(cursorDate);
    if (mode === "week") d.setDate(d.getDate() - 7);
    else d.setMonth(d.getMonth() - 1);
    setCursorDate(d);
  };

  const navigateNext = () => {
    const d = new Date(cursorDate);
    if (mode === "week") d.setDate(d.getDate() + 7);
    else d.setMonth(d.getMonth() + 1);
    setCursorDate(d);
  };

  const headerTitle =
    mode === "week"
      ? `${weekDays[0].date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })} – ${weekDays[6].date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}`
      : cursorDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const handleDropOnSlot = async (dateISO: string, hour: number) => {
    setHoverSlot(null);
    if (!draggedTaskId) return;
    const startTime = `${String(hour).padStart(2, "0")}:00`;
    const endTime = `${String(Math.min(hour + 1, 23)).padStart(2, "0")}:00`;
    await onScheduleTask(draggedTaskId, dateISO, startTime, endTime);
    setDraggedTaskId(null);
  };

  const handleCreateQuickEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvtModal || !newEvtTitle.trim()) return;
    const startTime = `${String(newEvtModal.hour).padStart(2, "0")}:00`;
    const endTime = `${String(Math.min(newEvtModal.hour + 1, 23)).padStart(2, "0")}:00`;
    await onCreateEvent({
      title: newEvtTitle.trim(),
      date: newEvtModal.date,
      startTime,
      endTime,
      color: "#D4A359",
    });
    setNewEvtTitle("");
    setNewEvtModal(null);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main Calendar Canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="px-6 py-4 border-b border-white/[0.07] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-[18px] font-semibold text-white tracking-tight">
              {headerTitle}
            </h2>
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={navigatePrev}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-zinc-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCursorDate(new Date())}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-[12px] text-zinc-300 cursor-pointer"
              >
                Today
              </button>
              <button
                onClick={navigateNext}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-zinc-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Month / Week Switch */}
          <div className="flex items-center bg-white/[0.05] p-0.5 rounded-xl border border-white/[0.06]">
            <button
              onClick={() => setMode("week")}
              className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                mode === "week"
                  ? "bg-[#D4A359] text-[#141416]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setMode("month")}
              className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                mode === "month"
                  ? "bg-[#D4A359] text-[#141416]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Month
            </button>
          </div>
        </div>

        {/* Week View */}
        {mode === "week" ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-white/[0.07] bg-[#131317]">
              <div className="p-2" />
              {weekDays.map((wd) => {
                const isToday = wd.iso === todayISO;
                return (
                  <div
                    key={wd.iso}
                    className="py-2.5 px-2 text-center border-l border-white/[0.05]"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                      {wd.label}
                    </div>
                    <div
                      className={`mt-1 w-7 h-7 mx-auto rounded-full flex items-center justify-center text-[13px] font-medium ${
                        isToday
                          ? "bg-[#D4A359] text-[#141416] font-semibold"
                          : "text-zinc-200"
                      }`}
                    >
                      {wd.dayNum}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hourly Time Grid */}
            <div className="flex-1 overflow-y-auto">
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  className="grid grid-cols-[60px_repeat(7,1fr)] min-h-[54px] border-b border-white/[0.04]"
                >
                  <div className="pr-2 pt-1 text-right text-[11px] text-zinc-500">
                    {formatTime12h(`${hour}:00`)}
                  </div>
                  {weekDays.map((wd) => {
                    const slotKey = `${wd.iso}-${hour}`;
                    const isOver = hoverSlot === slotKey;

                    const slotEvents = events.filter((ev) => {
                      if (ev.date !== wd.iso) return false;
                      const evH = parseInt(ev.startTime.split(":")[0], 10);
                      return evH === hour;
                    });

                    const slotTasks = tasks.filter((t) => {
                      if (t.dueDate !== wd.iso || !t.reminderTime) return false;
                      const tH = parseInt(t.reminderTime.split(":")[0], 10);
                      const alreadyHasEvent = slotEvents.some((e) => e.taskId === t.id);
                      return tH === hour && !alreadyHasEvent;
                    });

                    return (
                      <div
                        key={slotKey}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoverSlot(slotKey);
                        }}
                        onDragLeave={() => setHoverSlot(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleDropOnSlot(wd.iso, hour);
                        }}
                        onDoubleClick={() => setNewEvtModal({ date: wd.iso, hour })}
                        className={`border-l border-white/[0.05] p-1 transition-colors relative group ${
                          isOver ? "bg-[#D4A359]/15" : "hover:bg-white/[0.02]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setNewEvtModal({ date: wd.iso, hour })}
                          title="Double-click or click + to add event"
                          className="opacity-0 group-hover:opacity-100 absolute right-1 top-1 p-0.5 rounded bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>

                        <div className="space-y-1">
                          {slotEvents.map((ev) => (
                            <div
                              key={ev.id}
                              className="group/ev rounded-md px-2 py-1 text-[11px] bg-[#D4A359]/18 border-l-2 border-[#D4A359] text-zinc-100 flex items-center justify-between gap-1"
                            >
                              <span className="truncate font-medium">
                                {ev.title}
                              </span>
                              <button
                                onClick={() => onDeleteEvent(ev.id)}
                                className="opacity-0 group-hover/ev:opacity-100 text-zinc-400 hover:text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                          {slotTasks.map((t) => (
                            <div
                              key={t.id}
                              onClick={() => onSelectTask(t)}
                              className="rounded-md px-2 py-1 text-[11px] bg-white/[0.07] border-l-2 border-zinc-400 text-zinc-200 truncate cursor-pointer hover:bg-white/[0.12]"
                            >
                              {t.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Month View */
          <div className="flex-1 flex flex-col overflow-hidden p-4">
            <div className="grid grid-cols-7 text-center text-[11.5px] font-medium text-zinc-500 pb-2">
              {WEEKDAY_NAMES.map((w) => (
                <div key={w}>{w}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 auto-rows-fr gap-1.5 flex-1">
              {monthCells.map((cell, idx) => {
                if (!cell.day || !cell.isoDate) {
                  return (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.015] border border-white/[0.03]"
                    />
                  );
                }
                const iso = cell.isoDate;
                const dayEvents = events.filter((e) => e.date === iso);
                const dayTasks = tasks.filter((t) => t.dueDate === iso);
                const isOver = hoverSlot === iso;

                return (
                  <div
                    key={iso}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setHoverSlot(iso);
                    }}
                    onDragLeave={() => setHoverSlot(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleDropOnSlot(iso, 9);
                    }}
                    onDoubleClick={() => setNewEvtModal({ date: iso, hour: 9 })}
                    className={`rounded-xl border p-2 flex flex-col overflow-hidden transition-colors ${
                      isOver
                        ? "bg-[#D4A359]/15 border-[#D4A359]/60"
                        : "bg-white/[0.025] border-white/[0.06] hover:border-white/[0.14]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] ${
                          cell.isToday
                            ? "bg-[#D4A359] text-[#141416] font-semibold"
                            : "text-zinc-300"
                        }`}
                      >
                        {cell.day}
                      </span>
                    </div>
                    <div className="space-y-1 overflow-y-auto flex-1">
                      {dayEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className="text-[10.5px] px-1.5 py-0.5 rounded bg-[#D4A359]/20 text-[#F3D5A5] truncate"
                        >
                          {ev.startTime} {ev.title}
                        </div>
                      ))}
                      {dayTasks.map((t) => (
                        <div
                          key={t.id}
                          onClick={() => onSelectTask(t)}
                          className={`text-[10.5px] px-1.5 py-0.5 rounded bg-white/[0.06] truncate cursor-pointer ${
                            t.completed ? "line-through text-zinc-500" : "text-zinc-200"
                          }`}
                        >
                          • {t.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right Draggable Task Side Panel */}
      <aside className="w-[260px] shrink-0 border-l border-white/[0.07] bg-[#121216] flex flex-col">
        <div className="px-4 py-3.5 border-b border-white/[0.07]">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-zinc-300">
            Schedule Tasks
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Drag any task onto a calendar hour or day
          </p>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {backlogTasks.map((task) => (
            <div
              key={task.id}
              draggable
              onDragStart={() => setDraggedTaskId(task.id)}
              onDragEnd={() => {
                setDraggedTaskId(null);
                setHoverSlot(null);
              }}
              onClick={() => onSelectTask(task)}
              className="group rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] px-3 py-2.5 cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-start gap-2">
                <GripVertical className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#D4A359] mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] text-zinc-200 font-medium truncate">
                    {task.title}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">
                    {task.dueDate ? task.dueDate : "Unscheduled"}
                    {task.reminderTime ? ` • ${formatTime12h(task.reminderTime)}` : ""}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Quick Create Event Modal */}
      {newEvtModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateQuickEvent}
            className="w-full max-w-sm rounded-2xl bg-[#1A1A20] border border-white/10 p-5 space-y-4 shadow-2xl"
          >
            <div>
              <h3 className="text-[15px] font-semibold text-white">New Calendar Event</h3>
              <p className="text-[12px] text-zinc-400 mt-0.5">
                {newEvtModal.date} at {formatTime12h(`${newEvtModal.hour}:00`)}
              </p>
            </div>
            <input
              autoFocus
              type="text"
              value={newEvtTitle}
              onChange={(e) => setNewEvtTitle(e.target.value)}
              placeholder="Event title..."
              className="w-full rounded-xl bg-white/[0.05] border border-white/10 focus:border-[#D4A359] px-3.5 py-2 text-[13px] text-white outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewEvtModal(null)}
                className="px-3.5 py-1.5 rounded-lg text-[12px] text-zinc-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#D4A359] text-[#141416] text-[12px] font-semibold hover:bg-[#e0b26b] cursor-pointer"
              >
                Create Event
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
