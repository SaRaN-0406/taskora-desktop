import { YogaPose } from '../types';

export const WORKOUT_AND_BREATHING_ACTIVITIES: YogaPose[] = [
  // ================= WORKOUT & PHYSICAL EXERCISES =================
  {
    id: 'squats',
    name: 'Bodyweight Squats',
    sanskritName: 'Lower Body Strength',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
    description: 'Lower your hips back and down as if sitting into a chair, keeping your chest upright and knees aligned over toes.',
    safetyNote: 'Keep heels planted on the floor and prevent knees from caving inward.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 8.0,
    repRule: {
      joint: 'leftKnee',
      mirrorJoint: 'rightKnee',
      triggerMode: 'below',
      targetAngle: 105,
      resetAngle: 155,
      targetReps: 15,
      sets: 3,
      restSeconds: 20,
      cueDown: 'Lower your hips until your knees bend past 105 degrees.',
      cueUp: 'Drive through your heels and stand up tall to complete the rep.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 45,
        maxAngle: 90,
        weight: 25,
        correctionMessageBelow: 'Keep your chest lifted and torso more upright.',
        correctionMessageAbove: 'Maintain a natural slight forward hinge.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 70,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Avoid dropping too deep if knees feel strained.',
        correctionMessageAbove: 'Bend your knees deeper into the squat.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 70,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Avoid dropping too deep if knees feel strained.',
        correctionMessageAbove: 'Bend your knees deeper into the squat.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      }
    }
  },
  {
    id: 'pushups',
    name: 'Push-Ups',
    sanskritName: 'Upper Body & Core Push',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'intermediate',
    targetAreas: ['Chest', 'Triceps', 'Shoulders', 'Core'],
    description: 'From a strong plank position, bend your elbows to lower your chest toward the floor, then press back up with a straight spine.',
    safetyNote: 'Engage your core so your lower back does not sag. Place knees down for an easier modification.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 8.5,
    repRule: {
      joint: 'leftElbow',
      mirrorJoint: 'rightElbow',
      triggerMode: 'below',
      targetAngle: 100,
      resetAngle: 155,
      targetReps: 12,
      sets: 3,
      restSeconds: 25,
      cueDown: 'Lower your chest until your elbows bend to 90 degrees.',
      cueUp: 'Press firmly through your palms until arms are extended.'
    },
    jointRules: {
      leftElbow: {
        joint: 'leftElbow',
        minAngle: 70,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Keep elbows tucked at 45 degrees.',
        correctionMessageAbove: 'Lower deeper by bending your elbows.',
        connectedLimbs: [['left_shoulder', 'left_elbow'], ['left_elbow', 'left_wrist']]
      },
      rightElbow: {
        joint: 'rightElbow',
        minAngle: 70,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Keep elbows tucked at 45 degrees.',
        correctionMessageAbove: 'Lower deeper by bending your elbows.',
        connectedLimbs: [['right_shoulder', 'right_elbow'], ['right_elbow', 'right_wrist']]
      },
      torso: {
        joint: 'torso',
        minAngle: 0,
        maxAngle: 35,
        weight: 30,
        correctionMessageBelow: 'Keep your body in one straight plank line.',
        correctionMessageAbove: 'Lower your hips to keep your torso level.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'lunges',
    name: 'Alternating Lunges',
    sanskritName: 'Unilateral Leg Strength',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Quadriceps', 'Glutes', 'Balance', 'Hip Flexors'],
    description: 'Step forward or backward and lower until both knees form roughly 90-degree angles, then press back to standing.',
    safetyNote: 'Keep your front knee stacked above your ankle and your torso tall.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 7.5,
    repRule: {
      joint: 'leftKnee',
      mirrorJoint: 'rightKnee',
      triggerMode: 'below',
      targetAngle: 105,
      resetAngle: 155,
      targetReps: 12,
      sets: 3,
      restSeconds: 20,
      cueDown: 'Lower into a 90-degree lunge.',
      cueUp: 'Push off your front foot to return to standing.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 65,
        maxAngle: 90,
        weight: 30,
        correctionMessageBelow: 'Lift your chest and keep your spine vertical.',
        correctionMessageAbove: 'Keep your shoulders stacked over your hips.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 75,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Avoid letting your knee slam into the floor.',
        correctionMessageAbove: 'Bend your knee deeper into the lunge.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 75,
        maxAngle: 175,
        weight: 35,
        correctionMessageBelow: 'Avoid letting your knee slam into the floor.',
        correctionMessageAbove: 'Bend your knee deeper into the lunge.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      }
    }
  },
  {
    id: 'jumping_jacks',
    name: 'Jumping Jacks',
    sanskritName: 'Full-Body Cardio',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Cardio', 'Shoulders', 'Calves', 'Full Body'],
    description: 'Jump your feet out wide while sweeping both arms overhead, then return to standing with arms at your sides.',
    safetyNote: 'Land softly on the balls of your feet with slightly bent knees.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 10.0,
    repRule: {
      joint: 'leftArmElevation',
      mirrorJoint: 'rightArmElevation',
      triggerMode: 'above',
      targetAngle: 135,
      resetAngle: 50,
      targetReps: 20,
      sets: 3,
      restSeconds: 15,
      cueDown: 'Sweep your arms all the way overhead.',
      cueUp: 'Bring arms back down to your sides to finish the rep.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 30,
        correctionMessageBelow: 'Keep your torso upright while jumping.',
        correctionMessageAbove: 'Stay tall through your spine.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 140,
        maxAngle: 180,
        weight: 35,
        correctionMessageBelow: 'Keep knees soft but extended on landings.',
        correctionMessageAbove: 'Avoid locking your knees.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 140,
        maxAngle: 180,
        weight: 35,
        correctionMessageBelow: 'Keep knees soft but extended on landings.',
        correctionMessageAbove: 'Avoid locking your knees.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      }
    }
  },
  {
    id: 'glute_bridges',
    name: 'Glute Bridges',
    sanskritName: 'Posterior Chain Activation',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Glutes', 'Hamstrings', 'Lower Back', 'Core'],
    description: 'Lie on your back with knees bent, squeeze your glutes to lift your hips until torso and thighs align, then lower with control.',
    safetyNote: 'Avoid hyperextending your lower back at the top; squeeze glutes instead.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 5.5,
    repRule: {
      joint: 'leftHip',
      mirrorJoint: 'rightHip',
      triggerMode: 'above',
      targetAngle: 155,
      resetAngle: 115,
      targetReps: 15,
      sets: 3,
      restSeconds: 20,
      cueDown: 'Lift your hips up until shoulders, hips, and knees align.',
      cueUp: 'Lower your hips slowly toward the mat.'
    },
    jointRules: {
      leftHip: {
        joint: 'leftHip',
        minAngle: 90,
        maxAngle: 180,
        weight: 50,
        correctionMessageBelow: 'Drive your hips higher at the top of the bridge.',
        correctionMessageAbove: 'Keep your ribs tucked without overarching.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['left_hip', 'left_knee']]
      },
      rightHip: {
        joint: 'rightHip',
        minAngle: 90,
        maxAngle: 180,
        weight: 50,
        correctionMessageBelow: 'Drive your hips higher at the top of the bridge.',
        correctionMessageAbove: 'Keep your ribs tucked without overarching.',
        connectedLimbs: [['right_shoulder', 'right_hip'], ['right_hip', 'right_knee']]
      }
    }
  },
  {
    id: 'overhead_arm_press',
    name: 'Overhead Arm Raises',
    sanskritName: 'Shoulder Mobility & Press',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Shoulders', 'Upper Back', 'Arms', 'Posture'],
    description: 'Stand tall and press both arms from shoulder height straight overhead, then lower back to shoulder level with control.',
    safetyNote: 'Keep shoulders relaxed away from your ears and avoid arching your lower back.',
    defaultHoldTimeSeconds: 40,
    referenceImage: '',
    caloriesPerMinute: 5.0,
    repRule: {
      joint: 'leftArmElevation',
      mirrorJoint: 'rightArmElevation',
      triggerMode: 'above',
      targetAngle: 145,
      resetAngle: 70,
      targetReps: 15,
      sets: 3,
      restSeconds: 15,
      cueDown: 'Press both arms straight overhead.',
      cueUp: 'Lower your hands back to shoulder level.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 75,
        maxAngle: 90,
        weight: 40,
        correctionMessageBelow: 'Stand upright without leaning back.',
        correctionMessageAbove: 'Keep your core braced.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 160,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Stand tall with straight legs.',
        correctionMessageAbove: 'Keep knees soft, not locked.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 160,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Stand tall with straight legs.',
        correctionMessageAbove: 'Keep knees soft, not locked.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      }
    }
  },
  {
    id: 'high_knees',
    name: 'High Knees March',
    sanskritName: 'Cardio & Hip Flexor Drive',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Cardio', 'Hip Flexors', 'Core', 'Legs'],
    description: 'Drive one knee up toward hip height while keeping your chest tall, alternating legs at a brisk, controlled pace.',
    safetyNote: 'Land softly and keep your core engaged so your back stays straight.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 9.5,
    repRule: {
      joint: 'leftHip',
      mirrorJoint: 'rightHip',
      triggerMode: 'below',
      targetAngle: 105,
      resetAngle: 155,
      targetReps: 20,
      sets: 3,
      restSeconds: 15,
      cueDown: 'Lift your knee up to hip height.',
      cueUp: 'Step your foot down and switch sides.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Stay upright—avoid leaning backward as you lift your knee.',
        correctionMessageAbove: 'Keep your chest lifted.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'lateral_raises',
    name: 'Lateral Arm Raises',
    sanskritName: 'Deltoid Endurance',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'beginner',
    targetAreas: ['Shoulders', 'Upper Back', 'Arms'],
    description: 'Raise both arms out to the sides until parallel to the floor (T-shape), pause briefly, and lower smoothly.',
    safetyNote: 'Keep a slight bend in the elbows and avoid shrugging your shoulders.',
    defaultHoldTimeSeconds: 40,
    referenceImage: '',
    caloriesPerMinute: 4.8,
    repRule: {
      joint: 'leftShoulder',
      mirrorJoint: 'rightShoulder',
      triggerMode: 'above',
      targetAngle: 80,
      resetAngle: 30,
      targetReps: 15,
      sets: 3,
      restSeconds: 15,
      cueDown: 'Raise your arms out to shoulder height.',
      cueUp: 'Lower your arms slowly back to your sides.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 75,
        maxAngle: 90,
        weight: 40,
        correctionMessageBelow: 'Stand tall without swinging your torso.',
        correctionMessageAbove: 'Keep spine aligned.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftElbow: {
        joint: 'leftElbow',
        minAngle: 145,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Keep your arms mostly extended with a soft elbow.',
        correctionMessageAbove: 'Maintain control.',
        connectedLimbs: [['left_shoulder', 'left_elbow'], ['left_elbow', 'left_wrist']]
      },
      rightElbow: {
        joint: 'rightElbow',
        minAngle: 145,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Keep your arms mostly extended with a soft elbow.',
        correctionMessageAbove: 'Maintain control.',
        connectedLimbs: [['right_shoulder', 'right_elbow'], ['right_elbow', 'right_wrist']]
      }
    }
  },
  {
    id: 'side_lunges',
    name: 'Side Lunges',
    sanskritName: 'Lateral Hip & Adductor Strength',
    category: 'workout',
    trackingMode: 'reps',
    difficulty: 'intermediate',
    targetAreas: ['Inner Thighs', 'Glutes', 'Quads', 'Hips'],
    description: 'Step wide to one side, bend that knee while keeping the opposite leg straight, then push back to center.',
    safetyNote: 'Keep both feet pointing forward and push your hips back as you lunge.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 7.0,
    repRule: {
      joint: 'leftKnee',
      mirrorJoint: 'rightKnee',
      triggerMode: 'below',
      targetAngle: 110,
      resetAngle: 155,
      targetReps: 12,
      sets: 3,
      restSeconds: 20,
      cueDown: 'Shift hips back and bend into your lunging knee.',
      cueUp: 'Push off strongly back to standing center.'
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 50,
        maxAngle: 90,
        weight: 40,
        correctionMessageBelow: 'Lift your chest up during the side lunge.',
        correctionMessageAbove: 'Keep spine neutral.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 80,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Keep knees aligned over toes.',
        correctionMessageAbove: 'Bend deeper on the working leg.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 80,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Keep knees aligned over toes.',
        correctionMessageAbove: 'Bend deeper on the working leg.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      }
    }
  },
  {
    id: 'wall_sit',
    name: 'Wall Sit',
    sanskritName: 'Isometric Quad Endurance',
    category: 'workout',
    trackingMode: 'hold',
    difficulty: 'beginner',
    targetAreas: ['Quadriceps', 'Glutes', 'Calves', 'Mental Grit'],
    description: 'Slide your back down a wall until your thighs are parallel to the floor and knees form a 90-degree angle, then hold steady.',
    safetyNote: 'Keep your lower back pressed against the wall and knees stacked over ankles.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 6.0,
    jointRules: {
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 80,
        maxAngle: 110,
        weight: 35,
        correctionMessageBelow: 'Slide slightly higher so knees are at 90 degrees.',
        correctionMessageAbove: 'Sink lower until thighs are parallel to the floor.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      },
      rightKnee: {
        joint: 'rightKnee',
        minAngle: 80,
        maxAngle: 110,
        weight: 35,
        correctionMessageBelow: 'Slide slightly higher so knees are at 90 degrees.',
        correctionMessageAbove: 'Sink lower until thighs are parallel to the floor.',
        connectedLimbs: [['right_hip', 'right_knee'], ['right_knee', 'right_ankle']]
      },
      torso: {
        joint: 'torso',
        minAngle: 75,
        maxAngle: 90,
        weight: 30,
        correctionMessageBelow: 'Keep your back flat and upright against the wall.',
        correctionMessageAbove: 'Stay upright.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'forearm_plank',
    name: 'Forearm Plank Hold',
    sanskritName: 'Isometric Core Stability',
    category: 'workout',
    trackingMode: 'hold',
    difficulty: 'intermediate',
    targetAreas: ['Core', 'Abs', 'Shoulders', 'Lower Back'],
    description: 'Balance on your forearms and toes with your body forming a straight, rigid line from head to heels.',
    safetyNote: 'Do not let your hips pike up or sag down; keep your neck neutral.',
    defaultHoldTimeSeconds: 45,
    referenceImage: '',
    caloriesPerMinute: 5.5,
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 0,
        maxAngle: 25,
        weight: 40,
        correctionMessageBelow: 'Keep your torso horizontal and engaged.',
        correctionMessageAbove: 'Lower your hips to form a straight line.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftElbow: {
        joint: 'leftElbow',
        minAngle: 75,
        maxAngle: 110,
        weight: 30,
        correctionMessageBelow: 'Open your left forearm angle to 90 degrees.',
        correctionMessageAbove: 'Stack your shoulders over your elbows.',
        connectedLimbs: [['left_shoulder', 'left_elbow'], ['left_elbow', 'left_wrist']]
      },
      leftKnee: {
        joint: 'leftKnee',
        minAngle: 160,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Straighten your legs and engage your quads.',
        correctionMessageAbove: 'Keep knees straight.',
        connectedLimbs: [['left_hip', 'left_knee'], ['left_knee', 'left_ankle']]
      }
    }
  },
  {
    id: 'superman_hold',
    name: 'Superman Back Hold',
    sanskritName: 'Posterior Chain & Spine Extension',
    category: 'workout',
    trackingMode: 'hold',
    difficulty: 'beginner',
    targetAreas: ['Lower Back', 'Glutes', 'Shoulders', 'Posture'],
    description: 'Lie face down, extend arms overhead, and gently lift your chest, arms, and legs off the mat simultaneously.',
    safetyNote: 'Look slightly down to keep your neck long and avoid straining.',
    defaultHoldTimeSeconds: 30,
    referenceImage: '',
    caloriesPerMinute: 4.5,
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 5,
        maxAngle: 35,
        weight: 40,
        correctionMessageBelow: 'Lift your chest slightly higher off the mat.',
        correctionMessageAbove: 'Avoid over-arching your lower back.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      },
      leftHip: {
        joint: 'leftHip',
        minAngle: 150,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Extend your legs straight back and lift slightly.',
        correctionMessageAbove: 'Keep hips grounded on the mat.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['left_hip', 'left_knee']]
      },
      rightHip: {
        joint: 'rightHip',
        minAngle: 150,
        maxAngle: 180,
        weight: 30,
        correctionMessageBelow: 'Extend your legs straight back and lift slightly.',
        correctionMessageAbove: 'Keep hips grounded on the mat.',
        connectedLimbs: [['right_shoulder', 'right_hip'], ['right_hip', 'right_knee']]
      }
    }
  },

  // ================= GUIDED BREATHING & PRANAYAMA =================
  {
    id: 'box_breathing',
    name: 'Box Breathing',
    sanskritName: 'Sama Vritti (4-4-4-4)',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Focus', 'Stress Relief', 'Nervous System', 'Lungs'],
    description: 'Equal-ratio four-part breathing used to calm the nervous system and sharpen mental clarity: Inhale 4s, Hold 4s, Exhale 4s, Hold 4s.',
    safetyNote: 'Breathe gently through your nose without straining or forcing your lungs.',
    defaultHoldTimeSeconds: 96,
    referenceImage: '',
    caloriesPerMinute: 1.5,
    breathingPattern: {
      inhaleSec: 4,
      holdInSec: 4,
      exhaleSec: 4,
      holdOutSec: 4,
      cycles: 6
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Sit tall with an upright spine for deeper lung expansion.',
        correctionMessageAbove: 'Keep your shoulders relaxed.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'breathing_4_7_8',
    name: '4-7-8 Relaxing Breath',
    sanskritName: 'Deep Calming Cadence',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Sleep Prep', 'Anxiety Relief', 'Heart Rate'],
    description: 'Inhale quietly for 4 seconds, hold gently for 7 seconds, and exhale slowly with control for 8 seconds.',
    safetyNote: 'Stop if you feel lightheaded and return to normal breathing.',
    defaultHoldTimeSeconds: 76,
    referenceImage: '',
    caloriesPerMinute: 1.3,
    breathingPattern: {
      inhaleSec: 4,
      holdInSec: 7,
      exhaleSec: 8,
      holdOutSec: 0,
      cycles: 4
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Sit comfortably upright with relaxed shoulders.',
        correctionMessageAbove: 'Keep your spine tall.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'diaphragmatic_breathing',
    name: 'Deep Belly Breathing',
    sanskritName: 'Diaphragmatic Pranayama (4-2-6)',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Diaphragm', 'Relaxation', 'Oxygenation'],
    description: 'Expand your belly smoothly on a 4-second inhale, pause 2 seconds, and release tension on a long 6-second exhale.',
    safetyNote: 'Let your shoulders stay still while your abdomen expands and softens.',
    defaultHoldTimeSeconds: 72,
    referenceImage: '',
    caloriesPerMinute: 1.4,
    breathingPattern: {
      inhaleSec: 4,
      holdInSec: 2,
      exhaleSec: 6,
      holdOutSec: 0,
      cycles: 6
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Lengthen your spine to give your diaphragm space.',
        correctionMessageAbove: 'Relax your shoulders.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'anulom_vilom',
    name: 'Alternate Nostril Breathing',
    sanskritName: 'Anulom Vilom / Nadi Shodhana',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Balance', 'Mindfulness', 'Respiratory Control'],
    description: 'Gently alternate nostrils between inhales and exhales following a balanced 4-2-6-2 rhythm to harmonize left and right energy.',
    safetyNote: 'Never force the breath; keep each inhale and exhale smooth and quiet.',
    defaultHoldTimeSeconds: 84,
    referenceImage: '',
    caloriesPerMinute: 1.5,
    breathingPattern: {
      inhaleSec: 4,
      holdInSec: 2,
      exhaleSec: 6,
      holdOutSec: 2,
      cycles: 6
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Sit upright with your head centered.',
        correctionMessageAbove: 'Relax your jaw and shoulders.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'energizing_breath',
    name: 'Morning Energizing Breath',
    sanskritName: 'Rhythmic Vitality Breath (3-1-3)',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Energy', 'Alertness', 'Warm-Up'],
    description: 'Crisp, rhythmic 3-second inhales and 3-second exhales with a brief 1-second top pause to wake up body and mind.',
    safetyNote: 'Keep the breath comfortable and steady; pause if dizzy.',
    defaultHoldTimeSeconds: 56,
    referenceImage: '',
    caloriesPerMinute: 1.8,
    breathingPattern: {
      inhaleSec: 3,
      holdInSec: 1,
      exhaleSec: 3,
      holdOutSec: 0,
      cycles: 8
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Sit or stand tall with an open chest.',
        correctionMessageAbove: 'Relax your shoulders down.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  },
  {
    id: 'recovery_breath',
    name: 'Post-Workout Recovery Breath',
    sanskritName: 'Down-Regulation Cadence (4-0-8)',
    category: 'breathing',
    trackingMode: 'breathing',
    difficulty: 'beginner',
    targetAreas: ['Heart Rate Recovery', 'Cooldown', 'Calm'],
    description: 'Double-length 8-second exhale after a 4-second inhale to rapidly lower heart rate and shift into recovery mode.',
    safetyNote: 'Exhale through pursed lips or nose smoothly without straining.',
    defaultHoldTimeSeconds: 72,
    referenceImage: '',
    caloriesPerMinute: 1.4,
    breathingPattern: {
      inhaleSec: 4,
      holdInSec: 0,
      exhaleSec: 8,
      holdOutSec: 0,
      cycles: 6
    },
    jointRules: {
      torso: {
        joint: 'torso',
        minAngle: 70,
        maxAngle: 90,
        weight: 100,
        correctionMessageBelow: 'Keep your chest open so you can breathe deeply.',
        correctionMessageAbove: 'Relax your neck and shoulders.',
        connectedLimbs: [['left_shoulder', 'left_hip'], ['right_shoulder', 'right_hip']]
      }
    }
  }
];
