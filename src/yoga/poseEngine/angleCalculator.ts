/**
 * MediaPipe Pose Landmark Indices:
 * 0: nose, 11: left_shoulder, 12: right_shoulder
 * 13: left_elbow, 14: right_elbow, 15: left_wrist, 16: right_wrist
 * 19: left_index, 20: right_index
 * 23: left_hip, 24: right_hip, 25: left_knee, 26: right_knee
 * 27: left_ankle, 28: right_ankle, 31: left_foot_index, 32: right_foot_index
 */

export interface Landmark {
  x: number;
  y: number;
  z?: number;
  visibility?: number;
}

export const LANDMARK_INDEX = {
  NOSE: 0,
  LEFT_EYE: 2,
  RIGHT_EYE: 5,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_INDEX: 19,
  RIGHT_INDEX: 20,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32
};

/**
 * Calculates 3-point angle in degrees formed by (A -> B -> C) at vertex point B.
 * Returns angle in degrees [0, 180].
 */
export function calculateAngle(a: Landmark, b: Landmark, c: Landmark): number {
  if (!a || !b || !c) return 0;

  const radians =
    Math.atan2(c.y - b.y, c.x - b.x) -
    Math.atan2(a.y - b.y, a.x - b.x);

  let angle = Math.abs((radians * 180.0) / Math.PI);
  if (angle > 180.0) {
    angle = 360.0 - angle;
  }
  return Math.round(angle);
}

/**
 * Calculates vertical angle (inclination against horizontal plane) for torso or limb.
 */
export function calculateVerticalAngle(top: Landmark, bottom: Landmark): number {
  if (!top || !bottom) return 0;
  const dy = Math.abs(bottom.y - top.y);
  const dx = Math.abs(bottom.x - top.x);
  const radians = Math.atan2(dy, dx);
  return Math.round((radians * 180.0) / Math.PI);
}

/**
 * Checks whether the essential full-body landmarks are sufficiently visible in frame.
 * Adaptive threshold allows seated and floor poses to be recognized even when ankles/feet are tucked.
 */
export function checkFullBodyVisibility(landmarks: Landmark[], minVisibility = 0.25, isFloorOrSeated = false): boolean {
  if (!landmarks || landmarks.length < 25) return false;

  const coreIndices = [
    LANDMARK_INDEX.LEFT_SHOULDER,
    LANDMARK_INDEX.RIGHT_SHOULDER,
    LANDMARK_INDEX.LEFT_HIP,
    LANDMARK_INDEX.RIGHT_HIP,
  ];

  let coreVisible = 0;
  for (const idx of coreIndices) {
    const lm = landmarks[idx];
    if (lm && (lm.visibility === undefined || lm.visibility >= minVisibility)) {
      coreVisible++;
    }
  }

  // Core torso (shoulders & hips) must have at least 3 visible points
  if (coreVisible < 3) return false;

  if (isFloorOrSeated) {
    const limbIndices = [
      LANDMARK_INDEX.LEFT_KNEE,
      LANDMARK_INDEX.RIGHT_KNEE,
      LANDMARK_INDEX.LEFT_ELBOW,
      LANDMARK_INDEX.RIGHT_ELBOW
    ];
    let limbVisible = 0;
    for (const idx of limbIndices) {
      const lm = landmarks[idx];
      if (lm && (lm.visibility === undefined || lm.visibility >= minVisibility)) {
        limbVisible++;
      }
    }
    return limbVisible >= 2;
  }

  const requiredIndices = [
    LANDMARK_INDEX.LEFT_SHOULDER,
    LANDMARK_INDEX.RIGHT_SHOULDER,
    LANDMARK_INDEX.LEFT_HIP,
    LANDMARK_INDEX.RIGHT_HIP,
    LANDMARK_INDEX.LEFT_KNEE,
    LANDMARK_INDEX.RIGHT_KNEE,
    LANDMARK_INDEX.LEFT_ANKLE,
    LANDMARK_INDEX.RIGHT_ANKLE
  ];

  let visibleCount = 0;
  for (const idx of requiredIndices) {
    const lm = landmarks[idx];
    if (lm && (lm.visibility === undefined || lm.visibility >= minVisibility)) {
      visibleCount++;
    }
  }

  return visibleCount >= 4;
}

/**
 * Returns a mirrored copy of joint angles swapping left and right limbs.
 */
