import { useState } from "react";
import { AlarmClock, Bell, Calendar, Check, Clock, MapPin, Plus, Repeat, Trash2 } from "lucide-react";
import { AppData, Priority } from "../types";
import { formatDateShort, formatTime12h, getTodayISO, getTomorrowISO } from "../utils/nlp";

interface EventsWorkspaceProps {
  data: AppData;
  onCreateEvent: (input: {
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    location?: string;
    notes?: string;
    color?: string;
  }) => Promise<unknown>;
  onDeleteEvent: (id: string) => Promise<unknown>;
}

export function EventsWorkspace({ data, onCreateEvent, onDeleteEvent }: EventsWorkspaceProps) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getTodayISO());
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("11:00");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreateEvent({
      title: title.trim(),
      date,
      startTime,
      endTime,
      location: location.trim(),
      notes: notes.trim(),
      color: "#F97316",
    });
    setTitle("");
    setLocation("");
    setNotes("");
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Events Manager</h1>
        <p className="text-[12.5px] text-zinc-400">
          Exams, presentations, meetings, and appointments synced with Calendar &amp; Home
        </p>
      </div>

      <form onSubmit={handleSubmit} className="neu-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-6 gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event title (e.g., College Exam, Project Presentation)..."
          className="md:col-span-2 neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-medium text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </button>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location (optional)"
          className="md:col-span-2 neu-inset rounded-xl px-3.5 py-2 text-[12.5px] outline-none"
        />
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes or agenda..."
          className="md:col-span-4 neu-inset rounded-xl px-3.5 py-2 text-[12.5px] outline-none"
        />
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.events.map((ev) => (
          <div key={ev.id} className="neu-card rounded-2xl p-4 border-l-4 border-orange-500 flex justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <div className="text-[15px] font-semibold truncate">{ev.title}</div>
              <div className="flex flex-wrap items-center gap-3 text-[12px] text-zinc-400">
                <span className="inline-flex items-center gap-1 text-orange-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDateShort(ev.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTime12h(ev.startTime)} – {formatTime12h(ev.endTime)}
                </span>
                {ev.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {ev.location}
                  </span>
                )}
              </div>
              {ev.notes && <p className="text-[12px] text-zinc-400">{ev.notes}</p>}
            </div>
            <button
              onClick={() => onDeleteEvent(ev.id)}
              className="text-zinc-500 hover:text-rose-400 self-start p-1 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

interface RemindersWorkspaceProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
}

export function RemindersWorkspace({ data, onMutate }: RemindersWorkspaceProps) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getTodayISO());
  const [time, setTime] = useState("09:00");
  const [repeatRule, setRepeatRule] = useState<"once" | "daily" | "weekly" | "monthly">("once");
  const [priority, setPriority] = useState<Priority>("medium");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onMutate("createReminder", {
      title: title.trim(),
      date,
      time,
      repeatRule,
      priority,
    });
    setTitle("");
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Reminders</h1>
        <p className="text-[12.5px] text-zinc-400">
          One-time and repeating alerts with snooze, priority levels, and native Windows notifications
        </p>
      </div>

      <form onSubmit={handleCreate} className="neu-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-6 gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Remind me to (e.g., Take medicine, Pay bill)..."
          className="md:col-span-2 neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <select
          value={repeatRule}
          onChange={(e) => setRepeatRule(e.target.value as typeof repeatRule)}
          className="neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        >
          <option value="once">One-time</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <div className="flex gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="neu-inset rounded-xl px-2.5 py-2 text-[12.5px] outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-medium text-[13px] px-3 cursor-pointer"
          >
            Add
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {data.reminders.map((rem) => (
          <div
            key={rem.id}
            className="neu-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => onMutate("toggleReminder", { id: rem.id })}
                className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer ${
                  rem.completed ? "bg-orange-500 border-orange-500 text-white" : "border-zinc-500"
                }`}
              >
                {rem.completed && <Check className="w-3 h-3 stroke-[3]" />}
              </button>
              <div className="min-w-0">
                <div className={`text-[14px] font-semibold ${rem.completed ? "line-through text-zinc-500" : ""}`}>
                  {rem.title}
                </div>
                <div className="flex items-center gap-3 text-[11.5px] text-zinc-400 mt-0.5">
                  <span className="inline-flex items-center gap-1 text-orange-400">
                    <Bell className="w-3 h-3" />
                    {formatDateShort(rem.date)} at {formatTime12h(rem.time)}
                  </span>
                  <span className="inline-flex items-center gap-1 capitalize">
                    <Repeat className="w-3 h-3" />
                    {rem.repeatRule}
                  </span>
                  <span className="capitalize px-1.5 py-0.5 rounded bg-white/[0.06]">{rem.priority}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onMutate("snoozeReminder", {
                    id: rem.id,
                    date: getTomorrowISO(),
                    time: rem.time,
                  })
                }
                className="neu-btn px-2.5 py-1.5 rounded-xl text-[11.5px] text-zinc-300 flex items-center gap-1 cursor-pointer"
              >
                <AlarmClock className="w-3.5 h-3.5 text-orange-400" />
                Snooze Tomorrow
              </button>
              <button
                onClick={() => onMutate("deleteReminder", { id: rem.id })}
                className="p-2 text-zinc-500 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
