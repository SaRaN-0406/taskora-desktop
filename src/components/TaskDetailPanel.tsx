import { useEffect, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Flag,
  Folder,
  Hash,
  Plus,
  Repeat,
  Trash2,
  X,
} from "lucide-react";
import { Priority, Recurrence, Subtask, Task, TaskList } from "../types";

interface TaskDetailPanelProps {
  task: Task;
  lists: TaskList[];
  onClose: () => void;
  onUpdate: (input: {
    id: string;
    title?: string;
    notes?: string;
    completed?: boolean;
    dueDate?: string | null;
    reminderTime?: string | null;
    priority?: Priority;
    tags?: string[];
    recurrence?: Recurrence;
    listId?: string;
    subtasks?: Subtask[];
  }) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

export function TaskDetailPanel({
  task,
  lists,
  onClose,
  onUpdate,
  onDelete,
}: TaskDetailPanelProps) {
  const [title, setTitle] = useState(task.title);
  const [notes, setNotes] = useState(task.notes);
  const [dueDate, setDueDate] = useState(task.dueDate ?? "");
  const [reminderTime, setReminderTime] = useState(task.reminderTime ?? "");
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [recurrence, setRecurrence] = useState<Recurrence>(task.recurrence);
  const [listId, setListId] = useState(task.listId);
  const [tags, setTags] = useState<string[]>(task.tags);
  const [tagInput, setTagInput] = useState("");
  const [subtasks, setSubtasks] = useState<Subtask[]>(task.subtasks);
  const [subtaskInput, setSubtaskInput] = useState("");

  useEffect(() => {
    setTitle(task.title);
    setNotes(task.notes);
    setDueDate(task.dueDate ?? "");
    setReminderTime(task.reminderTime ?? "");
    setPriority(task.priority);
    setRecurrence(task.recurrence);
    setListId(task.listId);
    setTags(task.tags);
    setSubtasks(task.subtasks);
  }, [task]);

  const persist = (patch: Partial<{
    title: string;
    notes: string;
    dueDate: string | null;
    reminderTime: string | null;
    priority: Priority;
    tags: string[];
    recurrence: Recurrence;
    listId: string;
    subtasks: Subtask[];
  }>) => {
    onUpdate({
      id: task.id,
      ...patch,
    });
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tagInput.trim().replace(/^#/, "");
    if (!cleaned || tags.includes(cleaned)) {
      setTagInput("");
      return;
    }
    const next = [...tags, cleaned];
    setTags(next);
    setTagInput("");
    persist({ tags: next });
  };

  const handleRemoveTag = (tag: string) => {
    const next = tags.filter((t) => t !== tag);
    setTags(next);
    persist({ tags: next });
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = subtaskInput.trim();
    if (!cleaned) return;
    const next: Subtask[] = [
      ...subtasks,
      { id: `sub-${Date.now()}`, title: cleaned, completed: false },
    ];
    setSubtasks(next);
    setSubtaskInput("");
    persist({ subtasks: next });
  };

  const handleToggleSubtask = (subId: string) => {
    const next = subtasks.map((s) =>
      s.id === subId ? { ...s, completed: !s.completed } : s
    );
    setSubtasks(next);
    persist({ subtasks: next });
  };

  const handleDeleteSubtask = (subId: string) => {
    const next = subtasks.filter((s) => s.id !== subId);
    setSubtasks(next);
    persist({ subtasks: next });
  };

  return (
    <aside className="w-[340px] shrink-0 border-l border-white/[0.07] bg-[#141418] flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between">
        <span className="text-[12px] font-medium uppercase tracking-wider text-zinc-400">
          Task Details
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={async () => {
              await onDelete(task.id);
              onClose();
            }}
            title="Delete task"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Close details"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Title & Notes */}
        <div className="space-y-2.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => {
              if (title.trim() && title !== task.title) {
                persist({ title: title.trim() });
              }
            }}
            className="w-full bg-transparent text-[16px] font-semibold text-white outline-none border-b border-transparent focus:border-[#D4A359]/50 pb-1"
            placeholder="Task title"
          />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={() => {
              if (notes !== task.notes) {
                persist({ notes });
              }
            }}
            rows={3}
            placeholder="Add notes, links, or context..."
            className="w-full rounded-xl bg-white/[0.04] border border-white/[0.06] focus:border-[#D4A359]/45 px-3 py-2 text-[12.5px] text-zinc-200 placeholder:text-zinc-500 outline-none resize-none"
          />
        </div>

        {/* Metadata Grid */}
        <div className="space-y-3 bg-white/[0.025] border border-white/[0.06] rounded-xl p-3.5 text-[12.5px]">
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-zinc-400">
              <Calendar className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Due Date</span>
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => {
                const v = e.target.value;
                setDueDate(v);
                persist({ dueDate: v || null });
              }}
              className="bg-[#1B1B20] border border-white/10 rounded-lg px-2.5 py-1 text-zinc-200 outline-none focus:border-[#D4A359]/60"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Reminder</span>
            </label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => {
                const v = e.target.value;
                setReminderTime(v);
                persist({ reminderTime: v || null });
              }}
              className="bg-[#1B1B20] border border-white/10 rounded-lg px-2.5 py-1 text-zinc-200 outline-none focus:border-[#D4A359]/60"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-zinc-400">
              <Flag className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Priority</span>
            </label>
            <select
              value={priority}
              onChange={(e) => {
                const p = e.target.value as Priority;
                setPriority(p);
                persist({ priority: p });
              }}
              className="bg-[#1B1B20] border border-white/10 rounded-lg px-2.5 py-1 text-zinc-200 outline-none focus:border-[#D4A359]/60"
            >
              <option value="none">None</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-zinc-400">
              <Repeat className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Repeat</span>
            </label>
            <select
              value={recurrence}
              onChange={(e) => {
                const r = e.target.value as Recurrence;
                setRecurrence(r);
                persist({ recurrence: r });
              }}
              className="bg-[#1B1B20] border border-white/10 rounded-lg px-2.5 py-1 text-zinc-200 outline-none focus:border-[#D4A359]/60"
            >
              <option value="none">Does not repeat</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-zinc-400">
              <Folder className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>List</span>
            </label>
            <select
              value={listId}
              onChange={(e) => {
                const l = e.target.value;
                setListId(l);
                persist({ listId: l });
              }}
              className="bg-[#1B1B20] border border-white/10 rounded-lg px-2.5 py-1 text-zinc-200 outline-none focus:border-[#D4A359]/60"
            >
              <option value="inbox">Inbox</option>
              {lists.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <div className="text-[11.5px] font-medium uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-[#D4A359]" />
            Tags
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.07] text-[11.5px] text-zinc-200"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="text-zinc-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <form onSubmit={handleAddTag} className="flex gap-1.5">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add tag..."
              className="flex-1 bg-white/[0.04] border border-white/[0.06] rounded-lg px-2.5 py-1.5 text-[12px] text-zinc-200 placeholder:text-zinc-500 outline-none focus:border-[#D4A359]/50"
            />
            <button
              type="submit"
              className="px-2.5 py-1.5 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-zinc-200 text-[12px] cursor-pointer"
            >
              Add
            </button>
          </form>
        </div>

        {/* Subtasks */}
        <div className="space-y-2.5">
          <div className="text-[11.5px] font-medium uppercase tracking-wider text-zinc-400">
            Subtasks ({subtasks.filter((s) => s.completed).length}/{subtasks.length})
          </div>
          <div className="space-y-1.5">
            {subtasks.map((sub) => (
              <div
                key={sub.id}
                className="group flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5"
              >
                <button
                  type="button"
                  onClick={() => handleToggleSubtask(sub.id)}
                  className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                      sub.completed
                        ? "bg-[#D4A359] border-[#D4A359] text-[#141416]"
                        : "border-zinc-500"
                    }`}
                  >
                    {sub.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-[12.5px] truncate ${
                      sub.completed ? "line-through text-zinc-500" : "text-zinc-200"
                    }`}
                  >
                    {sub.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSubtask(sub.id)}
                  className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddSubtask} className="flex gap-1.5">
            <input
              type="text"
              value={subtaskInput}
              onChange={(e) => setSubtaskInput(e.target.value)}
              placeholder="Add subtask..."
              className="flex-1 bg-white/[0.04] border border-white/[0.06] rounded-lg px-2.5 py-1.5 text-[12px] text-zinc-200 placeholder:text-zinc-500 outline-none focus:border-[#D4A359]/50"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-[#D4A359]/20 hover:bg-[#D4A359]/30 text-[#D4A359] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
