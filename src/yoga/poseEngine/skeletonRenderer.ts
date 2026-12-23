import { Landmark, LANDMARK_INDEX } from './angleCalculator';
import { JointEvaluation } from '../types';

// Standard anatomical skeleton connections
export interface BoneConnection {
  start: number;
  end: number;
  name: string;
  associatedJoints: string[];
}

export const SKELETON_CONNECTIONS: BoneConnection[] = [
  // Head & Spine Connections
  { start: LANDMARK_INDEX.NOSE, end: LANDMARK_INDEX.LEFT_SHOULDER, name: 'neck_left', associatedJoints: ['torso'] },
  { start: LANDMARK_INDEX.NOSE, end: LANDMARK_INDEX.RIGHT_SHOULDER, name: 'neck_right', associatedJoints: ['torso'] },

  // Torso / Shoulders
  { start: LANDMARK_INDEX.LEFT_SHOULDER, end: LANDMARK_INDEX.RIGHT_SHOULDER, name: 'shoulders', associatedJoints: ['torso'] },
  { start: LANDMARK_INDEX.LEFT_HIP, end: LANDMARK_INDEX.RIGHT_HIP, name: 'hips', associatedJoints: ['torso'] },
  { start: LANDMARK_INDEX.LEFT_SHOULDER, end: LANDMARK_INDEX.LEFT_HIP, name: 'left_torso', associatedJoints: ['torso', 'leftHip'] },
  { start: LANDMARK_INDEX.RIGHT_SHOULDER, end: LANDMARK_INDEX.RIGHT_HIP, name: 'right_torso', associatedJoints: ['torso', 'rightHip'] },

  // Left Arm
  { start: LANDMARK_INDEX.LEFT_SHOULDER, end: LANDMARK_INDEX.LEFT_ELBOW, name: 'left_upper_arm', associatedJoints: ['leftShoulder', 'leftElbow'] },
  { start: LANDMARK_INDEX.LEFT_ELBOW, end: LANDMARK_INDEX.LEFT_WRIST, name: 'left_forearm', associatedJoints: ['leftElbow'] },

  // Right Arm
  { start: LANDMARK_INDEX.RIGHT_SHOULDER, end: LANDMARK_INDEX.RIGHT_ELBOW, name: 'right_upper_arm', associatedJoints: ['rightShoulder', 'rightElbow'] },
  { start: LANDMARK_INDEX.RIGHT_ELBOW, end: LANDMARK_INDEX.RIGHT_WRIST, name: 'right_forearm', associatedJoints: ['rightElbow'] },

  // Left Leg
  { start: LANDMARK_INDEX.LEFT_HIP, end: LANDMARK_INDEX.LEFT_KNEE, name: 'left_thigh', associatedJoints: ['leftHip', 'leftKnee'] },
  { start: LANDMARK_INDEX.LEFT_KNEE, end: LANDMARK_INDEX.LEFT_ANKLE, name: 'left_shin', associatedJoints: ['leftKnee'] },

  // Right Leg
  { start: LANDMARK_INDEX.RIGHT_HIP, end: LANDMARK_INDEX.RIGHT_KNEE, name: 'right_thigh', associatedJoints: ['rightHip', 'rightKnee'] },
  { start: LANDMARK_INDEX.RIGHT_KNEE, end: LANDMARK_INDEX.RIGHT_ANKLE, name: 'right_shin', associatedJoints: ['rightKnee'] },
];

