import React from 'react';
import { BreathingPattern } from '../types';
import { BreathingState } from '../poseEngine/breathingEngine';
import { Play, Pause, RotateCcw, Square, Wind } from 'lucide-react';

interface BreathingPacerProps {
  name: string;
  pattern: BreathingPattern;
  state: BreathingState;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onEndSession: () => void;
}

export const BreathingPacer: React.FC<BreathingPacerProps> = ({
  name,
  pattern,
  state,
  isRunning,
  onToggle,
  onReset,
  onEndSession
}) => {
  const remainingSec = Math.max(
    1,
    Math.ceil(state.phaseDurationSec - state.phaseElapsedSec)
  );

  // Smooth scale mapping: inhale grows 0.65 -> 1.0, holdIn stays 1.0, exhale shrinks 1.0 -> 0.65, holdOut stays 0.65
  let circleScale = 0.72;
  if (state.phaseKey === 'inhale') {
    circleScale = 0.65 + 0.35 * state.progress01;
  } else if (state.phaseKey === 'holdIn') {
    circleScale = 1.0;
  } else if (state.phaseKey === 'exhale') {
    circleScale = 1.0 - 0.35 * state.progress01;
  } else if (state.phaseKey === 'holdOut') {
    circleScale = 0.65;
  }

  const phaseColor =
    state.phaseKey === 'inhale'
      ? 'from-sky-400/80 to-emerald-500/80'
      : state.phaseKey === 'holdIn'
      ? 'from-emerald-400/80 to-teal-500/80'
      : state.phaseKey === 'exhale'
      ? 'from-indigo-400/80 to-sky-500/80'
      : 'from-slate-400/80 to-teal-600/80';

  const cadenceStr = [
    pattern.inhaleSec,
    pattern.holdInSec,
    pattern.exhaleSec,
    pattern.holdOutSec
  ]
    .filter(v => v > 0)
    .join('s – ') + 's';

  return (
    <div className="bg-wellness-card border border-wellness-sand rounded-2xl p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-sky-600" />
          <div>
            <h3 className="font-serif font-bold text-lg text-wellness-dark leading-tight">{name}</h3>
            <p className="text-[11px] font-semibold text-wellness-sage uppercase tracking-wider">
              Cadence: {cadenceStr} &bull; Cycle {Math.min(state.cycle, state.totalCycles)} / {state.totalCycles}
            </p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold">
          Guided Breathing
        </span>
      </div>

      {/* Animated Breathing Orb */}
      <div className="flex flex-col items-center justify-center py-6">
        <div className="relative w-52 h-52 flex items-center justify-center">
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-br ${phaseColor} opacity-20 transition-transform duration-150 ease-linear`}
            style={{ transform: `scale(${circleScale * 1.15})` }}
          />
          <div
            className={`w-44 h-44 rounded-full bg-gradient-to-br ${phaseColor} shadow-xl flex flex-col items-center justify-center text-white transition-transform duration-150 ease-linear`}
            style={{ transform: `scale(${circleScale})` }}
          >
            <span className="text-xs uppercase font-bold tracking-widest opacity-90">
              {state.isComplete ? 'Done' : state.phaseLabel}
            </span>
            <span className="font-mono text-4xl font-black mt-1">
              {state.isComplete ? '✓' : `${remainingSec}s`}
            </span>
          </div>
        </div>
      </div>

      {/* Cycle Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-semibold text-wellness-dark/70">
          <span>Session Progress</span>
          <span>
            {Math.min(state.cycle, state.totalCycles)} of {state.totalCycles} cycles
          </span>
        </div>
        <div className="w-full h-2.5 bg-wellness-sand rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-500 transition-all duration-300"
            style={{
              width: `${Math.min(
                100,
                Math.round(
                  (((state.cycle - 1) + (state.isComplete ? 1 : 0)) / Math.max(1, state.totalCycles)) * 100
                )
              )}%`
            }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          onClick={onToggle}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all ${
            isRunning
              ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
              : 'bg-wellness-dark text-white hover:bg-wellness-deepGreen'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>{state.totalElapsedSec > 0 ? 'Resume' : 'Start Breathing'}</span>
            </>
          )}
        </button>

        <button
          onClick={onReset}
          className="px-3.5 py-2 rounded-xl bg-wellness-sand text-wellness-dark text-xs font-bold hover:bg-wellness-sand/80 transition-all flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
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
