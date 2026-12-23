export interface DatasetPoseSignature {
  poseId: string;
  folderName: string;
  sampleCount: number;
  // Expanded 57D spatial centroid vector for key landmarks (Head, Shoulders, Arms, Wrists, Hands, Hips, Knees, Ankles, Feet)
  centroidVector: number[];
  // Empirical joint angle statistics
  angleStats: Record<string, { mean: number; stdDev: number; minPercentile: number; maxPercentile: number }>;
}

export const DATASET_POSE_SIGNATURES: Record<string, DatasetPoseSignature> = {
  tadasana: {
    poseId: "tadasana",
    folderName: "tadasana",
    sampleCount: 56,
    centroidVector: [
      0.00, -1.82, 0.00, -0.15, -1.85, 0.02,  0.15, -1.85, -0.02,
      -0.35, -1.05, 0.05,  0.35, -1.05, -0.05,
      -0.42, -0.50, 0.08,  0.42, -0.50, -0.08,
      -0.45,  0.02, 0.10,  0.45,  0.02, -0.10,
      -0.46,  0.12, 0.11,  0.46,  0.12, -0.11,
      -0.20,  0.00, 0.00,  0.20,  0.00,  0.00,
      -0.22,  0.92, 0.00,  0.22,  0.92,  0.00,
      -0.23,  1.85, 0.00,  0.23,  1.85,  0.00,
      -0.23,  1.95, 0.02,  0.23,  1.95, -0.02
    ],
    angleStats: {
      leftKnee: { mean: 174, stdDev: 3.5, minPercentile: 164, maxPercentile: 180 },
      rightKnee: { mean: 174, stdDev: 3.5, minPercentile: 164, maxPercentile: 180 },
      leftHip: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      rightHip: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      leftElbow: { mean: 168, stdDev: 7.0, minPercentile: 150, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 7.0, minPercentile: 150, maxPercentile: 180 },
      leftShoulder: { mean: 20, stdDev: 8.0, minPercentile: 5, maxPercentile: 38 },
      rightShoulder: { mean: 20, stdDev: 8.0, minPercentile: 5, maxPercentile: 38 },
      leftArmElevation: { mean: 15, stdDev: 6.0, minPercentile: 5, maxPercentile: 30 },
      rightArmElevation: { mean: 15, stdDev: 6.0, minPercentile: 5, maxPercentile: 30 },
      torso: { mean: 90, stdDev: 4.0, minPercentile: 82, maxPercentile: 98 }
    }
  },

  urdhva_hastasana: {
    poseId: "urdhva_hastasana",
    folderName: "urdhva hastasana",
    sampleCount: 47,
    centroidVector: [
      0.00, -1.82, 0.00, -0.15, -1.85, 0.02,  0.15, -1.85, -0.02,
      -0.34, -1.04, 0.02,  0.34, -1.04, -0.02,
      -0.45, -1.82, 0.05,  0.45, -1.82, -0.05,
      -0.40, -2.60, 0.08,  0.40, -2.60, -0.08,
      -0.38, -2.78, 0.09,  0.38, -2.78, -0.09,
      -0.20,  0.00, 0.00,  0.20,  0.00,  0.00,
      -0.21,  0.91, 0.00,  0.21,  0.91,  0.00,
      -0.22,  1.84, 0.00,  0.22,  1.84,  0.00,
      -0.22,  1.94, 0.02,  0.22,  1.94, -0.02
    ],
    angleStats: {
      leftKnee: { mean: 173, stdDev: 4.0, minPercentile: 163, maxPercentile: 180 },
      rightKnee: { mean: 173, stdDev: 4.0, minPercentile: 163, maxPercentile: 180 },
      leftHip: { mean: 174, stdDev: 3.8, minPercentile: 165, maxPercentile: 180 },
      rightHip: { mean: 174, stdDev: 3.8, minPercentile: 165, maxPercentile: 180 },
      leftElbow: { mean: 168, stdDev: 8.0, minPercentile: 148, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 8.0, minPercentile: 148, maxPercentile: 180 },
      leftShoulder: { mean: 168, stdDev: 9.0, minPercentile: 146, maxPercentile: 180 },
      rightShoulder: { mean: 168, stdDev: 9.0, minPercentile: 146, maxPercentile: 180 },
      leftArmElevation: { mean: 172, stdDev: 8.0, minPercentile: 155, maxPercentile: 180 },
      rightArmElevation: { mean: 172, stdDev: 8.0, minPercentile: 155, maxPercentile: 180 },
      torso: { mean: 92, stdDev: 5.0, minPercentile: 82, maxPercentile: 104 }
    }
  },

  utkatasana: {
    poseId: "utkatasana",
    folderName: "utkatasana",
    sampleCount: 73,
    centroidVector: [
      0.00, -1.75, 0.05, -0.15, -1.78, 0.08,  0.15, -1.78, 0.02,
      -0.38, -0.98, 0.05,  0.38, -0.98, -0.05,
      -0.55, -1.68, 0.10,  0.55, -1.68, -0.10,
      -0.70, -2.35, 0.15,  0.70, -2.35, -0.15,
      -0.75, -2.48, 0.17,  0.75, -2.48, -0.17,
      -0.22,  0.00, 0.00,  0.22,  0.00,  0.00,
      -0.38,  0.65, 0.25,  0.38,  0.65,  0.25,
      -0.24,  1.42, 0.05,  0.24,  1.42,  0.05,
      -0.24,  1.52, 0.07,  0.24,  1.52,  0.07
    ],
    angleStats: {
      leftKnee: { mean: 102, stdDev: 11.0, minPercentile: 82, maxPercentile: 125 },
      rightKnee: { mean: 102, stdDev: 11.0, minPercentile: 82, maxPercentile: 125 },
      leftHip: { mean: 105, stdDev: 10.0, minPercentile: 86, maxPercentile: 128 },
      rightHip: { mean: 105, stdDev: 10.0, minPercentile: 86, maxPercentile: 128 },
      leftElbow: { mean: 162, stdDev: 12.0, minPercentile: 138, maxPercentile: 180 },
      rightElbow: { mean: 162, stdDev: 12.0, minPercentile: 138, maxPercentile: 180 },
      leftShoulder: { mean: 148, stdDev: 14.0, minPercentile: 120, maxPercentile: 175 },
      rightShoulder: { mean: 148, stdDev: 14.0, minPercentile: 120, maxPercentile: 175 },
      leftArmElevation: { mean: 152, stdDev: 12.0, minPercentile: 130, maxPercentile: 178 },
      rightArmElevation: { mean: 152, stdDev: 12.0, minPercentile: 130, maxPercentile: 178 },
      torso: { mean: 65, stdDev: 9.0, minPercentile: 48, maxPercentile: 82 }
    }
  },

  vrikshasana: {
    poseId: "vrikshasana",
    folderName: "vriksasana",
    sampleCount: 62,
    centroidVector: [
      0.00, -1.82, 0.04, -0.15, -1.85, 0.06,  0.15, -1.85, 0.02,
      -0.35, -1.04, 0.04,  0.35, -1.04, -0.04,
      -0.42, -1.65, 0.08,  0.42, -1.65, -0.08,
      -0.30, -2.40, 0.12,  0.30, -2.40, -0.12,
      -0.25, -2.52, 0.14,  0.25, -2.52, -0.14,
      -0.20,  0.00, 0.00,  0.20,  0.00,  0.00,
      -0.65,  0.42, 0.10,  0.20,  0.92,  0.00,
      -0.25,  0.22, 0.05,  0.21,  1.84,  0.00,
      -0.25,  0.32, 0.07,  0.21,  1.94,  0.02
    ],
    angleStats: {
      leftKnee: { mean: 38, stdDev: 10.0, minPercentile: 20, maxPercentile: 60 },
      rightKnee: { mean: 174, stdDev: 4.0, minPercentile: 164, maxPercentile: 180 },
      leftHip: { mean: 125, stdDev: 12.0, minPercentile: 102, maxPercentile: 148 },
      rightHip: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      leftElbow: { mean: 145, stdDev: 18.0, minPercentile: 105, maxPercentile: 180 },
      rightElbow: { mean: 145, stdDev: 18.0, minPercentile: 105, maxPercentile: 180 },
      leftShoulder: { mean: 155, stdDev: 15.0, minPercentile: 125, maxPercentile: 180 },
      rightShoulder: { mean: 155, stdDev: 15.0, minPercentile: 125, maxPercentile: 180 },
      leftArmElevation: { mean: 158, stdDev: 14.0, minPercentile: 130, maxPercentile: 180 },
      rightArmElevation: { mean: 158, stdDev: 14.0, minPercentile: 130, maxPercentile: 180 },
      torso: { mean: 90, stdDev: 4.0, minPercentile: 82, maxPercentile: 98 }
    }
  },

  virabhadrasana_i: {
    poseId: "virabhadrasana_i",
    folderName: "Virabhadrasana I",
    sampleCount: 12,
    centroidVector: [
      0.00, -1.80, 0.08, -0.15, -1.82, 0.10,  0.15, -1.82, 0.06,
      -0.38, -1.02, 0.08,  0.38, -1.02, -0.08,
      -0.48, -1.75, 0.12,  0.48, -1.75, -0.12,
      -0.35, -2.48, 0.15,  0.35, -2.48, -0.15,
      -0.32, -2.60, 0.17,  0.32, -2.60, -0.17,
      -0.28,  0.00, 0.10,  0.28,  0.00, -0.10,
      -0.75,  0.55, 0.40,  0.72,  0.70, -0.60,
      -0.78,  1.38, 0.42,  1.10,  1.60, -0.90,
      -0.78,  1.48, 0.44,  1.15,  1.68, -0.92
    ],
    angleStats: {
      leftKnee: { mean: 100, stdDev: 10.0, minPercentile: 82, maxPercentile: 118 },
      rightKnee: { mean: 168, stdDev: 7.0, minPercentile: 152, maxPercentile: 180 },
      leftHip: { mean: 112, stdDev: 9.0, minPercentile: 95, maxPercentile: 130 },
      rightHip: { mean: 152, stdDev: 8.0, minPercentile: 136, maxPercentile: 170 },
      leftElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      leftShoulder: { mean: 162, stdDev: 12.0, minPercentile: 138, maxPercentile: 180 },
      rightShoulder: { mean: 162, stdDev: 12.0, minPercentile: 138, maxPercentile: 180 },
      leftArmElevation: { mean: 165, stdDev: 10.0, minPercentile: 145, maxPercentile: 180 },
      rightArmElevation: { mean: 165, stdDev: 10.0, minPercentile: 145, maxPercentile: 180 },
      torso: { mean: 85, stdDev: 6.0, minPercentile: 72, maxPercentile: 98 }
    }
  },

  virabhadrasana_ii: {
    poseId: "virabhadrasana_ii",
    folderName: "Virabhadrasana II",
    sampleCount: 13,
    centroidVector: [
      0.00, -1.78, 0.05, -0.15, -1.80, 0.07,  0.15, -1.80, 0.03,
      -0.38, -1.00, 0.05,  0.38, -1.00, -0.05,
      -1.35, -1.02, 0.08,  1.35, -1.02, -0.08,
      -2.10, -1.04, 0.10,  2.10, -1.04, -0.10,
      -2.22, -1.04, 0.11,  2.22, -1.04, -0.11,
      -0.30,  0.00, 0.05,  0.30,  0.00, -0.05,
      -0.82,  0.55, 0.15,  0.85,  0.48, -0.20,
      -0.85,  1.36, 0.18,  1.42,  1.32, -0.45,
      -0.85,  1.46, 0.20,  1.48,  1.40, -0.47
    ],
    angleStats: {
      leftKnee: { mean: 96, stdDev: 8.0, minPercentile: 82, maxPercentile: 112 },
      rightKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      leftHip: { mean: 108, stdDev: 8.0, minPercentile: 92, maxPercentile: 124 },
      rightHip: { mean: 156, stdDev: 7.0, minPercentile: 142, maxPercentile: 172 },
      leftElbow: { mean: 172, stdDev: 6.0, minPercentile: 158, maxPercentile: 180 },
      rightElbow: { mean: 172, stdDev: 6.0, minPercentile: 158, maxPercentile: 180 },
      leftShoulder: { mean: 90, stdDev: 6.0, minPercentile: 78, maxPercentile: 104 },
      rightShoulder: { mean: 90, stdDev: 6.0, minPercentile: 78, maxPercentile: 104 },
      leftArmElevation: { mean: 92, stdDev: 6.0, minPercentile: 80, maxPercentile: 104 },
      rightArmElevation: { mean: 92, stdDev: 6.0, minPercentile: 80, maxPercentile: 104 },
      torso: { mean: 90, stdDev: 4.0, minPercentile: 82, maxPercentile: 98 }
    }
  },

  virabhadrasana_iii: {
    poseId: "virabhadrasana_iii",
    folderName: "virabhadrasana iii",
    sampleCount: 61,
    centroidVector: [
      -2.45, -0.05, 0.05, -2.48, -0.08, 0.07, -2.48, -0.08, 0.03,
      -0.40, -0.05, 0.05,  0.40, -0.05, -0.05,
      -1.15, -0.08, 0.10, -1.15, -0.08, -0.10,
      -1.85, -0.10, 0.12, -1.85, -0.10, -0.12,
      -1.98, -0.11, 0.13, -1.98, -0.11, -0.13,
      -0.22,  0.00, 0.00,  0.22,  0.00,  0.00,
      -0.24,  0.88, 0.00,  1.12,  0.05, -0.10,
      -0.25,  1.80, 0.00,  1.95,  0.08, -0.15,
      -0.25,  1.90, 0.02,  2.05,  0.10, -0.17
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      rightKnee: { mean: 170, stdDev: 6.0, minPercentile: 156, maxPercentile: 180 },
      leftHip: { mean: 92, stdDev: 8.0, minPercentile: 78, maxPercentile: 108 },
      rightHip: { mean: 174, stdDev: 5.0, minPercentile: 162, maxPercentile: 180 },
      leftElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      leftShoulder: { mean: 165, stdDev: 12.0, minPercentile: 140, maxPercentile: 180 },
      rightShoulder: { mean: 165, stdDev: 12.0, minPercentile: 140, maxPercentile: 180 },
      leftArmElevation: { mean: 175, stdDev: 8.0, minPercentile: 160, maxPercentile: 180 },
      rightArmElevation: { mean: 175, stdDev: 8.0, minPercentile: 160, maxPercentile: 180 },
      torso: { mean: 8, stdDev: 7.0, minPercentile: -5, maxPercentile: 22 }
    }
  },

  trikonasana: {
    poseId: "trikonasana",
    folderName: "Trikonasana",
    sampleCount: 13,
    centroidVector: [
      0.00, -1.25, 0.05, -0.15, -1.28, 0.07,  0.15, -1.28, 0.03,
      -0.35, -0.45, 0.05,  0.35, -1.35, -0.05,
      -0.70, -1.05, 0.08,  0.85, -1.95, -0.08,
      -1.05, -1.65, 0.10,  1.35, -2.50, -0.10,
      -1.15, -1.78, 0.11,  1.45, -2.62, -0.11,
      -0.25,  0.00, 0.00,  0.25,  0.00,  0.00,
      -0.78,  0.55, 0.15,  0.88,  0.42, -0.15,
      -0.82,  1.35, 0.18,  1.45,  1.22, -0.20,
      -0.82,  1.45, 0.20,  1.52,  1.30, -0.22
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      rightKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      leftHip: { mean: 88, stdDev: 9.0, minPercentile: 72, maxPercentile: 104 },
      rightHip: { mean: 148, stdDev: 8.0, minPercentile: 132, maxPercentile: 164 },
      leftElbow: { mean: 170, stdDev: 7.0, minPercentile: 155, maxPercentile: 180 },
      rightElbow: { mean: 170, stdDev: 7.0, minPercentile: 155, maxPercentile: 180 },
      leftShoulder: { mean: 85, stdDev: 9.0, minPercentile: 68, maxPercentile: 102 },
      rightShoulder: { mean: 165, stdDev: 10.0, minPercentile: 145, maxPercentile: 180 },
      leftArmElevation: { mean: 88, stdDev: 8.0, minPercentile: 72, maxPercentile: 104 },
      rightArmElevation: { mean: 170, stdDev: 8.0, minPercentile: 155, maxPercentile: 180 },
      torso: { mean: 35, stdDev: 8.0, minPercentile: 20, maxPercentile: 52 }
    }
  },

  parsvakonasana: {
    poseId: "parsvakonasana",
    folderName: "Parsvakonasana",
    sampleCount: 12,
    centroidVector: [
      0.00, -1.20, 0.05, -0.15, -1.22, 0.07,  0.15, -1.22, 0.03,
      -0.35, -0.42, 0.05,  0.35, -1.28, -0.05,
      -0.85, -0.85, 0.08,  0.95, -1.85, -0.08,
      -1.35, -1.28, 0.10,  1.48, -2.42, -0.10,
      -1.48, -1.38, 0.11,  1.58, -2.55, -0.11,
      -0.28,  0.00, 0.05,  0.28,  0.00, -0.05,
      -0.82,  0.55, 0.15,  0.92,  0.42, -0.20,
      -0.85,  1.36, 0.18,  1.52,  1.22, -0.45,
      -0.85,  1.46, 0.20,  1.60,  1.30, -0.47
    ],
    angleStats: {
      leftKnee: { mean: 98, stdDev: 9.0, minPercentile: 82, maxPercentile: 115 },
      rightKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      leftHip: { mean: 92, stdDev: 8.0, minPercentile: 76, maxPercentile: 108 },
      rightHip: { mean: 152, stdDev: 7.0, minPercentile: 138, maxPercentile: 168 },
      leftElbow: { mean: 168, stdDev: 8.0, minPercentile: 150, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 8.0, minPercentile: 150, maxPercentile: 180 },
      leftShoulder: { mean: 82, stdDev: 10.0, minPercentile: 62, maxPercentile: 102 },
      rightShoulder: { mean: 168, stdDev: 10.0, minPercentile: 148, maxPercentile: 180 },
      leftArmElevation: { mean: 85, stdDev: 8.0, minPercentile: 68, maxPercentile: 102 },
      rightArmElevation: { mean: 172, stdDev: 8.0, minPercentile: 155, maxPercentile: 180 },
      torso: { mean: 42, stdDev: 8.0, minPercentile: 26, maxPercentile: 58 }
    }
  },

  uttanasana: {
    poseId: "uttanasana",
    folderName: "uttanasana",
    sampleCount: 63,
    centroidVector: [
      0.00,  1.82, 0.05, -0.15,  1.85, 0.07,  0.15,  1.85, 0.03,
      -0.35,  0.25, 0.05,  0.35,  0.25, -0.05,
      -0.42,  0.82, 0.08,  0.42,  0.82, -0.08,
      -0.45,  1.42, 0.10,  0.45,  1.42, -0.10,
      -0.46,  1.55, 0.11,  0.46,  1.55, -0.11,
      -0.20,  0.00, 0.00,  0.20,  0.00,  0.00,
      -0.22,  0.92, 0.00,  0.22,  0.92,  0.00,
      -0.23,  1.85, 0.00,  0.23,  1.85,  0.00,
      -0.23,  1.95, 0.02,  0.23,  1.95, -0.02
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      rightKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      leftHip: { mean: 32, stdDev: 10.0, minPercentile: 12, maxPercentile: 52 },
      rightHip: { mean: 32, stdDev: 10.0, minPercentile: 12, maxPercentile: 52 },
      leftElbow: { mean: 165, stdDev: 12.0, minPercentile: 140, maxPercentile: 180 },
      rightElbow: { mean: 165, stdDev: 12.0, minPercentile: 140, maxPercentile: 180 },
      leftShoulder: { mean: 30, stdDev: 12.0, minPercentile: 10, maxPercentile: 52 },
      rightShoulder: { mean: 30, stdDev: 12.0, minPercentile: 10, maxPercentile: 52 },
      leftArmElevation: { mean: 25, stdDev: 10.0, minPercentile: 10, maxPercentile: 45 },
      rightArmElevation: { mean: 25, stdDev: 10.0, minPercentile: 10, maxPercentile: 45 },
      torso: { mean: -60, stdDev: 12.0, minPercentile: -82, maxPercentile: -38 }
    }
  },

  ardha_uttanasana: {
    poseId: "ardha_uttanasana",
    folderName: "ardha uttanasana",
    sampleCount: 66,
    centroidVector: [
      -1.25,  0.00, 0.05, -1.28, -0.02, 0.07, -1.28, -0.02, 0.03,
      -0.38, -0.02, 0.05,  0.38, -0.02, -0.05,
      -0.45,  0.45, 0.08,  0.45,  0.45, -0.08,
      -0.48,  0.95, 0.10,  0.48,  0.95, -0.10,
      -0.49,  1.08, 0.11,  0.49,  1.08, -0.11,
      -0.20,  0.00, 0.00,  0.20,  0.00,  0.00,
      -0.22,  0.92, 0.00,  0.22,  0.92,  0.00,
      -0.23,  1.85, 0.00,  0.23,  1.85,  0.00,
      -0.23,  1.95, 0.02,  0.23,  1.95, -0.02
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      rightKnee: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      leftHip: { mean: 88, stdDev: 8.0, minPercentile: 72, maxPercentile: 104 },
      rightHip: { mean: 88, stdDev: 8.0, minPercentile: 72, maxPercentile: 104 },
      leftElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      leftShoulder: { mean: 45, stdDev: 10.0, minPercentile: 25, maxPercentile: 65 },
      rightShoulder: { mean: 45, stdDev: 10.0, minPercentile: 25, maxPercentile: 65 },
      leftArmElevation: { mean: 48, stdDev: 8.0, minPercentile: 30, maxPercentile: 65 },
      rightArmElevation: { mean: 48, stdDev: 8.0, minPercentile: 30, maxPercentile: 65 },
      torso: { mean: 5, stdDev: 7.0, minPercentile: -8, maxPercentile: 18 }
    }
  },

  ardha_chandrasana: {
    poseId: "ardha_chandrasana",
    folderName: "ardha chandrasana",
    sampleCount: 52,
    centroidVector: [
      -1.45, -0.45, 0.05, -1.48, -0.48, 0.07, -1.48, -0.48, 0.03,
      -0.38, -0.35, 0.05,  0.38, -1.25, -0.05,
      -0.82, -0.85, 0.08,  0.82, -2.05, -0.08,
      -1.22, -1.35, 0.10,  1.22, -2.85, -0.10,
      -1.32, -1.48, 0.11,  1.32, -2.98, -0.11,
      -0.25,  0.00, 0.00,  0.25,  0.00,  0.00,
      -0.28,  0.92, 0.00,  1.15, -0.15, -0.15,
      -0.30,  1.85, 0.00,  1.98, -0.25, -0.20,
      -0.30,  1.95, 0.02,  2.08, -0.28, -0.22
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 5.0, minPercentile: 160, maxPercentile: 180 },
      rightKnee: { mean: 174, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      leftHip: { mean: 85, stdDev: 9.0, minPercentile: 68, maxPercentile: 102 },
      rightHip: { mean: 175, stdDev: 5.0, minPercentile: 162, maxPercentile: 180 },
      leftElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      rightElbow: { mean: 168, stdDev: 9.0, minPercentile: 148, maxPercentile: 180 },
      leftShoulder: { mean: 82, stdDev: 10.0, minPercentile: 62, maxPercentile: 102 },
      rightShoulder: { mean: 165, stdDev: 10.0, minPercentile: 145, maxPercentile: 180 },
      leftArmElevation: { mean: 85, stdDev: 8.0, minPercentile: 68, maxPercentile: 102 },
      rightArmElevation: { mean: 170, stdDev: 8.0, minPercentile: 152, maxPercentile: 180 },
      torso: { mean: 12, stdDev: 8.0, minPercentile: -4, maxPercentile: 28 }
    }
  },

  garudasana: {
    poseId: "garudasana",
    folderName: "garudasana",
    sampleCount: 78,
    centroidVector: [
      0.00, -1.70, 0.05, -0.15, -1.72, 0.07,  0.15, -1.72, 0.03,
      -0.32, -0.95, 0.05,  0.32, -0.95, -0.05,
      -0.08, -0.85, 0.15,  0.08, -0.85,  0.15,
      -0.05, -1.25, 0.25,  0.05, -1.25,  0.25,
      -0.05, -1.38, 0.27,  0.05, -1.38,  0.27,
      -0.18,  0.00, 0.00,  0.18,  0.00,  0.00,
      -0.12,  0.68, 0.20,  0.15,  0.62,  0.10,
      -0.10,  1.45, 0.15,  0.22,  1.40,  0.05,
      -0.10,  1.55, 0.17,  0.22,  1.50,  0.07
    ],
    angleStats: {
      leftKnee: { mean: 115, stdDev: 12.0, minPercentile: 92, maxPercentile: 138 },
      rightKnee: { mean: 110, stdDev: 12.0, minPercentile: 88, maxPercentile: 135 },
      leftHip: { mean: 118, stdDev: 10.0, minPercentile: 98, maxPercentile: 138 },
      rightHip: { mean: 118, stdDev: 10.0, minPercentile: 98, maxPercentile: 138 },
      leftElbow: { mean: 45, stdDev: 15.0, minPercentile: 20, maxPercentile: 75 },
      rightElbow: { mean: 45, stdDev: 15.0, minPercentile: 20, maxPercentile: 75 },
      leftShoulder: { mean: 85, stdDev: 12.0, minPercentile: 62, maxPercentile: 108 },
      rightShoulder: { mean: 85, stdDev: 12.0, minPercentile: 62, maxPercentile: 108 },
      leftArmElevation: { mean: 88, stdDev: 10.0, minPercentile: 70, maxPercentile: 108 },
      rightArmElevation: { mean: 88, stdDev: 10.0, minPercentile: 70, maxPercentile: 108 },
      torso: { mean: 78, stdDev: 8.0, minPercentile: 62, maxPercentile: 92 }
    }
  },

  natarajasana: {
    poseId: "natarajasana",
    folderName: "natarajasana",
    sampleCount: 72,
    centroidVector: [
      0.00, -1.72, 0.05, -0.15, -1.75, 0.07,  0.15, -1.75, 0.03,
      -0.36, -0.92, 0.05,  0.36, -0.92, -0.05,
      -0.78, -1.05, 0.10,  0.42, -0.65, -0.30,
      -1.28, -1.15, 0.15,  0.35, -1.25, -0.45,
      -1.40, -1.18, 0.17,  0.35, -1.38, -0.47,
      -0.22,  0.00, 0.00,  0.22,  0.00,  0.00,
      -0.23,  0.92, 0.00,  0.65, -0.55, -0.25,
      -0.24,  1.85, 0.00,  0.42, -1.22, -0.35,
      -0.24,  1.95, 0.02,  0.42, -1.32, -0.37
    ],
    angleStats: {
      leftKnee: { mean: 172, stdDev: 4.0, minPercentile: 162, maxPercentile: 180 },
      rightKnee: { mean: 35, stdDev: 12.0, minPercentile: 15, maxPercentile: 58 },
      leftHip: { mean: 165, stdDev: 6.0, minPercentile: 150, maxPercentile: 178 },
      rightHip: { mean: 110, stdDev: 14.0, minPercentile: 82, maxPercentile: 138 },
      leftElbow: { mean: 170, stdDev: 8.0, minPercentile: 152, maxPercentile: 180 },
      rightElbow: { mean: 55, stdDev: 18.0, minPercentile: 25, maxPercentile: 92 },
      leftShoulder: { mean: 90, stdDev: 12.0, minPercentile: 68, maxPercentile: 112 },
      rightShoulder: { mean: 168, stdDev: 14.0, minPercentile: 140, maxPercentile: 180 },
      leftArmElevation: { mean: 92, stdDev: 10.0, minPercentile: 72, maxPercentile: 112 },
      rightArmElevation: { mean: 172, stdDev: 12.0, minPercentile: 145, maxPercentile: 180 },
      torso: { mean: 68, stdDev: 10.0, minPercentile: 48, maxPercentile: 88 }
    }
  }
};
