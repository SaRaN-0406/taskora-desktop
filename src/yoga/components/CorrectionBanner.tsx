import React from 'react';
import { AlertCircle, CheckCircle2, Play, Pause, RotateCcw, Square, Mic, Film } from 'lucide-react';

interface CorrectionBannerProps {
  correctionText: string | null;
  isMatched: boolean;
  isFullyVisible: boolean;
  timerRemaining: number;
  plannedDuration: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onEndSession: () => void;
  isListening: boolean;
  onToggleVoice: () => void;
  onOpenReplay?: () => void;
}

export const CorrectionBanner: React.FC<CorrectionBannerProps> = ({
  correctionText,
  isMatched,
  isFullyVisible,
  timerRemaining,
  plannedDuration,
  isTimerRunning,
  onToggleTimer,
  onResetTimer,
  onEndSession,
  isListening,
  onToggleVoice,
  onOpenReplay,
}) => {
  const progressPercent = Math.max(0, Math.min(100, Math.round(((plannedDuration - timerRemaining) / plannedDuration) * 100)));

  return (
    <div className="bg-wellness-card border border-wellness-sand rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
      {/* Top Banner: High-Contrast Real-Time Correction */}
      <div
        className={`p-4 rounded-xl border flex items-center gap-3 transition-colors ${
          !isFullyVisible
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : isMatched
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : 'bg-rose-50 border-rose-300 text-rose-900'
        }`}
      >
        <div className="shrink-0">
          {!isFullyVisible ? (
            <AlertCircle className="w-7 h-7 text-amber-600" />
          ) : isMatched ? (
            <CheckCircle2 className="w-7 h-7 text-wellness-correctGreen" />
          ) : (
            <AlertCircle className="w-7 h-7 text-wellness-wrongRed animate-pulse" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider opacity-75">
            Asana Voice Guidance:
          </p>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-snug truncate">
            {correctionText || 'Align into asana position'}
          </h2>
        </div>
      </div>

      {/* Progress Bar & Timer Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        {/* Large Timer Countdown */}
        <div className="sm:col-span-1 bg-wellness-bg rounded-xl p-4 border border-wellness-sand text-center">
          <span className="text-xs font-bold uppercase text-wellness-sage block mb-1">
            Asana Hold Timer
          </span>
          <div className="font-mono text-4xl sm:text-5xl font-extrabold text-wellness-dark">
            {timerRemaining}
            <span className="text-sm font-sans font-normal text-wellness-dark/60 ml-1">s</span>
          </div>
          <span className="text-[11px] text-wellness-dark/60 block mt-1">
            {isMatched && isTimerRunning
              ? '🟢 Counting down (Holding form)'
              : '⏸️ Paused (Align to resume)'}
          </span>
        </div>

        {/* Progress Bar & Hold Completion */}
        <div className="sm:col-span-2 space-y-3">
          <div className="flex justify-between items-center text-xs font-semibold text-wellness-dark">
            <span>Progress ({progressPercent}%)</span>
            <span>{plannedDuration - timerRemaining}s of {plannedDuration}s held</span>
          </div>

          <div className="w-full bg-wellness-sand h-3.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isMatched ? 'bg-wellness-correctGreen' : 'bg-wellness-sage'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={onToggleTimer}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all ${
                isTimerRunning
                  ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  : 'bg-wellness-dark text-white hover:bg-wellness-deepGreen'
              }`}
            >
              {isTimerRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Start Hold</span>
                </>
              )}
            </button>

            <button
              onClick={onResetTimer}
              className="px-3.5 py-2 rounded-xl bg-wellness-sand text-wellness-dark text-xs font-bold hover:bg-wellness-sand/80 transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              onClick={onToggleVoice}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                isListening
                  ? 'bg-rose-50 text-rose-800 border-rose-300 animate-pulse'
                  : 'bg-wellness-bg text-wellness-dark/70 border-wellness-sand hover:bg-wellness-sand/40'
              }`}
              title="Voice assistant listener"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{isListening ? 'Voice Active' : 'Mic Off'}</span>
            </button>

            {onOpenReplay && (
              <button
                onClick={onOpenReplay}
                className="px-3.5 py-2 rounded-xl bg-wellness-sageLight hover:bg-wellness-sand text-wellness-dark text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
                title="Instant Form Replay"
              >
                <Film className="w-3.5 h-3.5 text-wellness-deepGreen" />
                <span>Instant Replay</span>
              </button>
            )}

            <button
              onClick={onEndSession}
              className="ml-auto px-4 py-2 rounded-xl bg-wellness-terracotta text-white text-xs font-bold hover:bg-wellness-terracotta/90 transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Square className="w-3.5 h-3.5" />
              <span>End &amp; Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
