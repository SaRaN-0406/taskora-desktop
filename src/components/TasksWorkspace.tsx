import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Flag,
  Folder,
  FolderPlus,
  Plus,
  Trash2,
} from "lucide-react";
import { AppData, Task } from "../types";
import { formatDateShort, formatTime12h, getTodayISO, parseQuickTaskInput } from "../utils/nlp";

interface TasksWorkspaceProps {
  data: AppData;
  selectedTaskId: string | null;
  onSelectTask: (id: string | null) => void;
  onToggleTask: (id: string) => Promise<unknown>;
  onCreateTask: (input: {
    title: string;
    dueDate?: string | null;
    reminderTime?: string | null;
    tags?: string[];
    listId?: string;
    priority?: Task["priority"];
    recurrence?: Task["recurrence"];
  }) => Promise<unknown>;
  onDeleteTask: (id: string) => Promise<unknown>;
  onCreateList: (name: string, color: string) => Promise<unknown>;
  onDeleteList: (id: string) => Promise<unknown>;
}

const FOLDER_COLORS = ["#F97316", "#D4A359", "#A78BFA", "#60A5FA", "#34D399", "#FB7185"];

export function TasksWorkspace({
  data,
  selectedTaskId,
  onSelectTask,
  onToggleTask,
  onCreateTask,
  onDeleteTask,
  onCreateList,
  onDeleteList,
}: TasksWorkspaceProps) {
  const [activeFolder, setActiveFolder] = useState<string>("all");
  const [filterMode, setFilterMode] = useState<"all" | "pending" | "completed">("all");
  const [newTaskText, setNewTaskText] = useState("");
  const [addingFolder, setAddingFolder] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [folderColor, setFolderColor] = useState(FOLDER_COLORS[0]);

  const todayISO = getTodayISO();

  const folderCounts = useMemo(() => {
    const map: Record<string, { total: number; done: number }> = {
      all: { total: data.tasks.length, done: data.tasks.filter((t) => t.completed).length },
      inbox: {
        total: data.tasks.filter((t) => t.listId === "inbox").length,
        done: data.tasks.filter((t) => t.listId === "inbox" && t.completed).length,
      },
    };
    for (const l of data.lists) {
      const listTasks = data.tasks.filter((t) => t.listId === l.id);
      map[l.id] = {
        total: listTasks.length,
        done: listTasks.filter((t) => t.completed).length,
      };
    }
    return map;
  }, [data.tasks, data.lists]);

  const visibleTasks = useMemo(() => {
    return data.tasks.filter((t) => {
      if (filterMode === "pending" && t.completed) return false;
      if (filterMode === "completed" && !t.completed) return false;
      if (activeFolder === "all") return true;
      return t.listId === activeFolder;
    });
  }, [data.tasks, activeFolder, filterMode]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const parsed = parseQuickTaskInput(newTaskText, data.lists, todayISO);
    const listId =
      activeFolder !== "all"
        ? activeFolder
        : parsed.listId !== "inbox"
          ? parsed.listId
          : "inbox";

    await onCreateTask({
      title: parsed.title,
      dueDate: parsed.dueDate,
      reminderTime: parsed.reminderTime,
      tags: parsed.tags,
      listId,
      priority: parsed.priority,
      recurrence: parsed.recurrence,
    });
    setNewTaskText("");
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderName.trim()) return;
    await onCreateList(folderName.trim(), folderColor);
    setFolderName("");
    setAddingFolder(false);
  };

  const priorityBadge = (p: Task["priority"]) => {
    if (p === "high") return "bg-rose-500/15 text-rose-400";
    if (p === "medium") return "bg-orange-500/15 text-orange-400";
    if (p === "low") return "bg-sky-500/15 text-sky-400";
    return "bg-white/5 text-zinc-400";
  };

  const getFolderName = (listId: string) => {
    if (listId === "inbox") return "Inbox";
    return data.lists.find((l) => l.id === listId)?.name ?? "General";
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden p-6 gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Tasks &amp; Work Folders</h1>
          <p className="text-[12.5px] text-zinc-400">
            Organize tasks across folders in a 2-column workspace matrix
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(["all", "pending", "completed"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setFilterMode(m)}
              className={`px-3 py-1.5 rounded-xl text-[12px] capitalize cursor-pointer ${
                filterMode === m
                  ? "bg-orange-500 text-white font-medium"
                  : "neu-btn text-zinc-300"
              }`}
            >
              {m}
            </button>
          ))}
          <button
            onClick={() => setAddingFolder((v) => !v)}
            className="neu-btn px-3 py-1.5 rounded-xl text-[12px] text-orange-400 flex items-center gap-1.5 cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            New Folder
          </button>
        </div>
      </div>

      {/* Create Folder Form */}
      {addingFolder && (
        <form
          onSubmit={handleCreateFolder}
          className="neu-card rounded-2xl p-4 flex flex-wrap items-center gap-3"
        >
          <input
            autoFocus
            type="text"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            placeholder="Folder name (e.g., College, Exams, Projects)..."
            className="flex-1 min-w-[200px] neu-inset rounded-xl px-3 py-2 text-[13px] outline-none"
          />
          <div className="flex items-center gap-1.5">
            {FOLDER_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFolderColor(c)}
                className={`w-5 h-5 rounded-full cursor-pointer ${
                  folderColor === c ? "ring-2 ring-white" : ""
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-orange-500 text-white text-[12.5px] font-medium cursor-pointer"
          >
            Create
          </button>
        </form>
      )}

      {/* A. Horizontally Scrollable Task Folders */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 shrink-0">
        {[
          { id: "all", name: "All Tasks", color: "#F97316", deletable: false },
          { id: "inbox", name: "Inbox", color: "#9CA3AF", deletable: false },
          ...data.lists.map((l) => ({ ...l, deletable: true })),
        ].map((folder) => {
          const stats = folderCounts[folder.id] ?? { total: 0, done: 0 };
          const active = activeFolder === folder.id;
          const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

          return (
            <div
              key={folder.id}
              onClick={() => setActiveFolder(folder.id)}
              className={`group min-w-[168px] rounded-2xl p-3.5 cursor-pointer transition-all shrink-0 ${
                active
                  ? "bg-gradient-to-br from-orange-500/25 to-amber-500/10 border border-orange-500/60"
                  : "neu-card hover:border-orange-500/30"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${folder.color}22`, color: folder.color }}
                >
                  <Folder className="w-4 h-4" />
                </div>
                {folder.deletable && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (active) setActiveFolder("all");
                      onDeleteList(folder.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="text-[13.5px] font-semibold truncate">{folder.name}</div>
              <div className="text-[11px] text-zinc-400 mt-0.5">
                {stats.done}/{stats.total} completed
              </div>
              <div className="h-1.5 rounded-full neu-inset mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, backgroundColor: folder.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Create Bar */}
      <form onSubmit={handleCreateTask} className="shrink-0">
        <div className="neu-inset rounded-2xl px-4 py-2.5 flex items-center gap-3">
          <Plus className="w-4 h-4 text-orange-400 shrink-0" />
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder='Add task to folder (e.g., "Electronics assignment tomorrow at 5 PM !high")...'
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-zinc-500"
          />
        </div>
      </form>

      {/* B. 2-Column x N-Row Task Matrix */}
      <div className="flex-1 overflow-y-auto pr-1">
        {visibleTasks.length === 0 ? (
          <div className="h-44 flex items-center justify-center text-zinc-500 text-[13px]">
            No tasks in this folder.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6">
            {visibleTasks.map((task) => {
              const isSelected = task.id === selectedTaskId;
              const doneSubs = task.subtasks.filter((s) => s.completed).length;

              return (
                <div
                  key={task.id}
                  onClick={() => onSelectTask(task.id)}
                  className={`group rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "bg-orange-500/12 border border-orange-500/60"
                      : "neu-card hover:border-orange-500/35"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleTask(task.id);
                        }}
                        className={`mt-0.5 w-4 h-4 rounded-full border shrink-0 flex items-center justify-center cursor-pointer ${
                          task.completed
                            ? "bg-orange-500 border-orange-500 text-white"
                            : "border-zinc-500 group-hover:border-orange-400"
                        }`}
                      >
                        {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </button>
                      <div className="min-w-0">
                        <div
                          className={`text-[14px] font-semibold truncate ${
                            task.completed ? "line-through text-zinc-500" : ""
                          }`}
                        >
                          {task.title}
                        </div>
                        {task.notes && (
                          <p className="text-[12px] text-zinc-400 line-clamp-2 mt-1">
                            {task.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSelected) onSelectTask(null);
                        onDeleteTask(task.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-rose-400 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06] text-[11px]">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-zinc-300">
                        {getFolderName(task.listId)}
                      </span>
                      {task.dueDate && (
                        <span className="inline-flex items-center gap-1 text-orange-400">
                          <Calendar className="w-3 h-3" />
                          {formatDateShort(task.dueDate)}
                        </span>
                      )}
                      {task.reminderTime && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTime12h(task.reminderTime)}
                        </span>
                      )}
                      {task.subtasks.length > 0 && (
                        <span>
                          {doneSubs}/{task.subtasks.length} steps
                        </span>
                      )}
                    </div>

                    {task.priority !== "none" && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md capitalize ${priorityBadge(
                          task.priority
                        )}`}
                      >
                        <Flag className="w-3 h-3" />
                        {task.priority}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
