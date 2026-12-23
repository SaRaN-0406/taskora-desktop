import { Landmark } from './angleCalculator';

export interface NormalizedPoseEmbedding {
  vector: number[];
  torsoScale: number;
  centerPelvis: { x: number; y: number; z: number };
}

/**
 * Normalizes 33 MediaPipe landmarks for scale and translation invariance.
 * Includes full 17 anatomical keypoints + hand fingertips and feet for precise hand and leg position recognition.
 */
export function extractNormalizedPoseEmbedding(landmarks: Landmark[]): NormalizedPoseEmbedding | null {
  if (!landmarks || landmarks.length < 25) return null;

  const leftHip = landmarks[23] || { x: 0.45, y: 0.55, z: 0 };
  const rightHip = landmarks[24] || { x: 0.55, y: 0.55, z: 0 };
  const leftShoulder = landmarks[11] || { x: 0.43, y: 0.32, z: 0 };
  const rightShoulder = landmarks[12] || { x: 0.57, y: 0.32, z: 0 };

  const centerPelvis = {
    x: (leftHip.x + rightHip.x) / 2,
    y: (leftHip.y + rightHip.y) / 2,
    z: ((leftHip.z || 0) + (rightHip.z || 0)) / 2
  };

  const centerShoulders = {
    x: (leftShoulder.x + rightShoulder.x) / 2,
    y: (leftShoulder.y + rightShoulder.y) / 2,
    z: ((leftShoulder.z || 0) + (rightShoulder.z || 0)) / 2
  };

  const dx = centerShoulders.x - centerPelvis.x;
  const dy = centerShoulders.y - centerPelvis.y;
  const dz = centerShoulders.z - centerPelvis.z;
  let torsoScale = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (torsoScale < 0.01) torsoScale = 1.0;

  const vector: number[] = [];

  // Expanded 19 keypoints: Head (0, 2, 5), Arms & Hands (11, 12, 13, 14, 15, 16, 19, 20), Legs & Feet (23, 24, 25, 26, 27, 28, 31, 32)
  const KEY_LANDMARKS = [0, 2, 5, 11, 12, 13, 14, 15, 16, 19, 20, 23, 24, 25, 26, 27, 28, 31, 32];

  for (const idx of KEY_LANDMARKS) {
    const lm = landmarks[idx];
    if (!lm) {
      vector.push(0, 0, 0);
      continue;
    }
    const nx = (lm.x - centerPelvis.x) / torsoScale;
    const ny = (lm.y - centerPelvis.y) / torsoScale;
    const nz = ((lm.z || 0) - centerPelvis.z) / torsoScale;
    vector.push(nx, ny, nz);
  }

  return {
    vector,
    torsoScale,
    centerPelvis
  };
}

export function computeEmbeddingCosineSimilarity(v1: number[], v2: number[]): number {
  if (!v1 || !v2 || v1.length !== v2.length || v1.length === 0) return 0;

  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  for (let i = 0; i < v1.length; i++) {
    dotProduct += v1[i] * v2[i];
    norm1 += v1[i] * v1[i];
    norm2 += v2[i] * v2[i];
  }

  if (norm1 === 0 || norm2 === 0) return 0;

  const sim = dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
  const percentage = Math.max(0, Math.min(100, Math.round(((sim + 1) / 2) * 100)));
  return percentage;
}

export function computeEmbeddingEuclideanSimilarity(v1: number[], v2: number[]): number {
  if (!v1 || !v2 || v1.length !== v2.length || v1.length === 0) return 0;

  let sumSquareDiff = 0;
  for (let i = 0; i < v1.length; i++) {
    const diff = v1[i] - v2[i];
    sumSquareDiff += diff * diff;
  }

  const dist = Math.sqrt(sumSquareDiff / (v1.length / 3));
  const score = Math.max(0, Math.min(100, Math.round((1 - dist / 1.8) * 100)));
  return score;
}

// MediaPipe left/right landmark index pairs for horizontal mirroring
const MIRROR_INDEX_PAIRS: [number, number][] = [
  [1, 4], [2, 5], [3, 6], [7, 8], [9, 10],
  [11, 12], [13, 14], [15, 16], [17, 18], [19, 20], [21, 22],
  [23, 24], [25, 26], [27, 28], [29, 30], [31, 32]
];

/**
 * Returns a horizontally mirrored copy of MediaPipe landmarks (flipped x + swapped left/right joints).
 * Enables accurate spatial embedding comparison for asymmetric poses performed on either side.
 */
export function getMirroredLandmarks(landmarks: Landmark[]): Landmark[] {
  const mirrored = landmarks.map(lm => ({
    ...lm,
    x: 1 - lm.x
  }));
  for (const [leftIdx, rightIdx] of MIRROR_INDEX_PAIRS) {
    if (leftIdx < mirrored.length && rightIdx < mirrored.length) {
      const tmp = mirrored[leftIdx];
      mirrored[leftIdx] = mirrored[rightIdx];
      mirrored[rightIdx] = tmp;
    }
  }
  return mirrored;
}

/**
 * Computes the best spatial embedding score across both normal and left/right mirrored orientations.
 */
export function computeBestSpatialSimilarity(
  landmarks: Landmark[],
  centroidVector: number[]
): number {
  const stdEmb = extractNormalizedPoseEmbedding(landmarks);
  if (!stdEmb) return 0;

  const stdCos = computeEmbeddingCosineSimilarity(stdEmb.vector, centroidVector);
  const stdEuc = computeEmbeddingEuclideanSimilarity(stdEmb.vector, centroidVector);
  const stdScore = Math.round(stdCos * 0.6 + stdEuc * 0.4);

  const mirroredEmb = extractNormalizedPoseEmbedding(getMirroredLandmarks(landmarks));
  if (!mirroredEmb) return stdScore;

  const mirCos = computeEmbeddingCosineSimilarity(mirroredEmb.vector, centroidVector);
  const mirEuc = computeEmbeddingEuclideanSimilarity(mirroredEmb.vector, centroidVector);
  const mirScore = Math.round(mirCos * 0.6 + mirEuc * 0.4);

  return Math.max(stdScore, mirScore);
}
