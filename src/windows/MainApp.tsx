import { useMemo, useState } from "react";
import {
  Activity,
  Bell,
  Calendar as CalendarIcon,
  CheckSquare,
  Dumbbell,
  FileText,
  Heart,
  Home,
  Layers,
  Lock,
  Minus,
  Settings,
  Sparkles,
  Square,
  Target,
  Wallet,
  X,
} from "lucide-react";
import { useChronosData } from "../hooks/useChronosData";
import { AppScreen } from "../types";
import { HomeDashboard } from "../components/HomeDashboard";
import { TasksWorkspace } from "../components/TasksWorkspace";
import { NotesWorkspace } from "../components/NotesWorkspace";
import { FullCalendarView } from "../components/FullCalendarView";
import { EventsWorkspace, RemindersWorkspace } from "../components/EventsRemindersWorkspace";
import {
  ModesRoutinesWorkspace,
  PlansWorkspace,
  TrackersWorkspace,
} from "../components/ModesPlansTrackers";
import {
  HealthWorkspace,
  MoneyWorkspace,
  SettingsWorkspace,
} from "../components/MoneyHealthSettings";
import { AiAssistantPanel } from "../components/AiAssistantPanel";
import { WolfRadialMenu } from "../components/WolfRadialMenu";
import { TaskDetailPanel } from "../components/TaskDetailPanel";
import { YogaWorkspace } from "../yoga/YogaWorkspace";

