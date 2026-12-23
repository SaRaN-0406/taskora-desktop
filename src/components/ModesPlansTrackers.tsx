import { useMemo, useState } from "react";
import {
  Activity,
  BellOff,
  Check,
  ExternalLink,
  GraduationCap,
  Layers,
  Plus,
  Repeat,
  Target,
  Trash2,
} from "lucide-react";
import { AppData } from "../types";
import { getTodayISO, toISODate } from "../utils/nlp";

interface ModesRoutinesProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
  onOpenUrl: (url: string) => Promise<unknown>;
}

export function ModesRoutinesWorkspace({ data, onMutate, onOpenUrl }: ModesRoutinesProps) {
  const [routineName, setRoutineName] = useState("");
  const [routineModeId, setRoutineModeId] = useState(data.modes[0]?.id ?? "mode-study");
  const [routineStart, setRoutineStart] = useState("08:00");
  const [routineEnd, setRoutineEnd] = useState("10:00");
  const [courseTitle, setCourseTitle] = useState("");
  const [coursePlatform, setCoursePlatform] = useState("Coursera");
  const [courseUrl, setCourseUrl] = useState("");

  const handleAddRoutine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!routineName.trim()) return;
    await onMutate("createRoutine", {
      name: routineName.trim(),
      modeId: routineModeId,
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      startTime: routineStart,
      endTime: routineEnd,
      scheduleType: "weekly",
    });
    setRoutineName("");
  };

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim() || !courseUrl.trim()) return;
    await onMutate("createCourse", {
      title: courseTitle.trim(),
      platform: coursePlatform.trim() || "Web",
      url: courseUrl.startsWith("http") ? courseUrl.trim() : `https://${courseUrl.trim()}`,
      color: "#F97316",
    });
    setCourseTitle("");
    setCourseUrl("");
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* C. Course Shortcuts near header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Modes &amp; Routines</h1>
          <p className="text-[12.5px] text-zinc-400">
            Automate focus profiles, notification muting, and direct course shortcuts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data.courses.map((c) => (
            <div key={c.id} className="neu-btn rounded-xl px-3 py-1.5 flex items-center gap-2 text-[12px]">
              <button
                onClick={() => onOpenUrl(c.url)}
                className="flex items-center gap-1.5 hover:text-orange-400 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-orange-400" />
                <span className="font-medium">{c.title}</span>
                <span className="text-[10.5px] text-zinc-400">({c.platform})</span>
                <ExternalLink className="w-3 h-3 text-zinc-500" />
              </button>
              <button
                onClick={() => onMutate("deleteCourse", { id: c.id })}
                className="text-zinc-500 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Course Shortcut */}
      <form onSubmit={handleAddCourse} className="neu-card rounded-2xl p-4 flex flex-wrap gap-2.5 items-center">
        <span className="text-[12px] font-medium text-orange-400 mr-1">Add Course Shortcut:</span>
        <input
          type="text"
          value={courseTitle}
          onChange={(e) => setCourseTitle(e.target.value)}
          placeholder="Course name (e.g., Python Course)"
          className="flex-1 min-w-[160px] neu-inset rounded-xl px-3 py-1.5 text-[12.5px] outline-none"
        />
        <input
          type="text"
          value={coursePlatform}
          onChange={(e) => setCoursePlatform(e.target.value)}
          placeholder="Platform (Coursera)"
          className="w-36 neu-inset rounded-xl px-3 py-1.5 text-[12.5px] outline-none"
        />
        <input
          type="text"
          value={courseUrl}
          onChange={(e) => setCourseUrl(e.target.value)}
          placeholder="https://..."
          className="flex-1 min-w-[180px] neu-inset rounded-xl px-3 py-1.5 text-[12.5px] outline-none"
        />
        <button
          type="submit"
          className="px-3.5 py-1.5 rounded-xl bg-orange-500 text-white text-[12px] font-medium cursor-pointer"
        >
          Save Shortcut
        </button>
      </form>

      {/* A. Modes Grid */}
      <div className="space-y-3">
        <h2 className="text-[15px] font-semibold flex items-center gap-2">
          <Layers className="w-4 h-4 text-orange-400" />
          Focus Modes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onMutate("activateMode", { id: mode.id })}
              className={`rounded-2xl p-4 text-left transition-all cursor-pointer ${
                mode.active
                  ? "bg-gradient-to-br from-orange-500/25 to-amber-500/10 border border-orange-500/60"
                  : "neu-card hover:border-orange-500/35"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: mode.color }}
                />
                {mode.active && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500 text-white font-semibold">
                    ACTIVE
                  </span>
                )}
              </div>
              <div className="text-[14.5px] font-semibold">{mode.name}</div>
              <div className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1">
                {mode.muteNotifications && <BellOff className="w-3 h-3 text-orange-400" />}
                <span>{mode.dnd ? "DND Enabled" : "Normal Alerts"}</span>
              </div>
              <div className="text-[10.5px] text-zinc-500 mt-2 truncate">
                {mode.allowedApps.join(", ")}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* B. Routines */}
      <div className="space-y-3">
        <h2 className="text-[15px] font-semibold flex items-center gap-2">
          <Repeat className="w-4 h-4 text-orange-400" />
          Scheduled Routines
        </h2>

        <form onSubmit={handleAddRoutine} className="neu-card rounded-2xl p-4 flex flex-wrap gap-3 items-center">
          <input
            type="text"
            value={routineName}
            onChange={(e) => setRoutineName(e.target.value)}
            placeholder="Routine name (e.g., Study Routine Mon-Fri)..."
            className="flex-1 min-w-[200px] neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
          />
          <select
            value={routineModeId}
            onChange={(e) => setRoutineModeId(e.target.value)}
            className="neu-inset rounded-xl px-3 py-2 text-[12.5px] outline-none"
          >
            {data.modes.map((m) => (
              <option key={m.id} value={m.id}>
                Activate {m.name}
              </option>
            ))}
          </select>
          <input
            type="time"
            value={routineStart}
            onChange={(e) => setRoutineStart(e.target.value)}
            className="neu-inset rounded-xl px-2.5 py-2 text-[12.5px] outline-none"
          />
          <input
            type="time"
            value={routineEnd}
            onChange={(e) => setRoutineEnd(e.target.value)}
            className="neu-inset rounded-xl px-2.5 py-2 text-[12.5px] outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-orange-500 text-white text-[12.5px] font-medium cursor-pointer"
          >
            Add Routine
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.routines.map((rtn) => {
            const mode = data.modes.find((m) => m.id === rtn.modeId);
            return (
              <div key={rtn.id} className="neu-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[14px] font-semibold">{rtn.name}</div>
                  <div className="text-[12px] text-zinc-400 mt-0.5">
                    {rtn.days.join(", ")} • {rtn.startTime} – {rtn.endTime}
                  </div>
                  <div className="text-[11px] text-orange-400 mt-1">
                    Triggers: {mode?.name ?? "Focus"} Mode
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onMutate("toggleRoutine", { id: rtn.id })}
                    className={`px-3 py-1 rounded-full text-[11.5px] font-medium cursor-pointer ${
                      rtn.enabled ? "bg-orange-500 text-white" : "neu-inset text-zinc-400"
                    }`}
                  >
                    {rtn.enabled ? "Enabled" : "Paused"}
                  </button>
                  <button
                    onClick={() => onMutate("deleteRoutine", { id: rtn.id })}
                    className="p-1.5 text-zinc-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface PlansProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
}

export function PlansWorkspace({ data, onMutate }: PlansProps) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [strategy, setStrategy] = useState("");
  const [timeline, setTimeline] = useState("3 months");
  const [resources, setResources] = useState("");
  const [investment, setInvestment] = useState("");
  const [milestoneText, setMilestoneText] = useState<Record<string, string>>({});

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await onMutate("createPlan", {
      name: name.trim(),
      objective,
      strategy,
      timeline,
      resources,
      investment,
      milestones: [],
    });
    setName("");
    setObjective("");
    setStrategy("");
    setResources("");
    setInvestment("");
    setCreating(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Plans &amp; Goal Strategy</h1>
          <p className="text-[12.5px] text-zinc-400">
            Long-term objectives, strategies, timelines, resources, investment, and milestones
          </p>
        </div>
        <button
          onClick={() => setCreating((v) => !v)}
          className="px-4 py-2 rounded-xl bg-orange-500 text-white text-[12.5px] font-medium flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Plan
        </button>
      </div>

      {creating && (
        <form onSubmit={handleCreate} className="neu-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Plan name (e.g., Learn Python)"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="Timeline (e.g., 3 months)"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            placeholder="Objective"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
            placeholder="Strategy"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            value={resources}
            onChange={(e) => setResources(e.target.value)}
            placeholder="Required resources"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <input
            type="text"
            value={investment}
            onChange={(e) => setInvestment(e.target.value)}
            placeholder="Estimated investment"
            className="neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
          />
          <div className="md:col-span-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="px-4 py-2 text-[12.5px] text-zinc-400 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-orange-500 text-white text-[12.5px] font-medium cursor-pointer"
            >
              Save Plan
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.plans.map((plan) => {
          const done = plan.milestones.filter((m) => m.completed).length;
          const pct =
            plan.milestones.length > 0
              ? Math.round((done / plan.milestones.length) * 100)
              : 0;
          const linkedTasks = data.tasks.filter((t) => t.planId === plan.id);

          return (
            <div key={plan.id} className="neu-card rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold">{plan.name}</h3>
                    <span className="text-[11.5px] text-orange-400">{plan.timeline}</span>
                  </div>
                </div>
                <button
                  onClick={() => onMutate("deletePlan", { id: plan.id })}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                <div className="neu-inset rounded-xl p-2.5">
                  <div className="text-zinc-500 text-[10.5px] uppercase">Objective</div>
                  <div className="mt-0.5">{plan.objective || "—"}</div>
                </div>
                <div className="neu-inset rounded-xl p-2.5">
                  <div className="text-zinc-500 text-[10.5px] uppercase">Strategy</div>
                  <div className="mt-0.5">{plan.strategy || "—"}</div>
                </div>
                <div className="neu-inset rounded-xl p-2.5">
                  <div className="text-zinc-500 text-[10.5px] uppercase">Resources</div>
                  <div className="mt-0.5">{plan.resources || "—"}</div>
                </div>
                <div className="neu-inset rounded-xl p-2.5">
                  <div className="text-zinc-500 text-[10.5px] uppercase">Investment</div>
                  <div className="mt-0.5">{plan.investment || "—"}</div>
                </div>
              </div>

              {/* Milestones */}
              <div className="space-y-2">
                <div className="flex justify-between text-[12px]">
                  <span className="font-medium text-zinc-300">
                    Milestones ({done}/{plan.milestones.length})
                  </span>
                  <span className="text-orange-400 font-semibold">{pct}%</span>
                </div>
                <div className="h-2 rounded-full neu-inset overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="space-y-1.5 pt-1">
                  {plan.milestones.map((ms) => (
                    <button
                      key={ms.id}
                      onClick={() =>
                        onMutate("updatePlan", {
                          ...plan,
                          milestones: plan.milestones.map((m) =>
                            m.id === ms.id ? { ...m, completed: !m.completed } : m
                          ),
                        })
                      }
                      className="w-full flex items-center gap-2 text-left text-[12.5px] py-1 cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          ms.completed ? "bg-orange-500 border-orange-500 text-white" : "border-zinc-500"
                        }`}
                      >
                        {ms.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      <span className={ms.completed ? "line-through text-zinc-500" : ""}>
                        {ms.title}
                      </span>
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const txt = (milestoneText[plan.id] || "").trim();
                    if (!txt) return;
                    onMutate("updatePlan", {
                      ...plan,
                      milestones: [
                        ...plan.milestones,
                        { id: `ms-${Date.now()}`, title: txt, completed: false },
                      ],
                    });
                    setMilestoneText((prev) => ({ ...prev, [plan.id]: "" }));
                  }}
                  className="flex gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={milestoneText[plan.id] ?? ""}
                    onChange={(e) =>
                      setMilestoneText((prev) => ({ ...prev, [plan.id]: e.target.value }))
                    }
                    placeholder="Add milestone..."
                    className="flex-1 neu-inset rounded-xl px-3 py-1.5 text-[12px] outline-none"
                  />
                  <button
                    type="submit"
                    className="neu-btn px-3 py-1.5 rounded-xl text-[12px] text-orange-400 cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              </div>

              {linkedTasks.length > 0 && (
                <div className="pt-2 border-t border-white/[0.06] text-[11.5px] text-zinc-400">
                  Linked Tasks: {linkedTasks.map((t) => t.title).join(", ")}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface TrackersProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
}

export function TrackersWorkspace({ data, onMutate }: TrackersProps) {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("hrs");
  const [target, setTarget] = useState("2");
  const [logInputs, setLogInputs] = useState<Record<string, string>>({});

  const todayISO = getTodayISO();

  const last7Days = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() - (6 - i));
      return {
        iso: toISODate(d),
        label: d.toLocaleDateString("en-US", { weekday: "short" }),
      };
    });
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await onMutate("createTracker", {
      name: name.trim(),
      unit: unit.trim() || "units",
      dailyTarget: parseFloat(target) || 1,
      color: "#F97316",
    });
    setName("");
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Habit &amp; Activity Trackers</h1>
        <p className="text-[12.5px] text-zinc-400">
          Measure daily targets, record repeated measurements, and inspect 7-day consistency charts
        </p>
      </div>

      <form onSubmit={handleCreate} className="neu-card rounded-2xl p-4 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New tracker (e.g., Reading, Exercise, Sleep)..."
          className="flex-1 min-w-[200px] neu-inset rounded-xl px-3.5 py-2 text-[13px] outline-none"
        />
        <input
          type="number"
          step="0.5"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Daily target"
          className="w-28 neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <input
          type="text"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          placeholder="Unit (ml, hrs, pages)"
          className="w-32 neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-orange-500 text-white text-[12.5px] font-medium cursor-pointer"
        >
          Create Tracker
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.trackers.map((trk) => {
          const todaySum = data.trackerLogs
            .filter((l) => l.trackerId === trk.id && l.date === todayISO)
            .reduce((acc, l) => acc + l.value, 0);
          const pct = Math.min(100, Math.round((todaySum / Math.max(1, trk.dailyTarget)) * 100));

          return (
            <div key={trk.id} className="neu-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${trk.color}22`, color: trk.color }}
                  >
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold">{trk.name}</h3>
                    <p className="text-[11.5px] text-zinc-400">
                      Today: {todaySum} / {trk.dailyTarget} {trk.unit} ({pct}%)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onMutate("deleteTracker", { id: trk.id })}
                  className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="h-2.5 rounded-full neu-inset overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: trk.color }}
                />
              </div>

              {/* 7-day Mini Bar Chart */}
              <div className="grid grid-cols-7 gap-2 items-end h-20 pt-2">
                {last7Days.map((day) => {
                  const val = data.trackerLogs
                    .filter((l) => l.trackerId === trk.id && l.date === day.iso)
                    .reduce((acc, l) => acc + l.value, 0);
                  const hPct = Math.min(100, Math.round((val / Math.max(1, trk.dailyTarget)) * 100));
                  return (
                    <div key={day.iso} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full h-12 rounded-lg neu-inset flex items-end overflow-hidden p-0.5">
                        <div
                          className="w-full rounded-md transition-all"
                          style={{ height: `${Math.max(8, hPct)}%`, backgroundColor: trk.color }}
                        />
                      </div>
                      <span className="text-[10px] text-zinc-400">{day.label}</span>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = parseFloat(logInputs[trk.id] || "0");
                  if (!val) return;
                  onMutate("logTracker", { trackerId: trk.id, date: todayISO, value: val });
                  setLogInputs((prev) => ({ ...prev, [trk.id]: "" }));
                }}
                className="flex gap-2"
              >
                <input
                  type="number"
                  step="any"
                  value={logInputs[trk.id] ?? ""}
                  onChange={(e) =>
                    setLogInputs((prev) => ({ ...prev, [trk.id]: e.target.value }))
                  }
                  placeholder={`Log ${trk.unit}...`}
                  className="flex-1 neu-inset rounded-xl px-3 py-1.5 text-[12.5px] outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-orange-500 text-white text-[12px] font-medium cursor-pointer"
                >
                  + Log
                </button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
