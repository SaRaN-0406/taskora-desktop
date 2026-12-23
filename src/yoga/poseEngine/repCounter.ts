import { RepRule } from '../types';
import { Landmark, LANDMARK_INDEX, extractJointAngles } from './angleCalculator';

export type RepPhase = 'neutral' | 'target' | 'rest';

export interface RepCounterState {
  repsCompleted: number;
  totalRepsAcrossSets: number;
  currentSet: number;
  phase: RepPhase;
  isResting: boolean;
  restRemaining: number;
  currentAngle: number | null;
  lastRepTimestamp: number;
  feedbackCue: string;
  isComplete: boolean;
}

export function createInitialRepState(rule?: RepRule): RepCounterState {
  return {
    repsCompleted: 0,
    totalRepsAcrossSets: 0,
    currentSet: 1,
    phase: 'neutral',
    isResting: false,
    restRemaining: 0,
    currentAngle: null,
    lastRepTimestamp: 0,
    feedbackCue: rule?.cueDown || 'Get into starting position.',
    isComplete: false
  };
}

const JOINT_REQUIRED_LANDMARKS: Record<string, number[]> = {
  leftKnee: [LANDMARK_INDEX.LEFT_HIP, LANDMARK_INDEX.LEFT_KNEE, LANDMARK_INDEX.LEFT_ANKLE],
  rightKnee: [LANDMARK_INDEX.RIGHT_HIP, LANDMARK_INDEX.RIGHT_KNEE, LANDMARK_INDEX.RIGHT_ANKLE],
  leftElbow: [LANDMARK_INDEX.LEFT_SHOULDER, LANDMARK_INDEX.LEFT_ELBOW, LANDMARK_INDEX.LEFT_WRIST],
  rightElbow: [LANDMARK_INDEX.RIGHT_SHOULDER, LANDMARK_INDEX.RIGHT_ELBOW, LANDMARK_INDEX.RIGHT_WRIST],
  leftHip: [LANDMARK_INDEX.LEFT_SHOULDER, LANDMARK_INDEX.LEFT_HIP, LANDMARK_INDEX.LEFT_KNEE],
  rightHip: [LANDMARK_INDEX.RIGHT_SHOULDER, LANDMARK_INDEX.RIGHT_HIP, LANDMARK_INDEX.RIGHT_KNEE],
  leftShoulder: [LANDMARK_INDEX.LEFT_HIP, LANDMARK_INDEX.LEFT_SHOULDER, LANDMARK_INDEX.LEFT_ELBOW],
  rightShoulder: [LANDMARK_INDEX.RIGHT_HIP, LANDMARK_INDEX.RIGHT_SHOULDER, LANDMARK_INDEX.RIGHT_ELBOW],
  leftArmElevation: [LANDMARK_INDEX.LEFT_HIP, LANDMARK_INDEX.LEFT_SHOULDER, LANDMARK_INDEX.LEFT_WRIST],
  rightArmElevation: [LANDMARK_INDEX.RIGHT_HIP, LANDMARK_INDEX.RIGHT_SHOULDER, LANDMARK_INDEX.RIGHT_WRIST]
};

function isJointVisible(landmarks: Landmark[], jointKey: string, minVisibility = 0.25): boolean {
  const indices = JOINT_REQUIRED_LANDMARKS[jointKey];
  if (!indices) return true;
  return indices.every(idx => {
    const lm = landmarks[idx];
    return lm && (lm.visibility === undefined || lm.visibility >= minVisibility);
  });
}

/**
 * Extracts the tracked joint angle for a rep rule (averages both sides when mirrorJoint is provided).
 * Requires participating landmarks to meet minimum visibility to avoid false reps from off-screen jitter.
 */
