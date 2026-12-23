import { useState } from "react";
import {
  Activity,
  Bell,
  Calendar,
  CheckSquare,
  Dumbbell,
  FileText,
  Heart,
  Layers,
  Plus,
  Repeat,
  RotateCcw,
  RotateCw,
  Settings,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { AppScreen, RadialShortcut } from "../types";

interface WolfRadialMenuProps {
  shortcuts: RadialShortcut[];
  onTriggerAction: (actionId: string) => void;
  onUpdateShortcut: (position: number, actionId: string, label: string, color: string) => Promise<unknown>;
}

const AVAILABLE_ACTIONS: Array<{ actionId: string; label: string; color: string; screen?: AppScreen }> = [
  { actionId: "note", label: "Important Note", color: "#F97316" },
  { actionId: "event", label: "Event", color: "#FB923C" },
  { actionId: "reminder", label: "Reminder", color: "#FBBF24" },
  { actionId: "health", label: "Health Report", color: "#34D399" },
  { actionId: "modes", label: "Modes", color: "#A78BFA" },
  { actionId: "tasks", label: "Tasks", color: "#F97316" },
  { actionId: "trackers", label: "Tracker", color: "#38BDF8" },
  { actionId: "routines", label: "Routine", color: "#818CF8" },
  { actionId: "calendar", label: "Calendar", color: "#D4A359" },
  { actionId: "money", label: "Money", color: "#10B981" },
  { actionId: "ai", label: "AI Assistant", color: "#F472B6" },
  { actionId: "quick-add", label: "+ Add", color: "#F97316" },
  { actionId: "plans", label: "Plans", color: "#F59E0B" },
  { actionId: "yoga", label: "Exercise AI", color: "#10B981" },
];

function ActionIcon({ actionId, className }: { actionId: string; className?: string }) {
  switch (actionId) {
    case "note":
      return <FileText className={className} />;
    case "event":
      return <Calendar className={className} />;
    case "reminder":
      return <Bell className={className} />;
    case "health":
      return <Heart className={className} />;
    case "modes":
      return <Layers className={className} />;
    case "tasks":
      return <CheckSquare className={className} />;
    case "trackers":
      return <Activity className={className} />;
    case "routines":
      return <Repeat className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "money":
      return <Wallet className={className} />;
    case "ai":
      return <Sparkles className={className} />;
    case "plans":
      return <Layers className={className} />;
    case "yoga":
      return <Dumbbell className={className} />;
    default:
      return <Plus className={className} />;
  }
}

function WolfLogoSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M14 12L24 22L32 18L40 22L50 12L52 32L44 46L32 54L20 46L12 32L14 12Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M21 31L27 33L23 36L21 31Z" fill="currentColor" />
      <path d="M43 31L37 33L41 36L43 31Z" fill="currentColor" />
      <path d="M29 42L32 46L35 42H29Z" fill="currentColor" />
    </svg>
  );
}