export function getMirroredJointAngles(angles: Record<string, number | null>): Record<string, number | null> {
  return {
    leftElbow: angles.rightElbow ?? null,
    rightElbow: angles.leftElbow ?? null,
    leftShoulder: angles.rightShoulder ?? null,
    rightShoulder: angles.leftShoulder ?? null,
    leftKnee: angles.rightKnee ?? null,
    rightKnee: angles.leftKnee ?? null,
    leftHip: angles.rightHip ?? null,
    rightHip: angles.leftHip ?? null,
    leftArmElevation: angles.rightArmElevation ?? null,
    rightArmElevation: angles.leftArmElevation ?? null,
    torso: angles.torso ?? null,
    handDistanceRatio: angles.handDistanceRatio ?? null,
    legStanceRatio: angles.legStanceRatio ?? null
  };
}

/**
 * Extracts all computed angles and spatial position metrics for major joints, arms, hands, and legs.
 */
export function extractJointAngles(landmarks: Landmark[]): Record<string, number | null> {
  if (!landmarks || landmarks.length < 29) {
    return {};
  }

  const getLm = (idx: number) => landmarks[idx];

  const ls = getLm(LANDMARK_INDEX.LEFT_SHOULDER);
  const rs = getLm(LANDMARK_INDEX.RIGHT_SHOULDER);
  const le = getLm(LANDMARK_INDEX.LEFT_ELBOW);
  const re = getLm(LANDMARK_INDEX.RIGHT_ELBOW);
  const lw = getLm(LANDMARK_INDEX.LEFT_WRIST);
  const rw = getLm(LANDMARK_INDEX.RIGHT_WRIST);
  const lh = getLm(LANDMARK_INDEX.LEFT_HIP);
  const rh = getLm(LANDMARK_INDEX.RIGHT_HIP);
  const lk = getLm(LANDMARK_INDEX.LEFT_KNEE);
  const rk = getLm(LANDMARK_INDEX.RIGHT_KNEE);
  const la = getLm(LANDMARK_INDEX.LEFT_ANKLE);
  const ra = getLm(LANDMARK_INDEX.RIGHT_ANKLE);

  const angles: Record<string, number | null> = {};

  // Elbow angles (Shoulder -> Elbow -> Wrist)
  if (ls && le && lw) angles.leftElbow = calculateAngle(ls, le, lw);
  if (rs && re && rw) angles.rightElbow = calculateAngle(rs, re, rw);

  // Shoulder angles (Hip -> Shoulder -> Elbow)
  if (lh && ls && le) angles.leftShoulder = calculateAngle(lh, ls, le);
  if (rh && rs && re) angles.rightShoulder = calculateAngle(rh, rs, re);

  // Knee angles (Hip -> Knee -> Ankle)
  if (lh && lk && la) angles.leftKnee = calculateAngle(lh, lk, la);
  if (rh && rk && ra) angles.rightKnee = calculateAngle(rh, rk, ra);

  // Hip angles (Shoulder -> Hip -> Knee)
  if (ls && lh && lk) angles.leftHip = calculateAngle(ls, lh, lk);
  if (rs && rh && rk) angles.rightHip = calculateAngle(rs, rh, rk);

  // Arm Elevation Angles (Hip -> Shoulder -> Wrist) for precise overhead/horizontal arm detection
  if (lh && ls && lw) angles.leftArmElevation = calculateAngle(lh, ls, lw);
  if (rh && rs && rw) angles.rightArmElevation = calculateAngle(rh, rs, rw);

  // Hand Position Distance Ratio (relative to shoulder width)
  if (lw && rw && ls && rs) {
    const handDist = Math.sqrt(Math.pow(lw.x - rw.x, 2) + Math.pow(lw.y - rw.y, 2));
    const shoulderDist = Math.sqrt(Math.pow(ls.x - rs.x, 2) + Math.pow(ls.y - rs.y, 2)) || 1;
    angles.handDistanceRatio = Math.round((handDist / shoulderDist) * 100);
  }

  // Leg Stance Width Ratio (relative to hip width)
  if (la && ra && lh && rh) {
    const legDist = Math.sqrt(Math.pow(la.x - ra.x, 2) + Math.pow(la.y - ra.y, 2));
    const hipDist = Math.sqrt(Math.pow(lh.x - rh.x, 2) + Math.pow(lh.y - rh.y, 2)) || 1;
    angles.legStanceRatio = Math.round((legDist / hipDist) * 100);
  }

  // Torso inclination (average shoulder to average hip angle relative to horizontal)
  if (ls && rs && lh && rh) {
    const midShoulder: Landmark = { x: (ls.x + rs.x) / 2, y: (ls.y + rs.y) / 2 };
    const midHip: Landmark = { x: (lh.x + rh.x) / 2, y: (lh.y + rh.y) / 2 };
    angles.torso = calculateVerticalAngle(midShoulder, midHip);
  }

  return angles;
}