export function getRepTrackedAngle(landmarks: Landmark[], rule: RepRule): number | null {
  if (!landmarks || landmarks.length < 29) return null;
  const angles = extractJointAngles(landmarks);
  const primary = isJointVisible(landmarks, rule.joint) ? angles[rule.joint] : null;
  const mirror = rule.mirrorJoint && isJointVisible(landmarks, rule.mirrorJoint) ? angles[rule.mirrorJoint] : null;

  const valid: number[] = [];
  if (typeof primary === 'number' && !isNaN(primary)) valid.push(primary);
  if (typeof mirror === 'number' && !isNaN(mirror)) valid.push(mirror);

  if (valid.length === 0) return null;

  // For alternating exercises (lunges, high knees, side lunges), pick the more active limb
  if (rule.triggerMode === 'below' && valid.length === 2) {
    return Math.min(valid[0], valid[1]);
  }
  if (rule.triggerMode === 'above' && valid.length === 2) {
    return Math.max(valid[0], valid[1]);
  }
  return Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
}

/**
 * Hysteresis-protected rep counting state machine.
 * Prevents double-counting from landmark jitter and enforces minimum time between reps.
 */
export function updateRepState(
  prev: RepCounterState,
  angle: number | null,
  rule: RepRule,
  nowMs: number = Date.now(),
  minRepIntervalMs: number = 450
): { state: RepCounterState; repJustCounted: boolean; setJustCompleted: boolean; workoutJustCompleted: boolean } {
  if (prev.isComplete || prev.isResting) {
    return {
      state: { ...prev, currentAngle: angle },
      repJustCounted: false,
      setJustCompleted: false,
      workoutJustCompleted: false
    };
  }

  if (angle === null || isNaN(angle)) {
    return {
      state: {
        ...prev,
        currentAngle: null,
        feedbackCue: 'Keep your full body clearly visible in frame.'
      },
      repJustCounted: false,
      setJustCompleted: false,
      workoutJustCompleted: false
    };
  }

  const reachedTarget =
    rule.triggerMode === 'below'
      ? angle <= rule.targetAngle
      : angle >= rule.targetAngle;

  const returnedToReset =
    rule.triggerMode === 'below'
      ? angle >= rule.resetAngle
      : angle <= rule.resetAngle;

  // Neutral -> Target phase (user hit bottom of squat / peak of jumping jack)
  if (prev.phase === 'neutral' && reachedTarget) {
    return {
      state: {
        ...prev,
        phase: 'target',
        currentAngle: angle,
        feedbackCue: rule.cueUp
      },
      repJustCounted: false,
      setJustCompleted: false,
      workoutJustCompleted: false
    };
  }

  // Target -> Neutral phase (rep completed!)
  if (prev.phase === 'target' && returnedToReset) {
    if (nowMs - prev.lastRepTimestamp < minRepIntervalMs) {
      return {
        state: { ...prev, currentAngle: angle },
        repJustCounted: false,
        setJustCompleted: false,
        workoutJustCompleted: false
      };
    }

    const nextReps = prev.repsCompleted + 1;
    const nextTotal = prev.totalRepsAcrossSets + 1;

    if (nextReps >= rule.targetReps) {
      if (prev.currentSet >= rule.sets) {
        return {
          state: {
            ...prev,
            repsCompleted: nextReps,
            totalRepsAcrossSets: nextTotal,
            phase: 'neutral',
            currentAngle: angle,
            lastRepTimestamp: nowMs,
            feedbackCue: 'Workout complete! Great job!',
            isComplete: true
          },
          repJustCounted: true,
          setJustCompleted: true,
          workoutJustCompleted: true
        };
      }

      // Transition into rest between sets
      return {
        state: {
          ...prev,
          repsCompleted: nextReps,
          totalRepsAcrossSets: nextTotal,
          phase: 'rest',
          isResting: true,
          restRemaining: rule.restSeconds,
          currentAngle: angle,
          lastRepTimestamp: nowMs,
          feedbackCue: `Set ${prev.currentSet} complete! Rest for ${rule.restSeconds}s.`
        },
        repJustCounted: true,
        setJustCompleted: true,
        workoutJustCompleted: false
      };
    }

    return {
      state: {
        ...prev,
        repsCompleted: nextReps,
        totalRepsAcrossSets: nextTotal,
        phase: 'neutral',
        currentAngle: angle,
        lastRepTimestamp: nowMs,
        feedbackCue: rule.cueDown
      },
      repJustCounted: true,
      setJustCompleted: false,
      workoutJustCompleted: false
    };
  }

  return {
    state: { ...prev, currentAngle: angle },
    repJustCounted: false,
    setJustCompleted: false,
    workoutJustCompleted: false
  };
}
