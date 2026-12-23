import { YogaPose, PoseEvaluationResult, JointEvaluation, Keypoint17Item } from '../types';
import { Landmark, checkFullBodyVisibility, extractJointAngles, getMirroredJointAngles } from './angleCalculator';
import { computeBestSpatialSimilarity } from './poseEmbedding';
import { DATASET_POSE_SIGNATURES } from './poseSignatures';
import { YOGA_17_KEYPOINTS_DEF } from './skeletonRenderer';

const FLOOR_AND_SEATED_POSE_IDS = new Set([
  'bhujangasana',
  'balasana',
  'phalakasana',
  'chaturanga_dandasana',
  'setu_bandhasana',
  'paschimottanasana',
  'baddha_konasana',
  'vajrasana',
  'sukhasana',
  'padmasana',
  'savasana',
  'dandasana',
  'navasana',
  'gomukhasana',
  'virasana',
  'ardha_kapotasana',
  'hanumanasana',
  'upavistha_konasana',
  'janu_sirsasana',
  'marichyasana_1',
  'marichyasana_3',
  'ardha_matsyendrasana',
  'supta_matsyendrasana',
  'parivrtta_janu_sirsasana',
  'dhanurasana',
  'ustrasana',
  'matsyasana',
  'urdhva_dhanurasana',
  'urdhva_mukha_svanasana',
  'eka_pada_rajakapotasana',
  'supta_virasana',
  'salamba_sarvangasana',
  'halasana',
  'sirsasana',
  'salamba_sirsasana',
  'ashtanga_namaskara',
  'supta_baddha_konasana',
  'bharmanasana',
  'bitilasana',
  'marjariasana',
  'krounchasana',
  'bakasana'
]);

export interface InternalEvaluation {
  matchPercentage: number;
  jointEvaluations: Record<string, JointEvaluation>;
  activeCorrection: string | null;
  voiceCorrection: string | null;
  failedRulesCount: number;
  isPoseMatched: boolean;
}

export function compute17KeypointEvaluations(
  landmarks: Landmark[],
  jointEvaluations: Record<string, JointEvaluation>
): { keypoints17: Keypoint17Item[]; aligned17Count: number } {
  if (!landmarks || landmarks.length < 25) {
    return { keypoints17: [], aligned17Count: 0 };
  }

  let aligned17Count = 0;
  const keypoints17: Keypoint17Item[] = [];

  for (const def of YOGA_17_KEYPOINTS_DEF) {
    const lm = landmarks[def.landmarkIndex];
    const visibility = lm?.visibility ?? 0;
    const jointEval = jointEvaluations[def.jointKey];

    let status: 'correct' | 'incorrect' | 'neutral' = 'neutral';
    if (jointEval) {
      status = jointEval.status;
    } else if (visibility >= 0.30) {
      status = 'correct';
    }

    if (status === 'correct') {
      aligned17Count++;
    }

    keypoints17.push({
      id: def.id,
      landmarkIndex: def.landmarkIndex,
      name: def.name,
      category: def.category as any,
      status,
      currentAngle: jointEval?.currentAngle,
      targetRange: jointEval?.minAngle ? `${jointEval.minAngle}°–${jointEval.maxAngle}°` : undefined,
      visibility
    });
  }

  return { keypoints17, aligned17Count };
}

