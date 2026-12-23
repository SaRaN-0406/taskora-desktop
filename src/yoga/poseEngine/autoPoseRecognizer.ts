import { YogaPose, JointEvaluation } from '../types';
import { Landmark, extractJointAngles, getMirroredJointAngles, checkFullBodyVisibility } from './angleCalculator';
import { evaluateAnglesAgainstPose } from './poseEvaluator';
import { computeBestSpatialSimilarity } from './poseEmbedding';
import { DATASET_POSE_SIGNATURES } from './poseSignatures';

export interface AutoPoseCandidate {
  pose: YogaPose;
  matchPercentage: number;
  isMirrored: boolean;
  isPoseMatched: boolean;
  activeCorrection: string | null;
  voiceCorrection: string | null;
  jointEvaluations: Record<string, JointEvaluation>;
  embeddingScore?: number;
  angleScore?: number;
}

export interface AutoPoseRecognitionResult {
  detectedCandidate: AutoPoseCandidate | null;
  topCandidates: AutoPoseCandidate[];
  isConfident: boolean;
  divergenceNotice?: string | null;
}

// Key transition coaching cues between common asanas
const TRANSITION_CUES: Record<string, Record<string, string>> = {
  tadasana: {
    vrikshasana: 'Shift your weight onto one leg and place your other foot on the inner thigh or calf.',
    utkatasana: 'Bend both knees as if sitting into an imaginary chair and raise your arms diagonal.',
    uttanasana: 'Hinge at the hips and fold forward, reaching towards your toes.',
    urdhva_hastasana: 'Sweep your arms up overhead with palms facing each other.',
    virabhadrasana_ii: 'Step your feet wide, turn front foot forward, and bend your front knee.'
  },
  utkatasana: {
    virabhadrasana_ii: 'Step your feet wide apart, straighten the back leg, and open arms horizontally.',
    tadasana: 'Press through your feet and stand up tall into Mountain Pose.'
  },
  adho_mukha_svanasana: {
    bhujangasana: 'Lower your hips all the way to the mat, uncurl your toes, and lift your chest.',
    phalakasana: 'Shift your shoulders directly over your wrists into a high push-up plank.',
    balasana: 'Lower knees to the mat, sit back onto your heels, and relax your forehead down.'
  },
  phalakasana: {
    chaturanga_dandasana: 'Bend your elbows straight back to 90 degrees and hover low above the mat.',
    adho_mukha_svanasana: 'Lift your hips high and press your chest back toward your thighs.'
  },
  vrikshasana: {
    tadasana: 'Lower your foot to the floor and distribute weight evenly across both feet.'
  }
};

/**
 * Scans detected landmarks across the entire pose library simultaneously.
 * Uses a dataset-enhanced hybrid classifier (Spatial Embeddings + Joint Angle Rules).
 */
export function scanPoseLibrary(
  landmarks: Landmark[],
  poses: YogaPose[]
): AutoPoseCandidate[] {
  if (!landmarks || landmarks.length < 25) return [];

  const angles = extractJointAngles(landmarks);
  const mirroredAngles = getMirroredJointAngles(angles);

  const candidates: AutoPoseCandidate[] = [];

  // Only classify against yoga asanas (exclude single-rule breathing/rep-workout entries)
  const yogaPoses = poses.filter(p => (p.category || 'yoga') === 'yoga');

  for (const pose of yogaPoses) {
    const std = evaluateAnglesAgainstPose(angles, pose, 12);
    const mir = evaluateAnglesAgainstPose(mirroredAngles, pose, 12);

    const isMirrored = mir.matchPercentage > std.matchPercentage + 2;
    const bestAngleEval = isMirrored ? mir : std;

    let finalScore = bestAngleEval.matchPercentage;
    let embeddingScore: number | undefined = undefined;
    const angleScore = bestAngleEval.matchPercentage;

    // Check if this pose has a dataset spatial centroid signature (normal + mirrored)
    const signature = DATASET_POSE_SIGNATURES[pose.id];
    if (signature) {
      embeddingScore = computeBestSpatialSimilarity(landmarks, signature.centroidVector);

      // Hybrid Ensemble Score: 55% Spatial Embedding Similarity + 45% Calibrated Angle Match
      finalScore = Math.min(100, Math.round(embeddingScore * 0.55 + angleScore * 0.45));
    }

    candidates.push({
      pose,
      matchPercentage: finalScore,
      isMirrored,
      isPoseMatched: finalScore >= 72 && bestAngleEval.isPoseMatched,
      activeCorrection: bestAngleEval.activeCorrection,
      voiceCorrection: bestAngleEval.voiceCorrection,
      jointEvaluations: bestAngleEval.jointEvaluations,
      embeddingScore,
      angleScore
    });
  }

  // Sort descending by match percentage
  candidates.sort((a, b) => b.matchPercentage - a.matchPercentage);
  return candidates;
}

/**
 * Recognizes current user posture against the library and identifies
 * if the user is doing an alternative pose while practicing a selected target pose.
 */
export function recognizeUserPose(
  landmarks: Landmark[],
  poses: YogaPose[],
  selectedPose?: YogaPose | null
): AutoPoseRecognitionResult {
  const isVisible = checkFullBodyVisibility(landmarks, 0.35, true);
  if (!isVisible || !poses || poses.length === 0) {
    return {
      detectedCandidate: null,
      topCandidates: [],
      isConfident: false,
      divergenceNotice: null
    };
  }

  const candidates = scanPoseLibrary(landmarks, poses);
  const top = candidates[0];

  // A pose is confidently recognized if it scores >= 68% match
  const isConfident = !!(top && top.matchPercentage >= 68);

  let divergenceNotice: string | null = null;

  // Cross-Pose Divergence Check:
  // If user selected a specific pose, but is clearly performing a different pose with high confidence
  if (selectedPose && top && top.pose.id !== selectedPose.id) {
    const selectedCandidate = candidates.find(c => c.pose.id === selectedPose.id);
    const selectedScore = selectedCandidate ? selectedCandidate.matchPercentage : 0;

    // If the other pose is much higher than the selected target pose
    if (top.matchPercentage >= 72 && top.matchPercentage - selectedScore >= 18) {
      const transitionCue =
        TRANSITION_CUES[top.pose.id]?.[selectedPose.id] ||
        `To do ${selectedPose.name}: Step into position focusing on ${selectedPose.targetAreas.slice(0, 2).join(' and ')}.`;

      divergenceNotice = `You appear to be in ${top.pose.name} instead of ${selectedPose.name}. ${transitionCue}`;
    }
  }

  return {
    detectedCandidate: isConfident ? top : null,
    topCandidates: candidates.slice(0, 3),
    isConfident,
    divergenceNotice
  };
}
