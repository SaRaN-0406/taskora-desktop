import { BreathingPattern } from '../types';

export type BreathingPhaseKey = 'inhale' | 'holdIn' | 'exhale' | 'holdOut';

export interface BreathingStep {
  key: BreathingPhaseKey;
  label: string;
  durationSec: number;
  voiceCue: string;
}

export interface BreathingState {
  phaseIndex: number;
  phaseKey: BreathingPhaseKey;
  phaseLabel: string;
  phaseDurationSec: number;
  phaseElapsedSec: number;
  cycle: number;
  totalCycles: number;
  progress01: number; // 0 -> 1 inside current phase
  isComplete: boolean;
  totalElapsedSec: number;
}

export function getBreathingSteps(pattern: BreathingPattern): BreathingStep[] {
  const steps: BreathingStep[] = [];
  if (pattern.inhaleSec > 0) {
    steps.push({ key: 'inhale', label: 'Inhale', durationSec: pattern.inhaleSec, voiceCue: 'Inhale' });
  }
  if (pattern.holdInSec > 0) {
    steps.push({ key: 'holdIn', label: 'Hold', durationSec: pattern.holdInSec, voiceCue: 'Hold' });
  }
  if (pattern.exhaleSec > 0) {
    steps.push({ key: 'exhale', label: 'Exhale', durationSec: pattern.exhaleSec, voiceCue: 'Exhale' });
  }
  if (pattern.holdOutSec > 0) {
    steps.push({ key: 'holdOut', label: 'Hold', durationSec: pattern.holdOutSec, voiceCue: 'Hold' });
  }
  return steps.length > 0
    ? steps
    : [{ key: 'inhale', label: 'Inhale', durationSec: 4, voiceCue: 'Inhale' }];
}

export function createInitialBreathingState(pattern: BreathingPattern): BreathingState {
  const steps = getBreathingSteps(pattern);
  const first = steps[0];
  return {
    phaseIndex: 0,
    phaseKey: first.key,
    phaseLabel: first.label,
    phaseDurationSec: first.durationSec,
    phaseElapsedSec: 0,
    cycle: 1,
    totalCycles: pattern.cycles,
    progress01: 0,
    isComplete: false,
    totalElapsedSec: 0
  };
}

export function advanceBreathingState(
  prev: BreathingState,
  pattern: BreathingPattern,
  dtSec: number
): { state: BreathingState; phaseChanged: boolean; voiceCue?: string; completedJustNow: boolean } {
  if (prev.isComplete) {
    return { state: prev, phaseChanged: false, completedJustNow: false };
  }

  const steps = getBreathingSteps(pattern);
  let phaseIndex = prev.phaseIndex;
  let cycle = prev.cycle;
  let phaseElapsed = prev.phaseElapsedSec + dtSec;
  let totalElapsed = prev.totalElapsedSec + dtSec;
  let phaseChanged = false;
  let voiceCue: string | undefined;

  while (phaseElapsed >= steps[phaseIndex].durationSec) {
    phaseElapsed -= steps[phaseIndex].durationSec;
    phaseIndex += 1;
    phaseChanged = true;

    if (phaseIndex >= steps.length) {
      phaseIndex = 0;
      cycle += 1;
      if (cycle > pattern.cycles) {
        const lastStep = steps[steps.length - 1];
        return {
          state: {
            phaseIndex: steps.length - 1,
            phaseKey: lastStep.key,
            phaseLabel: 'Complete',
            phaseDurationSec: lastStep.durationSec,
            phaseElapsedSec: lastStep.durationSec,
            cycle: pattern.cycles,
            totalCycles: pattern.cycles,
            progress01: 1,
            isComplete: true,
            totalElapsedSec: totalElapsed
          },
          phaseChanged: true,
          voiceCue: 'Breathing session complete. Well done.',
          completedJustNow: true
        };
      }
    }
    voiceCue = steps[phaseIndex].voiceCue;
  }

  const currentStep = steps[phaseIndex];
  const progress01 = Math.max(0, Math.min(1, phaseElapsed / currentStep.durationSec));

  return {
    state: {
      phaseIndex,
      phaseKey: currentStep.key,
      phaseLabel: currentStep.label,
      phaseDurationSec: currentStep.durationSec,
      phaseElapsedSec: phaseElapsed,
      cycle,
      totalCycles: pattern.cycles,
      progress01,
      isComplete: false,
      totalElapsedSec: totalElapsed
    },
    phaseChanged,
    voiceCue,
    completedJustNow: false
  };
}

let sharedAudioCtx: AudioContext | null = null;

/**
 * Plays a gentle Web Audio API chime for breathing phase transitions (no external audio files needed).
 * Reuses a single AudioContext instance to avoid hitting browser AudioContext limits.
 */
export function playBreathingChime(phaseKey: BreathingPhaseKey): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
    }
    const ctx = sharedAudioCtx;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const freqMap: Record<BreathingPhaseKey, number> = {
      inhale: 432,
      holdIn: 528,
      exhale: 360,
      holdOut: 320
    };
    osc.frequency.setValueAtTime(freqMap[phaseKey], ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
  } catch {
    // ignore autoplay / audio errors
  }
}