export function buildExactCorrectionMessage(
  jointKey: string,
  currentAngle: number,
  minAngle: number,
  maxAngle: number,
  fallbackMessage: string
): string {
  const isBelow = currentAngle < minAngle;
  const diff = Math.round(isBelow ? minAngle - currentAngle : currentAngle - maxAngle);

  const friendlyNames: Record<string, string> = {
    leftKnee: 'left knee (Point #14)',
    rightKnee: 'right knee (Point #15)',
    leftElbow: 'left elbow (Point #8)',
    rightElbow: 'right elbow (Point #9)',
    leftShoulder: 'left shoulder (Point #6)',
    rightShoulder: 'right shoulder (Point #7)',
    leftHip: 'left hip (Point #12)',
    rightHip: 'right hip (Point #13)',
    leftArmElevation: 'left arm elevation (Point #8 & #10)',
    rightArmElevation: 'right arm elevation (Point #9 & #11)',
    handDistanceRatio: 'hand position (Point #10 & #11)',
    legStanceRatio: 'leg stance width (Point #16 & #17)',
    torso: 'spine/torso'
  };

  const jointName = friendlyNames[jointKey] || jointKey;

  // Arm Elevation Rules (Overhead vs Horizontal Arms)
  if (jointKey.includes('ArmElevation')) {
    return isBelow
      ? `Raise your ${jointName} higher overhead: currently at ${currentAngle}°, lift ${diff}° higher.`
      : `Lower your ${jointName}: currently at ${currentAngle}°, drop ${diff}° lower.`;
  }

  // Hand Position Distance Rules
  if (jointKey === 'handDistanceRatio') {
    return isBelow
      ? `Bring your hands closer together (Point #10 & #11).`
      : `Extend your hands wider apart.`;
  }

  // Leg Stance Width Rules
  if (jointKey === 'legStanceRatio') {
    return isBelow
      ? `Step your feet wider apart into a stable stance (Point #16 & #17).`
      : `Bring your feet closer together.`;
  }

  // Knee rules (High Sensitivity)
  if (jointKey.includes('Knee')) {
    if (minAngle >= 150) {
      return `Straighten your ${jointName}: currently at ${currentAngle}°, extend it ${diff}° more toward ${minAngle}°.`;
    } else if (maxAngle <= 120) {
      if (isBelow) {
        return `Open your ${jointName}: currently at ${currentAngle}°, unbend by ${diff}°.`;
      } else {
        return `Bend your ${jointName} deeper: currently at ${currentAngle}°, flex ${diff}° more toward 90°.`;
      }
    } else {
      if (isBelow) {
        return `Bend your ${jointName}: currently at ${currentAngle}°, flex ${diff}° more.`;
      } else {
        return `Straighten your ${jointName}: currently at ${currentAngle}°, extend ${diff}° more.`;
      }
    }
  }

  // Elbow rules (High Sensitivity)
  if (jointKey.includes('Elbow')) {
    if (minAngle >= 150) {
      return `Extend your ${jointName} fully: currently at ${currentAngle}°, straighten by ${diff}°.`;
    } else if (maxAngle <= 110) {
      return isBelow
        ? `Open your ${jointName}: currently at ${currentAngle}°, unbend ${diff}°.`
        : `Bend your ${jointName}: currently at ${currentAngle}°, flex ${diff}° deeper.`;
    } else {
      return isBelow
        ? `Open your ${jointName}: currently at ${currentAngle}°, extend by ${diff}°.`
        : `Bend your ${jointName}: currently at ${currentAngle}°, flex by ${diff}°.`;
    }
  }

  // Shoulder / Arm rules (High Sensitivity)
  if (jointKey.includes('Shoulder')) {
    if (minAngle >= 140) {
      return `Raise your ${jointName} higher: currently at ${currentAngle}°, lift ${diff}° more.`;
    } else if (maxAngle <= 120 && minAngle >= 70) {
      return isBelow
        ? `Raise your ${jointName} to shoulder level: currently at ${currentAngle}°, lift ${diff}° higher.`
        : `Lower your ${jointName} to shoulder level: currently at ${currentAngle}°, drop ${diff}° lower.`;
    } else if (maxAngle <= 70) {
      return isBelow
        ? `Keep your ${jointName} relaxed: currently at ${currentAngle}°.`
        : `Lower your ${jointName}: currently at ${currentAngle}°, drop ${diff}° lower.`;
    } else {
      return isBelow
        ? `Lift your ${jointName}: currently at ${currentAngle}°, raise ${diff}° higher.`
        : `Lower your ${jointName}: currently at ${currentAngle}°, drop ${diff}° lower.`;
    }
  }

  // Hip / Pelvis rules (High Sensitivity)
  if (jointKey.includes('Hip')) {
    if (minAngle >= 150) {
      return `Stand tall and open your ${jointName}: currently at ${currentAngle}°, align ${diff}° upward.`;
    } else if (maxAngle <= 120 && minAngle >= 60) {
      return isBelow
        ? `Open your ${jointName}: currently at ${currentAngle}°, hinge ${diff}° less.`
        : `Hinge deeper at your ${jointName}: currently at ${currentAngle}°, fold ${diff}° more.`;
    } else {
      return isBelow
        ? `Adjust your ${jointName}: currently at ${currentAngle}°, open ${diff}° wider.`
        : `Hinge deeper at your ${jointName}: currently at ${currentAngle}°, fold ${diff}° deeper.`;
    }
  }

  // Torso / Spine rules (High Sensitivity)
  if (jointKey === 'torso') {
    return isBelow
      ? `Upright your spine: currently at ${currentAngle}°, adjust ${diff}° higher.`
      : `Adjust your torso alignment: currently at ${currentAngle}°, adjust ${diff}° to center.`;
  }

  return fallbackMessage;
}