export const YOGA_17_KEYPOINTS_DEF = [
  { id: 1, landmarkIndex: 0, name: 'Nose', category: 'head', jointKey: 'nose' },
  { id: 2, landmarkIndex: 2, name: 'Left Eye', category: 'head', jointKey: 'leftEye' },
  { id: 3, landmarkIndex: 5, name: 'Right Eye', category: 'head', jointKey: 'rightEye' },
  { id: 4, landmarkIndex: 7, name: 'Left Ear', category: 'head', jointKey: 'leftEar' },
  { id: 5, landmarkIndex: 8, name: 'Right Ear', category: 'head', jointKey: 'rightEar' },
  { id: 6, landmarkIndex: 11, name: 'Left Shoulder', category: 'upper_body', jointKey: 'leftShoulder' },
  { id: 7, landmarkIndex: 12, name: 'Right Shoulder', category: 'upper_body', jointKey: 'rightShoulder' },
  { id: 8, landmarkIndex: 13, name: 'Left Elbow', category: 'upper_body', jointKey: 'leftElbow' },
  { id: 9, landmarkIndex: 14, name: 'Right Elbow', category: 'upper_body', jointKey: 'rightElbow' },
  { id: 10, landmarkIndex: 15, name: 'Left Wrist', category: 'upper_body', jointKey: 'leftWrist' },
  { id: 11, landmarkIndex: 16, name: 'Right Wrist', category: 'upper_body', jointKey: 'rightWrist' },
  { id: 12, landmarkIndex: 23, name: 'Left Hip', category: 'core', jointKey: 'leftHip' },
  { id: 13, landmarkIndex: 24, name: 'Right Hip', category: 'core', jointKey: 'rightHip' },
  { id: 14, landmarkIndex: 25, name: 'Left Knee', category: 'lower_body', jointKey: 'leftKnee' },
  { id: 15, landmarkIndex: 26, name: 'Right Knee', category: 'lower_body', jointKey: 'rightKnee' },
  { id: 16, landmarkIndex: 27, name: 'Left Ankle', category: 'lower_body', jointKey: 'leftAnkle' },
  { id: 17, landmarkIndex: 28, name: 'Right Ankle', category: 'lower_body', jointKey: 'rightAnkle' }
];

const JOINT_TO_LANDMARK_MAP: Record<string, number> = {
  leftElbow: LANDMARK_INDEX.LEFT_ELBOW,
  rightElbow: LANDMARK_INDEX.RIGHT_ELBOW,
  leftShoulder: LANDMARK_INDEX.LEFT_SHOULDER,
  rightShoulder: LANDMARK_INDEX.RIGHT_SHOULDER,
  leftKnee: LANDMARK_INDEX.LEFT_KNEE,
  rightKnee: LANDMARK_INDEX.RIGHT_KNEE,
  leftHip: LANDMARK_INDEX.LEFT_HIP,
  rightHip: LANDMARK_INDEX.RIGHT_HIP,
};

// Vibrant neon status colors
const COLOR_CORRECT = '#00FF66'; // Neon green
const COLOR_WRONG = '#FF1744';   // Electric red
const COLOR_NEUTRAL = '#38BDF8'; // Luminous cyan