export function MainApp() {
  const {
    data,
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
    toggleWidgetsVisible,
    toggleWidgetsLocked,
    showQuickAdd,
    setAutostartEnabled,
    openExternalUrl,
    pickFile,
    exportBackup,
    importBackup,
  } = useChronosData();

  const [screen, setScreen] = useState<AppScreen>("home");
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [pinEntry, setPinEntry] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const isLight = data.settings.theme_mode === "light";
  const configuredPin = (data.settings.app_pin || "").trim();
  const isLockedScreen = configuredPin.length > 0 && !unlocked;

  const selectedTask = useMemo(
    () => data.tasks.find((t) => t.id === selectedTaskId) ?? null,
    [data.tasks, selectedTaskId]
  );

  const pendingTasksCount = useMemo(
    () => data.tasks.filter((t) => !t.completed).length,
    [data.tasks]
  );
  const activeRemindersCount = useMemo(
    () => data.reminders.filter((r) => !r.completed).length,
    [data.reminders]
  );

  const handleRadialAction = (actionId: string) => {
    switch (actionId) {
      case "note":
        setScreen("notes");
        break;
      case "event":
        setScreen("events");
        break;
      case "reminder":
        setScreen("reminders");
        break;
      case "health":
        setScreen("health");
        break;
      case "yoga":
        setScreen("yoga");
        break;
      case "modes":
      case "routines":
        setScreen("modes");
        break;
      case "tasks":
        setScreen("tasks");
        break;
      case "trackers":
        setScreen("trackers");
        break;
      case "calendar":
        setScreen("calendar");
        break;
      case "money":
        setScreen("money");
        break;
      case "plans":
        setScreen("plans");
        break;
      case "ai":
        setAiDrawerOpen(true);
        break;
      case "quick-add":
        showQuickAdd();
        break;
      default:
        setScreen("home");
    }
  };

  if (isLockedScreen) {
    return (
      <div
        className={`h-full w-full flex items-center justify-center ${
          isLight ? "theme-light bg-[#ECEEF3] text-zinc-900" : "bg-[#141418] text-zinc-100"
        }`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pinEntry === configuredPin) setUnlocked(true);
            else setPinEntry("");
          }}
          className="neu-card rounded-3xl p-8 w-80 space-y-4 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-orange-500/15 text-orange-400 mx-auto flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-[18px] font-semibold">TaskOra Locked</h2>
          <input
            autoFocus
            type="password"
            value={pinEntry}
            onChange={(e) => setPinEntry(e.target.value)}
            placeholder="Enter PIN"
            className="w-full neu-inset rounded-xl px-4 py-2.5 text-center text-[15px] outline-none"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-medium text-[13px] cursor-pointer"
          >
            Unlock
          </button>
        </form>
      </div>
    );
  }

  return (
    <div
      className={`h-full w-full flex flex-col overflow-hidden border border-white/[0.08] ${
        isLight ? "theme-light bg-[#ECEEF3] text-zinc-900" : "bg-[#141418] text-[#F3F4F6]"
      }`}
    >
      {/* Custom Frameless Title Bar */}
      <header
        style={{ WebkitAppRegion: "drag" } as React.CSSProperties}
        className="h-11 shrink-0 border-b border-white/[0.07] px-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white text-[12px] font-bold shadow">
            T
          </div>
          <span className="text-[13px] font-semibold tracking-wide">TASKORA</span>
          <span className="text-[11px] text-zinc-400 hidden sm:inline">
            • Personal Life Management OS
          </span>
        </div>

        <div
          style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}
          className="flex items-center gap-1.5"
        >
          <button
            onClick={() => showQuickAdd()}
            className="neu-btn flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11.5px] text-orange-400 cursor-pointer mr-2"
          >
            <Sparkles className="w-3 h-3" />
            <span>Quick Capture</span>
            <kbd className="text-[10px] text-zinc-400 ml-1">Ctrl+Shift+Space</kbd>
          </button>

          <button
            onClick={() => window.chronos.windowControl("minimize")}
            title="Minimize"
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => window.chronos.windowControl("toggleMaximize")}
            title="Maximize / Restore"
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
          >
            <Square className="w-3 h-3" />
          </button>
          <button
            onClick={() => window.chronos.windowControl("hide")}
            title="Minimize to System Tray"
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-rose-500/80 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Left Navigation Sidebar */}
        <aside className="w-[232px] shrink-0 border-r border-white/[0.07] p-3 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-5">
            {/* Profile Chip */}
            <div className="neu-card rounded-2xl p-3 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white font-bold flex items-center justify-center shrink-0">
                {(data.settings.profile_name || "S").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold truncate">
                  {data.settings.profile_name || "Saran"}
                </div>
                <div className="text-[11px] text-zinc-400 truncate">
                  {data.settings.profile_subtitle || "Personal Life OS"}
                </div>
              </div>
            </div>

            {/* 4 Primary Sections */}
            <div className="space-y-1">
              <div className="px-2 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                Main
              </div>
              {[
                { id: "home" as AppScreen, label: "Home", icon: Home },
                { id: "money" as AppScreen, label: "Money", icon: Wallet },
                { id: "health" as AppScreen, label: "Health", icon: Heart },
                { id: "settings" as AppScreen, label: "Settings", icon: Settings },
              ].map((item) => {
                const active = screen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setScreen(item.id);
                      setSelectedTaskId(null);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white font-medium shadow-[0_4px_14px_rgba(249,115,22,0.35)]"
                        : "hover:bg-white/[0.05] text-zinc-300"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dedicated Feature Screens */}
            <div className="space-y-1">
              <div className="px-2 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                Modules
              </div>
              {[
                { id: "tasks" as AppScreen, label: "Tasks", icon: CheckSquare, badge: pendingTasksCount },
                { id: "notes" as AppScreen, label: "Notes & Study", icon: FileText, badge: data.notes.length },
                { id: "calendar" as AppScreen, label: "Calendar", icon: CalendarIcon },
                { id: "events" as AppScreen, label: "Events", icon: CalendarIcon, badge: data.events.length },
                { id: "reminders" as AppScreen, label: "Reminders", icon: Bell, badge: activeRemindersCount },
                { id: "modes" as AppScreen, label: "Modes & Routines", icon: Layers },
                { id: "plans" as AppScreen, label: "Plans", icon: Target },
                { id: "trackers" as AppScreen, label: "Trackers", icon: Activity },
                { id: "yoga" as AppScreen, label: "Exercise AI", icon: Dumbbell, badge: data.yogaSessions?.length || undefined },
                { id: "ai" as AppScreen, label: "AI Assistant", icon: Sparkles },
              ].map((item) => {
                const active = screen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setScreen(item.id);
                      setSelectedTaskId(null);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12.5px] transition-all cursor-pointer ${
                      active
                        ? "bg-orange-500/18 text-orange-400 font-medium border border-orange-500/35"
                        : "hover:bg-white/[0.05] text-zinc-300"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="text-[11px] opacity-75">{item.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Active Screen */}
        <div className="flex-1 flex min-w-0 min-h-0 overflow-hidden">
          {screen === "home" && (
            <HomeDashboard
              data={data}
              onNavigate={(s) => setScreen(s)}
              onToggleTask={toggleTask}
              onToggleWidgets={toggleWidgetsVisible}
              onQuickAdd={showQuickAdd}
            />
          )}

          {screen === "tasks" && (
            <TasksWorkspace
              data={data}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}
              onToggleTask={toggleTask}
              onCreateTask={createTask}
              onDeleteTask={deleteTask}
              onCreateList={createList}
              onDeleteList={deleteList}
            />
          )}

          {screen === "notes" && (
            <NotesWorkspace
              data={data}
              onMutate={mutate}
              onPickFile={pickFile}
              onOpenUrl={openExternalUrl}
            />
          )}

          {screen === "calendar" && (
            <FullCalendarView
              tasks={data.tasks}
              events={data.events}
              onScheduleTask={scheduleTaskOnCalendar}
              onCreateEvent={createEvent}
              onDeleteEvent={deleteEvent}
              onSelectTask={(t) => setSelectedTaskId(t.id)}
            />
          )}

          {screen === "events" && (
            <EventsWorkspace
              data={data}
              onCreateEvent={createEvent}
              onDeleteEvent={deleteEvent}
            />
          )}

          {screen === "reminders" && (
            <RemindersWorkspace data={data} onMutate={mutate} />
          )}

          {screen === "modes" && (
            <ModesRoutinesWorkspace
              data={data}
              onMutate={mutate}
              onOpenUrl={openExternalUrl}
            />
          )}

          {screen === "plans" && <PlansWorkspace data={data} onMutate={mutate} />}

          {screen === "trackers" && <TrackersWorkspace data={data} onMutate={mutate} />}

          {screen === "money" && <MoneyWorkspace data={data} onMutate={mutate} />}

          {screen === "health" && (
            <HealthWorkspace
              data={data}
              onMutate={mutate}
              onOpenYoga={() => setScreen("yoga")}
            />
          )}

          {screen === "yoga" && <YogaWorkspace data={data} onMutate={mutate} />}

          {screen === "settings" && (
            <SettingsWorkspace
              data={data}
              onMutate={mutate}
              onToggleWidgets={toggleWidgetsVisible}
              onToggleLock={toggleWidgetsLocked}
              onToggleAutostart={setAutostartEnabled}
              onExportBackup={exportBackup}
              onImportBackup={importBackup}
            />
          )}

          {screen === "ai" && (
            <div className="flex-1 flex flex-col min-h-0">
              <AiAssistantPanel
                data={data}
                executors={{ createTask, createEvent, mutate }}
              />
            </div>
          )}

          {selectedTask && (screen === "tasks" || screen === "calendar") && (
            <TaskDetailPanel
              task={selectedTask}
              lists={data.lists}
              onClose={() => setSelectedTaskId(null)}
              onUpdate={updateTask}
              onDelete={deleteTask}
            />
          )}
        </div>

        {/* Floating AI Assistant Button + Slide-over Drawer */}
        {screen !== "ai" && (
          <button
            onClick={() => setAiDrawerOpen((o) => !o)}
            title="Floating TaskOra AI Assistant"
            className="fixed bottom-6 right-24 z-30 h-14 px-4 rounded-2xl neu-btn flex items-center gap-2 text-orange-400 hover:text-orange-300 cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[12.5px] font-semibold">AI</span>
          </button>
        )}

        {aiDrawerOpen && (
          <div className="fixed bottom-24 right-6 z-40 w-[380px] h-[480px] rounded-3xl neu-card overflow-hidden flex flex-col">
            <div className="flex justify-end px-3 pt-2">
              <button
                onClick={() => setAiDrawerOpen(false)}
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <AiAssistantPanel
                data={data}
                executors={{ createTask, createEvent, mutate }}
                compact
              />
            </div>
          </div>
        )}

        {/* Wolf Radial Action Menu */}
        <WolfRadialMenu
          shortcuts={data.radialShortcuts}
          onTriggerAction={handleRadialAction}
          onUpdateShortcut={(position, actionId, label, color) =>
            mutate("updateRadialShortcut", { position, actionId, label, color })
          }
        />
      </div>
    </div>
  );
}