export function buildVoiceCorrectionPrompt(
  jointKey: string,
  currentAngle: number,
  minAngle: number,
  maxAngle: number
): string {
  const isBelow = currentAngle < minAngle;
  const diff = Math.round(isBelow ? minAngle - currentAngle : currentAngle - maxAngle);
  const friendlyNames: Record<string, string> = {
    leftKnee: 'left knee point 14',
    rightKnee: 'right knee point 15',
    leftElbow: 'left arm point 8',
    rightElbow: 'right arm point 9',
    leftShoulder: 'left shoulder point 6',
    rightShoulder: 'right shoulder point 7',
    leftHip: 'left hip point 12',
    rightHip: 'right hip point 13',
    leftArmElevation: 'left arm elevation point 8',
    rightArmElevation: 'right arm elevation point 9',
    torso: 'spine'
  };

  const jointName = friendlyNames[jointKey] || jointKey;

  if (jointKey.includes('ArmElevation')) {
    return isBelow ? `Raise your ${jointName} higher overhead.` : `Lower your ${jointName}.`;
  }
  if (jointKey.includes('Knee')) {
    return isBelow ? `Straighten your ${jointName} by ${diff} degrees.` : `Bend your ${jointName} ${diff} degrees deeper.`;
  }
  if (jointKey.includes('Elbow')) {
    return isBelow ? `Straighten your ${jointName} by ${diff} degrees.` : `Bend your ${jointName} by ${diff} degrees.`;
  }
  if (jointKey.includes('Shoulder')) {
    return isBelow ? `Raise your ${jointName} ${diff} degrees higher.` : `Lower your ${jointName} ${diff} degrees down.`;
  }
  if (jointKey.includes('Hip')) {
    return isBelow ? `Square your ${jointName} and stand taller.` : `Fold deeper into your ${jointName}.`;
  }

  return `Adjust your ${jointName} to match the pose.`;
}

/**
 * High-Precision Posture Analysis Engine (Strict 17 Yoga Keypoints Analysis)
 */
export function evaluateAnglesAgainstPose(
  angles: Record<string, number | null>,
  pose: YogaPose,
  tolerance = 4
): InternalEvaluation {
  const jointEvaluations: Record<string, JointEvaluation> = {};
  let totalWeight = 0;
  let earnedScore = 0;
  const failedRules: { message: string; voiceCue: string; severity: number }[] = [];

  const datasetSignature = DATASET_POSE_SIGNATURES[pose.id];

  for (const [jointKey, rule] of Object.entries(pose.jointRules)) {
    const angle = angles[jointKey];
    totalWeight += rule.weight;

    let minAngle = rule.minAngle;
    let maxAngle = rule.maxAngle;

    if (datasetSignature?.angleStats?.[jointKey]) {
      const stat = datasetSignature.angleStats[jointKey];
      minAngle = Math.max(rule.minAngle - 5, stat.minPercentile);
      maxAngle = Math.min(rule.maxAngle + 5, stat.maxPercentile);
    }

    if (angle === undefined || angle === null || isNaN(angle)) {
      const friendly = jointKey.replace(/([A-Z])/g, ' $1').toLowerCase();
      jointEvaluations[jointKey] = {
        joint: jointKey,
        status: 'incorrect',
        currentAngle: null,
        minAngle,
        maxAngle,
        correctionMessage: `Position your ${friendly} clearly in frame.`,
        connectedLimbs: rule.connectedLimbs
      };
      failedRules.push({
        message: `Keep your ${friendly} in camera view.`,
        voiceCue: `Position your ${friendly} in view.`,
        severity: rule.weight * 2.0
      });
      continue;
    }

    if (angle >= minAngle - tolerance && angle <= maxAngle + tolerance) {
      jointEvaluations[jointKey] = {
        joint: jointKey,
        status: 'correct',
        currentAngle: angle,
        minAngle,
        maxAngle,
        connectedLimbs: rule.connectedLimbs
      };
      earnedScore += rule.weight;
    } else {
      const isBelow = angle < minAngle;
      const diff = isBelow ? minAngle - angle : angle - maxAngle;
      const baseMessage = isBelow ? rule.correctionMessageBelow : rule.correctionMessageAbove;
      const exactMessage = buildExactCorrectionMessage(jointKey, angle, minAngle, maxAngle, baseMessage);
      const voiceCue = buildVoiceCorrectionPrompt(jointKey, angle, minAngle, maxAngle);

      jointEvaluations[jointKey] = {
        joint: jointKey,
        status: 'incorrect',
        currentAngle: angle,
        minAngle,
        maxAngle,
        correctionMessage: exactMessage,
        connectedLimbs: rule.connectedLimbs
      };

      const closeness = Math.max(0, 1 - diff / 15);
      earnedScore += rule.weight * closeness * 0.4;

      failedRules.push({
        message: exactMessage,
        voiceCue,
        severity: diff * (rule.weight / 4)
      });
    }
  }

  const matchPercentage = totalWeight > 0 ? Math.min(100, Math.round((earnedScore / totalWeight) * 100)) : 0;
  const isPoseMatched = matchPercentage >= 78 && (failedRules.length === 0 || failedRules.every(f => f.severity < 20));

  let activeCorrection: string | null = null;
  let voiceCorrection: string | null = null;
  if (failedRules.length > 0) {
    failedRules.sort((a, b) => b.severity - a.severity);
    activeCorrection = failedRules[0].message;
    voiceCorrection = failedRules[0].voiceCue;
  } else if (isPoseMatched) {
    activeCorrection = '17-Point Analysis: Perfect alignment! Hold steady.';
    voiceCorrection = 'Perfect alignment! Hold steady.';
  }

  return {
    matchPercentage,
    jointEvaluations,
    activeCorrection,
    voiceCorrection,
    failedRulesCount: failedRules.length,
    isPoseMatched
  };
}