export function renderSkeleton(
  ctx: CanvasRenderingContext2D,
  landmarks: Landmark[],
  jointEvaluations: Record<string, JointEvaluation>,
  canvasWidth: number,
  canvasHeight: number
): void {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  if (!landmarks || landmarks.length < 25) {
    return;
  }

  // 1. Draw Connecting Bones (Limb Lines)
  for (const connection of SKELETON_CONNECTIONS) {
    const startLm = landmarks[connection.start];
    const endLm = landmarks[connection.end];

    if (!startLm || !endLm || (startLm.visibility !== undefined && startLm.visibility < 0.15) || (endLm.visibility !== undefined && endLm.visibility < 0.15)) {
      continue;
    }

    let limbColor = COLOR_NEUTRAL;
    let isAnyJointWrong = false;
    let isAnyJointCorrect = false;

    for (const jKey of connection.associatedJoints) {
      const evalResult = jointEvaluations[jKey];
      if (evalResult) {
        if (evalResult.status === 'incorrect') {
          isAnyJointWrong = true;
        } else if (evalResult.status === 'correct') {
          isAnyJointCorrect = true;
        }
      }
    }

    if (isAnyJointWrong) {
      limbColor = COLOR_WRONG;
    } else if (isAnyJointCorrect) {
      limbColor = COLOR_CORRECT;
    }

    const x1 = startLm.x * canvasWidth;
    const y1 = startLm.y * canvasHeight;
    const x2 = endLm.x * canvasWidth;
    const y2 = endLm.y * canvasHeight;
    const lineWidth = limbColor === COLOR_WRONG ? 7 : (limbColor === COLOR_CORRECT ? 6 : 4);

    // Halo stroke
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = lineWidth + 4;
    ctx.strokeStyle = limbColor === COLOR_WRONG ? 'rgba(255, 23, 68, 0.35)' : (limbColor === COLOR_CORRECT ? 'rgba(0, 255, 102, 0.35)' : 'rgba(56, 189, 248, 0.25)');
    ctx.lineCap = 'round';
    ctx.stroke();

    // Crisp inner stroke
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = limbColor;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Draw central spine connection
  const leftSh = landmarks[LANDMARK_INDEX.LEFT_SHOULDER];
  const rightSh = landmarks[LANDMARK_INDEX.RIGHT_SHOULDER];
  const leftHp = landmarks[LANDMARK_INDEX.LEFT_HIP];
  const rightHp = landmarks[LANDMARK_INDEX.RIGHT_HIP];

  if (leftSh && rightSh && leftHp && rightHp) {
    const spineStartX = ((leftSh.x + rightSh.x) / 2) * canvasWidth;
    const spineStartY = ((leftSh.y + rightSh.y) / 2) * canvasHeight;
    const spineEndX = ((leftHp.x + rightHp.x) / 2) * canvasWidth;
    const spineEndY = ((leftHp.y + rightHp.y) / 2) * canvasHeight;

    const torsoEval = jointEvaluations['torso'];
    const spineColor = torsoEval?.status === 'incorrect'
      ? COLOR_WRONG
      : torsoEval?.status === 'correct'
      ? COLOR_CORRECT
      : COLOR_NEUTRAL;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(spineStartX, spineStartY);
    ctx.lineTo(spineEndX, spineEndY);
    ctx.lineWidth = 5;
    ctx.strokeStyle = spineColor;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // 2. Draw 17 Yoga Keypoints with Numbered Badges (1 to 17)
  const landmarkStatusMap: Map<number, 'correct' | 'incorrect' | 'neutral'> = new Map();

  for (const [jKey, evaluation] of Object.entries(jointEvaluations)) {
    const lmIndex = JOINT_TO_LANDMARK_MAP[jKey];
    if (lmIndex !== undefined) {
      landmarkStatusMap.set(lmIndex, evaluation.status);
    }
  }

  for (const kp of YOGA_17_KEYPOINTS_DEF) {
    const lm = landmarks[kp.landmarkIndex];
    if (!lm || (lm.visibility !== undefined && lm.visibility < 0.15)) continue;

    const status = landmarkStatusMap.get(kp.landmarkIndex) || 'neutral';
    let dotColor = COLOR_NEUTRAL;
    let radius = 7;

    if (status === 'correct') {
      dotColor = COLOR_CORRECT;
      radius = 9;
    } else if (status === 'incorrect') {
      dotColor = COLOR_WRONG;
      radius = 11; // Highlight misaligned points
    }

    const cx = lm.x * canvasWidth;
    const cy = lm.y * canvasHeight;

    // Soft outer halo
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, 2 * Math.PI);
    ctx.fillStyle = dotColor === COLOR_WRONG ? 'rgba(255, 23, 68, 0.4)' : (dotColor === COLOR_CORRECT ? 'rgba(0, 255, 102, 0.4)' : 'rgba(56, 189, 248, 0.3)');
    ctx.fill();

    // Core dot
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = dotColor;
    ctx.fill();

    // Inner White Ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius > 9 ? 4 : 3, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Render Point Number Badge (1 to 17) beside the keypoint
    ctx.font = 'bold 9px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.strokeText(`#${kp.id}`, cx + radius + 2, cy - 2);
    ctx.fillText(`#${kp.id}`, cx + radius + 2, cy - 2);
  }
}
