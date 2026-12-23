import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useChronosData } from "../hooks/useChronosData";
import { getMondayCalendarGrid } from "../utils/nlp";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function CalendarWidget() {
  const { data, selectedDate, setSelectedDate } = useChronosData();
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const isLocked = data.settings.widgets_locked === "true";

  const monthName = new Date(viewYear, viewMonth, 1)
    .toLocaleDateString("en-US", { month: "long" })
    .toUpperCase();

  const cells = useMemo(
    () => getMondayCalendarGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const datesWithItems = useMemo(() => {
    const set = new Set<string>();
    for (const t of data.tasks) {
      if (!t.completed && t.dueDate) set.add(t.dueDate);
    }
    for (const e of data.events) {
      set.add(e.date);
    }
    return set;
  }, [data.tasks, data.events]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (isoDate: string | null) => {
    if (!isoDate) return;
    if (selectedDate === isoDate) {
      setSelectedDate(null);
    } else {
      setSelectedDate(isoDate);
    }
  };

  return (
    <div className="h-full w-full rounded-[18px] bg-[#161619]/78 border border-white/[0.09] px-4 py-3.5 flex flex-col text-[#EAEAEF] overflow-hidden">
      {/* Header */}
      <div
        style={{ WebkitAppRegion: isLocked ? "no-drag" : "drag" } as React.CSSProperties}
        className={`flex items-center justify-between ${isLocked ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
      >
        <div className="flex items-baseline gap-1.5">
          <span className="text-[13px] font-medium tracking-[0.06em] text-[#F4F4F6]">
            {monthName}
          </span>
          <span className="text-[13px] font-normal tracking-[0.04em] text-[#8E8E95]">
            {viewYear}
          </span>
        </div>
        <div
          style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}
          className="flex items-center gap-1"
        >
          <button
            onClick={prevMonth}
            title="Previous month"
            className="p-1 rounded-md text-[#8E8E95] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={nextMonth}
            title="Next month"
            className="p-1 rounded-md text-[#8E8E95] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Subtle Divider */}
      <div className="h-px bg-white/[0.07] my-2.5" />

      {/* Weekday Row (Monday-start) */}
      <div className="grid grid-cols-7 text-center text-[11px] font-medium text-[#7C7C84] mb-1">
        {WEEKDAYS.map((d, idx) => (
          <div key={idx} className="py-0.5">
            {d}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-y-0.5 flex-1 items-center">
        {cells.map((cell, idx) => {
          if (!cell.day || !cell.isoDate) {
            return <div key={idx} className="h-7" />;
          }

          const isSelected = selectedDate === cell.isoDate;
          const hasItems = datesWithItems.has(cell.isoDate);

          return (
            <button
              key={cell.isoDate}
              onClick={() => handleDayClick(cell.isoDate)}
              className={`relative h-7 w-7 mx-auto rounded-full flex items-center justify-center text-[12px] transition-all cursor-pointer ${
                cell.isToday
                  ? "bg-[#D4A359] text-[#141416] font-semibold shadow-[0_0_12px_rgba(212,163,89,0.45)]"
                  : isSelected
                    ? "ring-1 ring-[#D4A359] bg-[#D4A359]/15 text-[#F4F4F6] font-medium"
                    : "text-[#D4D4D8] hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <span>{cell.day}</span>
              {hasItems && (
                <span
                  className={`absolute bottom-0.5 w-1 h-1 rounded-full ${
                    cell.isToday ? "bg-[#141416]/75" : "bg-[#D4A359]/90"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