export function evaluatePose(landmarks: Landmark[], pose: YogaPose): PoseEvaluationResult {
  const isFloorOrSeated = FLOOR_AND_SEATED_POSE_IDS.has(pose.id);
  const isFullyVisible = checkFullBodyVisibility(landmarks, 0.25, isFloorOrSeated);

  if (!landmarks || landmarks.length < 25 || !isFullyVisible) {
    const visibilityCue = isFloorOrSeated
      ? 'Position yourself on the mat facing the camera.'
      : 'Step back slightly so your 17 body points are visible to the camera.';

    return {
      isFullyVisible: false,
      isPoseMatched: false,
      matchPercentage: 0,
      jointEvaluations: {},
      keypoints17: [],
      aligned17Count: 0,
      activeCorrection: visibilityCue,
      voiceCorrection: visibilityCue,
      visibleLandmarksCount: landmarks ? landmarks.filter(l => (l?.visibility ?? 1) > 0.25).length : 0
    };
  }

  const currentAngles = extractJointAngles(landmarks);

  // 1. Evaluate normal orientation angles with strict 4° sensitivity
  const standardEval = evaluateAnglesAgainstPose(currentAngles, pose, 4);

  // 2. Evaluate mirrored bilateral orientation angles
  const mirroredAngles = getMirroredJointAngles(currentAngles);
  const mirroredEval = evaluateAnglesAgainstPose(mirroredAngles, pose, 4);

  const bestAngleEval = mirroredEval.matchPercentage > standardEval.matchPercentage + 2
    ? mirroredEval
    : standardEval;

  let finalMatchPercentage = bestAngleEval.matchPercentage;

  // 3. Dataset Spatial Centroid Check (checks both normal and left/right mirrored orientations)
  const signature = DATASET_POSE_SIGNATURES[pose.id];
  if (signature) {
    const spatialScore = computeBestSpatialSimilarity(landmarks, signature.centroidVector);
    finalMatchPercentage = Math.min(100, Math.round(spatialScore * 0.50 + bestAngleEval.matchPercentage * 0.50));
  }

  const isPoseMatched = finalMatchPercentage >= 76 && bestAngleEval.failedRulesCount === 0;

  // 4. Compute full 17 Yoga Keypoints Analysis
  const { keypoints17, aligned17Count } = compute17KeypointEvaluations(landmarks, bestAngleEval.jointEvaluations);

  return {
    isFullyVisible: true,
    isPoseMatched,
    matchPercentage: finalMatchPercentage,
    jointEvaluations: bestAngleEval.jointEvaluations,
    keypoints17,
    aligned17Count,
    activeCorrection: isPoseMatched ? '17-Point Analysis: Perfect alignment! Hold steady.' : bestAngleEval.activeCorrection,
    voiceCorrection: isPoseMatched ? '17-Point Analysis: Perfect alignment! Hold steady.' : bestAngleEval.voiceCorrection,
    visibleLandmarksCount: landmarks.filter(l => (l?.visibility ?? 1) > 0.25).length
  };
}
