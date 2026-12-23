import React from 'react';
import { RepRule } from '../types';
import { RepCounterState } from '../poseEngine/repCounter';
import { Dumbbell, RotateCcw, Square, FastForward, Mic } from 'lucide-react';

interface WorkoutHUDProps {
  name: string;
  rule: RepRule;
  state: RepCounterState;
  onSkipRest: () => void;
  onReset: () => void;
  onEndSession: () => void;
  isListening: boolean;
  onToggleVoice: () => void;
}

export const WorkoutHUD: React.FC<WorkoutHUDProps> = ({
  name,
  rule,
  state,
  onSkipRest,
  onReset,
  onEndSession,
  isListening,
  onToggleVoice
}) => {
  const repPct = Math.min(100, Math.round((state.repsCompleted / Math.max(1, rule.targetReps)) * 100));

  return (
    <div className="bg-wellness-card border border-wellness-sand rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
      {/* Coaching Cue Banner */}
      <div
        className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
          state.isResting
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : state.isComplete
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : state.phase === 'target'
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : 'bg-indigo-50 border-indigo-200 text-indigo-900'
        }`}
      >
        <Dumbbell className="w-6 h-6 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
            {state.isResting ? 'Rest Interval' : `${name} — Rep Coach`}
          </p>
          <h2 className="text-base sm:text-lg font-bold leading-snug truncate">
            {state.feedbackCue}
          </h2>
        </div>
        {state.currentAngle !== null && !state.isResting && (
          <span className="font-mono text-xs font-black bg-white/80 px-2.5 py-1 rounded-lg border border-black/10 shrink-0">
            {state.currentAngle}°
          </span>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-wellness-bg rounded-xl p-3 border border-wellness-sand">
          <span className="text-[10px] font-bold uppercase text-wellness-sage block">Reps (Set)</span>
          <div className="font-mono text-3xl font-extrabold text-wellness-dark mt-0.5">
            {state.repsCompleted}
            <span className="text-sm font-normal text-wellness-dark/50">/{rule.targetReps}</span>
          </div>
        </div>

        <div className="bg-wellness-bg rounded-xl p-3 border border-wellness-sand">
          <span className="text-[10px] font-bold uppercase text-wellness-sage block">Set</span>
          <div className="font-mono text-3xl font-extrabold text-wellness-dark mt-0.5">
            {Math.min(state.currentSet, rule.sets)}
            <span className="text-sm font-normal text-wellness-dark/50">/{rule.sets}</span>
          </div>
        </div>

        <div className="bg-wellness-bg rounded-xl p-3 border border-wellness-sand">
          <span className="text-[10px] font-bold uppercase text-wellness-sage block">
            {state.isResting ? 'Rest Left' : 'Total Reps'}
          </span>
          <div className="font-mono text-3xl font-extrabold text-wellness-dark mt-0.5">
            {state.isResting ? `${state.restRemaining}s` : state.totalRepsAcrossSets}
          </div>
        </div>
      </div>

      {/* Set Progress Bar */}
      <div className="w-full bg-wellness-sand h-3 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-200 ${
            state.isResting ? 'bg-amber-500' : 'bg-indigo-600'
          }`}
          style={{ width: `${repPct}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {state.isResting && (
          <button
            onClick={onSkipRest}
            className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 hover:bg-amber-200 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Skip Rest</span>
          </button>
        )}

        <button
          onClick={onReset}
          className="px-3.5 py-2 rounded-xl bg-wellness-sand text-wellness-dark text-xs font-bold hover:bg-wellness-sand/80 transition-all flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Workout</span>
        </button>

        <button
          onClick={onToggleVoice}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
            isListening
              ? 'bg-rose-50 text-rose-800 border-rose-300 animate-pulse'
              : 'bg-wellness-bg text-wellness-dark/70 border-wellness-sand hover:bg-wellness-sand/40'
          }`}
        >
          <Mic className="w-3.5 h-3.5" />
          <span>{isListening ? 'Voice Active' : 'Mic Off'}</span>
        </button>

        <button
          onClick={onEndSession}
          className="ml-auto px-4 py-2 rounded-xl bg-wellness-terracotta text-white text-xs font-bold hover:bg-wellness-terracotta/90 transition-all flex items-center gap-1.5 shadow-xs"
        >
          <Square className="w-3.5 h-3.5" />
          <span>End &amp; Save</span>
        </button>
      </div>
    </div>
  );
};
