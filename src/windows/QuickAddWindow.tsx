import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Clock, Flag, Hash, Repeat, Sparkles } from "lucide-react";
import { useChronosData } from "../hooks/useChronosData";
import { formatDateShort, formatTime12h, parseQuickTaskInput } from "../utils/nlp";

export function QuickAddWindow() {
  const { data, createTask, hideQuickAdd } = useChronosData();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const unlisten = window.chronos.onQuickAddOpened(() => {
      setInput("");
      setTimeout(() => inputRef.current?.focus(), 30);
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        hideQuickAdd();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlisten();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hideQuickAdd]);

  const parsed = useMemo(
    () => parseQuickTaskInput(input, data.lists),
    [input, data.lists]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    await createTask({
      title: parsed.title,
      dueDate: parsed.dueDate,
      reminderTime: parsed.reminderTime,
      tags: parsed.tags,
      listId: parsed.listId,
      priority: parsed.priority,
      recurrence: parsed.recurrence,
    });
    setInput("");
    await hideQuickAdd();
  };

  return (
    <div className="h-full w-full p-1">
      <form
        onSubmit={handleSubmit}
        className="h-full w-full rounded-[18px] bg-[#16161B]/90 border border-[#D4A359]/35 shadow-[0_24px_60px_rgba(0,0,0,0.75)] px-5 py-4 flex flex-col justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#D4A359]/15 border border-[#D4A359]/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#D4A359]" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Quick add: "Team sync tomorrow at 11:30 AM #Work !high"'
            className="w-full bg-transparent text-[15px] text-white placeholder:text-[#71717A] outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="px-3.5 py-1.5 rounded-lg bg-[#D4A359] text-[#141416] text-[12px] font-semibold hover:bg-[#e0b26b] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
          >
            Add
          </button>
        </div>

        {/* Live NLP parsed chips */}
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.07] text-[11px] text-[#A1A1AA]">
          <div className="flex items-center gap-2 flex-wrap">
            {parsed.dueDate && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#D4A359]/15 text-[#D4A359]">
                <Calendar className="w-3 h-3" />
                {formatDateShort(parsed.dueDate)}
              </span>
            )}
            {parsed.reminderTime && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.08] text-zinc-200">
                <Clock className="w-3 h-3 text-[#D4A359]" />
                {formatTime12h(parsed.reminderTime)}
              </span>
            )}
            {parsed.priority !== "none" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 capitalize">
                <Flag className="w-3 h-3" />
                {parsed.priority}
              </span>
            )}
            {parsed.recurrence !== "none" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 capitalize">
                <Repeat className="w-3 h-3" />
                {parsed.recurrence}
              </span>
            )}
            {parsed.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-white/[0.07] text-zinc-300"
              >
                <Hash className="w-3 h-3 text-[#D4A359]" />
                {tag}
              </span>
            ))}
            {!parsed.dueDate &&
              !parsed.reminderTime &&
              parsed.priority === "none" &&
              parsed.recurrence === "none" &&
              parsed.tags.length === 0 && (
                <span className="text-[#71717A]">
                  Supports dates (today, tomorrow), times (11:30 AM), #tags, !high, daily/weekly
                </span>
              )}
          </div>
          <span className="text-[#71717A] shrink-0 ml-2">Enter to save • Esc to close</span>
        </div>
      </form>
    </div>
  );
}