export function WolfRadialMenu({
  shortcuts,
  onTriggerAction,
  onUpdateShortcut,
}: WolfRadialMenuProps) {
  const [open, setOpen] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [customizing, setCustomizing] = useState(false);
  const [editingPos, setEditingPos] = useState<number | null>(null);

  const ordered = Array.from({ length: 12 }, (_, idx) => {
    const found = shortcuts.find((s) => s.position === idx);
    return (
      found ?? {
        position: idx,
        actionId: AVAILABLE_ACTIONS[idx].actionId,
        label: AVAILABLE_ACTIONS[idx].label,
        color: AVAILABLE_ACTIONS[idx].color,
      }
    );
  });

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setRotationDeg((prev) => prev + (e.deltaY > 0 ? 30 : -30));
  };

  return (
    <>
      {/* Radial Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setOpen(false)}
          onWheel={handleWheel}
        >
          <div
            className="relative w-[380px] h-[380px] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Outer Ring */}
            <div className="absolute inset-6 rounded-full border border-orange-500/20 bg-[#18181E]/75 shadow-[0_0_50px_rgba(249,115,22,0.18)]" />

            {/* 12 Circular Shortcuts */}
            {ordered.map((item, idx) => {
              const angleRad = ((idx * 30 + rotationDeg - 90) * Math.PI) / 180;
              const radius = 148;
              const x = Math.cos(angleRad) * radius;
              const y = Math.sin(angleRad) * radius;

              return (
                <button
                  key={idx}
                  onClick={() => {
                    onTriggerAction(item.actionId);
                    setOpen(false);
                  }}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  title={item.label}
                  className="group absolute w-14 h-14 rounded-2xl neu-btn flex flex-col items-center justify-center gap-0.5 hover:border-orange-500/60 hover:scale-110 transition-all cursor-pointer"
                >
                  <span style={{ color: item.color }}>
                    <ActionIcon actionId={item.actionId} className="w-4 h-4" />
                  </span>
                  <span className="text-[9.5px] font-medium text-zinc-200 max-w-[50px] truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}

            {/* Center Settings Button (exclusively customizes radial menu) */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <button
                onClick={() => setCustomizing(true)}
                title="Customize Wolf Radial Shortcuts"
                className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-[0_0_28px_rgba(249,115,22,0.45)] flex flex-col items-center justify-center gap-1 hover:scale-105 transition-transform cursor-pointer"
              >
                <Settings className="w-6 h-6" />
                <span className="text-[9.5px] font-semibold uppercase tracking-wider">
                  Customize
                </span>
              </button>

              <div className="flex items-center gap-2 mt-1">
                <button
                  onClick={() => setRotationDeg((r) => r - 30)}
                  title="Rotate Left"
                  className="p-1.5 rounded-full neu-btn text-zinc-300 hover:text-orange-400 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  title="Close Menu"
                  className="p-1.5 rounded-full neu-btn text-zinc-300 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setRotationDeg((r) => r + 30)}
                  title="Rotate Right"
                  className="p-1.5 rounded-full neu-btn text-zinc-300 hover:text-orange-400 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wolf Floating Action Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        title="Wolf Radial Action Menu"
        className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-[0_10px_30px_rgba(249,115,22,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        <WolfLogoSvg className="w-8 h-8" />
      </button>

      {/* Radial Customization Modal */}
      {customizing && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl neu-card p-6 space-y-4 text-zinc-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[16px] font-semibold">Customize Wolf Radial Menu</h3>
                <p className="text-[12px] text-zinc-400">
                  Assign any of the 12 circular positions to your preferred TaskOra action.
                </p>
              </div>
              <button
                onClick={() => {
                  setCustomizing(false);
                  setEditingPos(null);
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
              {ordered.map((slot) => (
                <div
                  key={slot.position}
                  className="rounded-xl neu-inset p-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Slot #{slot.position + 1}</span>
                    <button
                      onClick={() =>
                        setEditingPos(editingPos === slot.position ? null : slot.position)
                      }
                      className="text-orange-400 hover:underline cursor-pointer"
                    >
                      {editingPos === slot.position ? "Done" : "Change"}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-[12.5px] font-medium">
                    <span style={{ color: slot.color }}>
                      <ActionIcon actionId={slot.actionId} className="w-4 h-4" />
                    </span>
                    <span className="truncate">{slot.label}</span>
                  </div>

                  {editingPos === slot.position && (
                    <select
                      value={slot.actionId}
                      onChange={async (e) => {
                        const chosen = AVAILABLE_ACTIONS.find(
                          (a) => a.actionId === e.target.value
                        );
                        if (chosen) {
                          await onUpdateShortcut(
                            slot.position,
                            chosen.actionId,
                            chosen.label,
                            chosen.color
                          );
                        }
                        setEditingPos(null);
                      }}
                      className="w-full rounded-lg bg-[#141418] border border-white/10 px-2 py-1 text-[11.5px] text-white outline-none"
                    >
                      {AVAILABLE_ACTIONS.map((a) => (
                        <option key={a.actionId} value={a.actionId}>
                          {a.label}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
