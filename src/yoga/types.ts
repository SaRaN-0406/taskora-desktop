export type ActivityCategory = 'yoga' | 'workout' | 'breathing';
export type TrackingMode = 'hold' | 'reps' | 'breathing';

export interface RepRule {
  joint: string;
  mirrorJoint?: string;
  triggerMode: 'below' | 'above';
  targetAngle: number;
  resetAngle: number;
  targetReps: number;
  sets: number;
  restSeconds: number;
  cueDown: string;
  cueUp: string;
}

export interface BreathingPattern {
  inhaleSec: number;
  holdInSec: number;
  exhaleSec: number;
  holdOutSec: number;
  cycles: number;
}

export interface AsanaPracticeRecord {
  poseId: string;
  poseName: string;
  sanskritName?: string;
  category?: ActivityCategory;
  holdTimeSeconds: number;
  repsCompleted?: number;
  cyclesCompleted?: number;
  accuracyPercentage: number;
}

export interface JointRule {
  joint: 'leftElbow' | 'rightElbow' | 'leftShoulder' | 'rightShoulder' | 'leftKnee' | 'rightKnee' | 'leftHip' | 'rightHip' | 'torso';
  minAngle: number;
  maxAngle: number;
  weight: number;
  correctionMessageBelow: string;
  correctionMessageAbove: string;
  connectedLimbs: [string, string][];
}

export interface YogaPose {
  id: string;
  name: string;
  sanskritName: string;
  category?: ActivityCategory;
  trackingMode?: TrackingMode;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  targetAreas: string[];
  description: string;
  safetyNote: string;
  defaultHoldTimeSeconds: number;
  referenceImage: string;
  jointRules: Record<string, JointRule>;
  repRule?: RepRule;
  breathingPattern?: BreathingPattern;
  caloriesPerMinute?: number;
}

export type JointStatus = 'correct' | 'incorrect' | 'neutral';

export interface JointEvaluation {
  joint: string;
  status: JointStatus;
  currentAngle: number | null;
  minAngle?: number;
  maxAngle?: number;
  correctionMessage?: string;
  connectedLimbs: [string, string][];
}

export interface Keypoint17Item {
  id: number; // 1 to 17
  landmarkIndex: number;
  name: string;
  category: 'head' | 'upper_body' | 'core' | 'lower_body';
  status: 'correct' | 'incorrect' | 'neutral';
  currentAngle?: number | null;
  targetRange?: string;
  visibility: number;
}

export interface PoseEvaluationResult {
  isFullyVisible: boolean;
  isPoseMatched: boolean;
  matchPercentage: number;
  jointEvaluations: Record<string, JointEvaluation>;
  keypoints17?: Keypoint17Item[];
  aligned17Count?: number;
  activeCorrection: string | null;
  voiceCorrection?: string | null;
  visibleLandmarksCount: number;
}

export interface PracticeSession {
  id?: string;
  poseId: string;
  poseName: string;
  category?: ActivityCategory;
  asanasPracticed?: AsanaPracticeRecord[];
  plannedHoldTimeSeconds: number;
  actualHoldTimeSeconds: number;
  repsCompleted?: number;
  cyclesCompleted?: number;
  caloriesEstimate?: number;
  accuracyPercentage: number;
  startedAt: string;
  endedAt: string;
  completed: boolean;
}

export interface AppSettings {
  voiceFeedbackEnabled: boolean;
  microphoneEnabled: boolean;
  selectedCameraId: string;
}

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface PlanItem {
  uid: string;
  poseId: string;
  customDurationSeconds?: number;
  customReps?: number;
  customSets?: number;
}

export interface DaySchedule {
  day: DayOfWeek;
  label: string;
  focus: string;
  items: PlanItem[];
}

export interface ActivePlaylist {
  day: DayOfWeek;
  dayLabel: string;
  focus: string;
  items: Array<{
    pose: YogaPose;
    customDurationSeconds?: number;
    customReps?: number;
    customSets?: number;
  }>;
}
