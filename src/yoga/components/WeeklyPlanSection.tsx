import React, { useState } from 'react';
import { ActivePlaylist, DayOfWeek, DaySchedule, PlanItem, YogaPose } from '../types';
import {
  Calendar,
  Play,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Dumbbell,
  Wind,
  Flower2,
  RotateCcw,
  Search,
  ListMusic
} from 'lucide-react';

interface WeeklyPlanSectionProps {
  plan: DaySchedule[];
  allPoses: YogaPose[];
  selectedDay: DayOfWeek;
  onSelectDay: (day: DayOfWeek) => void;
  onUpdatePlan: (nextPlan: DaySchedule[]) => void;
  onResetDefaultPlan: () => void;
  onStartPlaylist: (playlist: ActivePlaylist) => void;
}

export function getTodayDayOfWeek(): DayOfWeek {
  const map: DayOfWeek[] = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return map[new Date().getDay()];
}

export const WeeklyPlanSection: React.FC<WeeklyPlanSectionProps> = ({
  plan,
  allPoses,
  selectedDay,
  onSelectDay,
  onUpdatePlan,
  onResetDefaultPlan,
  onStartPlaylist
}) => {
  const [quickAddSearch, setQuickAddSearch] = useState('');
  const [quickAddCategory, setQuickAddCategory] = useState<'all' | 'yoga' | 'workout' | 'breathing'>('all');

  const today = getTodayDayOfWeek();
  const currentDaySchedule = plan.find(d => d.day === selectedDay) || plan[0];

  const updateDay = (day: DayOfWeek, updater: (d: DaySchedule) => DaySchedule) => {
    const next = plan.map(d => (d.day === day ? updater(d) : d));
    onUpdatePlan(next);
  };

  const handleFocusChange = (focus: string) => {
    updateDay(selectedDay, d => ({ ...d, focus }));
  };

  const handleMoveItem = (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= currentDaySchedule.items.length) return;
    updateDay(selectedDay, d => {
      const nextItems = [...d.items];
      const tmp = nextItems[index];
      nextItems[index] = nextItems[targetIdx];
      nextItems[targetIdx] = tmp;
      return { ...d, items: nextItems };
    });
  };

  const handleRemoveItem = (uid: string) => {
    updateDay(selectedDay, d => ({
      ...d,
      items: d.items.filter(item => item.uid !== uid)
    }));
  };

  const handleUpdateItemField = (uid: string, patch: Partial<PlanItem>) => {
    updateDay(selectedDay, d => ({
      ...d,
      items: d.items.map(item => (item.uid === uid ? { ...item, ...patch } : item))
    }));
  };

  const handleAddPoseToCurrentDay = (pose: YogaPose) => {
    const newItem: PlanItem = {
      uid: `${selectedDay}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      poseId: pose.id,
      ...(pose.trackingMode === 'reps' && pose.repRule
        ? { customReps: pose.repRule.targetReps, customSets: pose.repRule.sets }
        : pose.trackingMode === 'hold' || !pose.trackingMode
        ? { customDurationSeconds: pose.defaultHoldTimeSeconds }
        : {})
    };
    updateDay(selectedDay, d => ({ ...d, items: [...d.items, newItem] }));
  };

  const handlePlayDay = () => {
    if (!currentDaySchedule) return;
    const resolvedItems = currentDaySchedule.items
      .map(item => {
        const pose = allPoses.find(p => p.id === item.poseId);
        if (!pose) return null;
        return {
          pose,
          customDurationSeconds: item.customDurationSeconds,
          customReps: item.customReps,
          customSets: item.customSets
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (resolvedItems.length === 0) return;

    onStartPlaylist({
      day: currentDaySchedule.day,
      dayLabel: currentDaySchedule.label,
      focus: currentDaySchedule.focus,
      items: resolvedItems
    });
  };

  const addablePoses = allPoses.filter(p => {
    const cat = p.category || 'yoga';
    if (quickAddCategory !== 'all' && cat !== quickAddCategory) return false;
    if (!quickAddSearch.trim()) return true;
    const q = quickAddSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sanskritName.toLowerCase().includes(q) ||
      p.targetAreas.some(a => a.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* 7-Day Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {plan.map(dayObj => {
          const isSelected = dayObj.day === selectedDay;
          const isToday = dayObj.day === today;
          return (
            <button
              key={dayObj.day}
              type="button"
              onClick={() => onSelectDay(dayObj.day)}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1 ${
                isSelected
                  ? 'bg-wellness-dark text-white border-wellness-dark shadow-md'
                  : 'bg-wellness-card text-wellness-dark border-wellness-sand hover:bg-wellness-sageLight/50'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  {dayObj.label.slice(0, 3)}
                </span>
                {isToday && (
                  <span
                    className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-wellness-terracotta text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    Today
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] font-semibold truncate ${
                  isSelected ? 'text-white/90' : 'text-wellness-dark/80'
                }`}
              >
                {dayObj.focus || 'Rest / Custom'}
              </p>
              <span
                className={`text-[10px] font-mono ${
                  isSelected ? 'text-emerald-300' : 'text-wellness-sage'
                }`}
              >
                {dayObj.items.length} {dayObj.items.length === 1 ? 'activity' : 'activities'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Playlist Builder */}
      {currentDaySchedule && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: Day Playlist Queue */}
          <div className="lg:col-span-7 bg-wellness-card border border-wellness-sand rounded-3xl p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-wellness-sand">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-wellness-sage">
                  <Calendar className="w-4 h-4" />
                  <span>{currentDaySchedule.label} Routine Playlist</span>
                </div>
                <input
                  type="text"
                  value={currentDaySchedule.focus}
                  onChange={e => handleFocusChange(e.target.value)}
                  placeholder="Day focus (e.g. Arms & Shoulders, Chest, Legs)"
                  className="w-full font-serif text-xl sm:text-2xl font-extrabold text-wellness-dark bg-transparent border-b border-transparent hover:border-wellness-sand focus:border-wellness-sage focus:outline-none py-0.5"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onResetDefaultPlan}
                  title="Reset weekly schedule to default split"
                  className="px-3 py-2.5 rounded-xl bg-wellness-bg border border-wellness-sand text-wellness-dark/70 hover:text-wellness-dark text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Default Split</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayDay}
                  disabled={currentDaySchedule.items.length === 0}
                  className="px-4 py-2.5 rounded-xl bg-wellness-terracotta text-white font-bold text-xs hover:opacity-90 disabled:opacity-40 shadow-sm transition-all flex items-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start {currentDaySchedule.label} Playlist</span>
                </button>
              </div>
            </div>

            {currentDaySchedule.items.length === 0 ? (
              <div className="text-center py-12 bg-wellness-bg/60 rounded-2xl border border-dashed border-wellness-sand space-y-2">
                <ListMusic className="w-8 h-8 text-wellness-sage mx-auto" />
                <p className="text-sm font-semibold text-wellness-dark">
                  No activities scheduled for {currentDaySchedule.label} yet.
                </p>
                <p className="text-xs text-wellness-dark/60">
                  Add workouts, yoga poses, or breathing exercises from the panel on the right.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {currentDaySchedule.items.map((item, idx) => {
                  const pose = allPoses.find(p => p.id === item.poseId);
                  if (!pose) return null;
                  const cat = pose.category || 'yoga';
                  const mode = pose.trackingMode || 'hold';

                  return (
                    <div
                      key={item.uid}
                      className="p-3.5 rounded-2xl bg-wellness-bg border border-wellness-sand flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-xl bg-wellness-dark text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>

                        <div className="w-8 h-8 rounded-xl bg-white border border-wellness-sand flex items-center justify-center shrink-0">
                          {cat === 'workout' ? (
                            <Dumbbell className="w-4 h-4 text-indigo-600" />
                          ) : cat === 'breathing' ? (
                            <Wind className="w-4 h-4 text-sky-600" />
                          ) : (
                            <Flower2 className="w-4 h-4 text-emerald-600" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="font-serif font-bold text-sm text-wellness-dark truncate">
                            {pose.name}
                          </h4>
                          <span className="text-[11px] text-wellness-sage font-medium capitalize">
                            {cat} &bull; {mode === 'reps' ? 'Auto-advance after reps' : mode === 'breathing' ? 'Auto-advance after cycles' : 'Auto-advance after hold'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        {mode === 'reps' && pose.repRule ? (
                          <div className="flex items-center gap-1.5 text-xs bg-white px-2.5 py-1 rounded-xl border border-wellness-sand">
                            <input
                              type="number"
                              min={1}
                              max={100}
                              value={item.customReps ?? pose.repRule.targetReps}
                              onChange={e =>
                                handleUpdateItemField(item.uid, {
                                  customReps: Math.max(1, Math.min(100, parseInt(e.target.value, 10) || 10))
                                })
                              }
                              className="w-11 text-center font-mono font-bold text-wellness-dark focus:outline-none"
                            />
                            <span className="text-[10px] text-wellness-dark/60 font-semibold">reps &times;</span>
                            <input
                              type="number"
                              min={1}
                              max={10}
                              value={item.customSets ?? pose.repRule.sets}
                              onChange={e =>
                                handleUpdateItemField(item.uid, {
                                  customSets: Math.max(1, Math.min(10, parseInt(e.target.value, 10) || 1))
                                })
                              }
                              className="w-9 text-center font-mono font-bold text-wellness-dark focus:outline-none"
                            />
                            <span className="text-[10px] text-wellness-dark/60 font-semibold">sets</span>
                          </div>
                        ) : mode === 'hold' ? (
                          <div className="flex items-center gap-1 text-xs bg-white px-2.5 py-1 rounded-xl border border-wellness-sand">
                            <input
                              type="number"
                              min={5}
                              max={300}
                              step={5}
                              value={item.customDurationSeconds ?? pose.defaultHoldTimeSeconds}
                              onChange={e =>
                                handleUpdateItemField(item.uid, {
                                  customDurationSeconds: Math.max(5, Math.min(300, parseInt(e.target.value, 10) || 30))
                                })
                              }
                              className="w-12 text-center font-mono font-bold text-wellness-dark focus:outline-none"
                            />
                            <span className="text-[10px] text-wellness-dark/60 font-semibold">sec</span>
                          </div>
                        ) : (
                          <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-200">
                            {pose.breathingPattern?.cycles || 6} cycles
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => handleMoveItem(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg bg-white border border-wellness-sand text-wellness-dark/70 hover:text-wellness-dark disabled:opacity-30"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveItem(idx, 1)}
                          disabled={idx === currentDaySchedule.items.length - 1}
                          className="p-1.5 rounded-lg bg-white border border-wellness-sand text-wellness-dark/70 hover:text-wellness-dark disabled:opacity-30"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.uid)}
                          className="p-1.5 rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50"
                          title="Remove from day"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5 Cols: Quick Add to Day */}
          <div className="lg:col-span-5 bg-wellness-card border border-wellness-sand rounded-3xl p-5 shadow-xs space-y-4">
            <div>
              <h3 className="font-serif font-bold text-base text-wellness-dark">
                Add to {currentDaySchedule.label}
              </h3>
              <p className="text-xs text-wellness-dark/60">
                Mix workouts, yoga poses, and breathing into your daily playlist.
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-wellness-dark/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search push-ups, squats, yoga, breathing..."
                value={quickAddSearch}
                onChange={e => setQuickAddSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-wellness-bg border border-wellness-sand focus:outline-none focus:ring-2 focus:ring-wellness-sage"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'workout', 'yoga', 'breathing'] as const).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setQuickAddCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold capitalize transition-all ${
                    quickAddCategory === cat
                      ? 'bg-wellness-dark text-white'
                      : 'bg-wellness-bg text-wellness-dark/70 hover:bg-wellness-sand/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
              {addablePoses.map(pose => {
                const cat = pose.category || 'yoga';
                return (
                  <div
                    key={pose.id}
                    className="p-2.5 rounded-xl bg-wellness-bg/70 border border-wellness-sand flex items-center justify-between gap-2 hover:bg-wellness-sageLight/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-xs text-wellness-dark truncate">{pose.name}</p>
                      <span className="text-[10px] text-wellness-sage capitalize">
                        {cat} &bull; {pose.targetAreas.slice(0, 2).join(', ')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddPoseToCurrentDay(pose)}
                      className="px-2.5 py-1.5 rounded-lg bg-wellness-dark text-white text-[11px] font-bold hover:bg-wellness-deepGreen flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
