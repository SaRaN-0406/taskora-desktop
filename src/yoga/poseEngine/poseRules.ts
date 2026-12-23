import { YogaPose } from '../types';

export const YOGA_POSES_DATABASE: YogaPose[] = [
  {
    "id": "tadasana",
    "name": "Mountain Pose",
    "sanskritName": "Tadasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Thighs",
      "Ankles",
      "Posture"
    ],
    "description": "The foundational standing posture that teaches grounding, alignment, and mindful breathing.",
    "safetyNote": "Distribute weight evenly across the four corners of both feet. Do not lock your knees.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/tadasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten your left knee without hyperextending.",
        "correctionMessageAbove": "Avoid locking your left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten your right knee without hyperextending.",
        "correctionMessageAbove": "Avoid locking your right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Stand up straight and open your left hip crease.",
        "correctionMessageAbove": "Keep your pelvis neutral and avoid leaning back.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Stand up straight and open your right hip crease.",
        "correctionMessageAbove": "Keep your pelvis neutral and avoid leaning back.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Relax and extend your left arm naturally alongside your body.",
        "correctionMessageAbove": "Keep your left arm extended without stiffness.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Relax and extend your right arm naturally alongside your body.",
        "correctionMessageAbove": "Keep your right arm extended without stiffness.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 10,
        "correctionMessageBelow": "Keep your spine vertical and crown lifted.",
        "correctionMessageAbove": "Keep your torso upright and shoulders aligned.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "urdhva_hastasana",
    "name": "Upward Salute",
    "sanskritName": "Urdhva Hastasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Shoulders",
      "Armpits",
      "Abdomen",
      "Spine"
    ],
    "description": "An expansive upward stretch that lengthens the entire front body and opens the chest.",
    "safetyNote": "Keep shoulders relaxed away from the ears. Avoid overarching the lower back.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/urdhva_hastasana.png",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Raise your left arm fully overhead.",
        "correctionMessageAbove": "Keep your left arm straight upwards.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Raise your right arm fully overhead.",
        "correctionMessageAbove": "Keep your right arm straight upwards.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend your left elbow straight toward the ceiling.",
        "correctionMessageAbove": "Keep your left elbow straight.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend your right elbow straight toward the ceiling.",
        "correctionMessageAbove": "Keep your right elbow straight.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Keep your left leg straight and grounded.",
        "correctionMessageAbove": "Do not lock your left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Keep your right leg straight and grounded.",
        "correctionMessageAbove": "Do not lock your right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "uttanasana",
    "name": "Standing Forward Bend",
    "sanskritName": "Uttanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Hips"
    ],
    "description": "A deep forward fold that stretches the back body and calms the nervous system.",
    "safetyNote": "Hinge from the hip joints rather than rounding the lower back. Micro-bend knees if hamstrings are tight.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/uttanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 80,
        "weight": 35,
        "correctionMessageBelow": "Fold deeper from your left hip crease.",
        "correctionMessageAbove": "Hinge forward more at your hips toward your thighs.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 80,
        "weight": 35,
        "correctionMessageBelow": "Fold deeper from your right hip crease.",
        "correctionMessageAbove": "Hinge forward more at your hips toward your thighs.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten your left leg gently while hinging.",
        "correctionMessageAbove": "Keep a slight micro-softness in the left knee.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten your right leg gently while hinging.",
        "correctionMessageAbove": "Keep a slight micro-softness in the right knee.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_uttanasana",
    "name": "Half Forward Bend",
    "sanskritName": "Ardha Uttanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Upper Back",
      "Spine",
      "Hamstrings"
    ],
    "description": "A flat-back extension halfway up from a forward bend, promoting a long axial spine.",
    "safetyNote": "Keep the gaze slightly forward on the floor to maintain a neutral neck.",
    "defaultHoldTimeSeconds": 25,
    "referenceImage": "./poses/ardha_uttanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 80,
        "maxAngle": 105,
        "weight": 40,
        "correctionMessageBelow": "Lift your chest higher to create a flat table-top back.",
        "correctionMessageAbove": "Hinge down to a 90-degree angle with your torso parallel to the ground.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 80,
        "maxAngle": 105,
        "weight": 40,
        "correctionMessageBelow": "Lift your chest higher to create a flat table-top back.",
        "correctionMessageAbove": "Hinge down to a 90-degree angle with your torso parallel to the ground.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Lengthen your left leg.",
        "correctionMessageAbove": "Do not lock your left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Lengthen your right leg.",
        "correctionMessageAbove": "Do not lock your right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "utkatasana",
    "name": "Chair Pose",
    "sanskritName": "Utkatasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Quadriceps",
      "Glutes",
      "Ankles",
      "Shoulders"
    ],
    "description": "A powerful standing squat that builds core and leg strength.",
    "safetyNote": "Keep knees behind the toes and weight centered over heels. Keep lower back long.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/utkatasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 90,
        "maxAngle": 135,
        "weight": 25,
        "correctionMessageBelow": "Do not squat past 90 degrees.",
        "correctionMessageAbove": "Sink your hips lower into the chair squat.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 90,
        "maxAngle": 135,
        "weight": 25,
        "correctionMessageBelow": "Do not squat past 90 degrees.",
        "correctionMessageAbove": "Sink your hips lower into the chair squat.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 85,
        "maxAngle": 130,
        "weight": 25,
        "correctionMessageBelow": "Open your chest more.",
        "correctionMessageAbove": "Hinge your hips back as if sitting into an imaginary chair.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 135,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Raise your arms alongside your ears.",
        "correctionMessageAbove": "Keep your arms extended upward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "vrikshasana",
    "name": "Tree Pose",
    "sanskritName": "Vrikshasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Balance",
      "Ankles",
      "Groin",
      "Core"
    ],
    "description": "A classic single-leg balance pose cultivating focus, equilibrium, and pelvic stability.",
    "safetyNote": "Place the lifted foot on the inner calf or thigh—never directly on the knee joint.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/vrikshasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 35,
        "correctionMessageBelow": "Keep your standing left leg strong and straight.",
        "correctionMessageAbove": "Avoid hyper-extending the standing knee.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 35,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Open your right knee out to the side.",
        "correctionMessageAbove": "Bend your right knee more and place foot against inner thigh or calf.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Keep your spine vertical and center your balance.",
        "correctionMessageAbove": "Avoid leaning sideways over your standing foot.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "virabhadrasana_i",
    "name": "Warrior I",
    "sanskritName": "Virabhadrasana I",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quadriceps",
      "Hip Flexors",
      "Chest",
      "Shoulders"
    ],
    "description": "A dynamic lunge with arms reaching high, squaring the hips toward the front edge of the mat.",
    "safetyNote": "Ensure the front knee stays directly over the front ankle and does not cave inward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/virabhadrasana_i.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Do not let front knee collapse past 90 degrees.",
        "correctionMessageAbove": "Bend your front knee deeper toward 90 degrees over your ankle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press through your back heel and straighten your back leg.",
        "correctionMessageAbove": "Keep your back leg firm and extended.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Lift both arms straight upward.",
        "correctionMessageAbove": "Keep your arms reaching to the sky.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Keep your torso upright over your pelvis.",
        "correctionMessageAbove": "Square your chest toward the front.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "virabhadrasana_ii",
    "name": "Warrior II",
    "sanskritName": "Virabhadrasana II",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Hamstrings",
      "Shoulders",
      "Stamina"
    ],
    "description": "A broad side-facing standing posture with arms outstretched parallel to the floor.",
    "safetyNote": "Track the front knee over the middle toes and keep the torso perpendicular to the floor.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/virabhadrasana_ii.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 115,
        "weight": 30,
        "correctionMessageBelow": "Open your front knee slightly outward; do not compress.",
        "correctionMessageAbove": "Bend your front knee deeper so thigh is nearly parallel to mat.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Ground your back outer foot and straighten the back knee.",
        "correctionMessageAbove": "Keep the back leg strong and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 105,
        "weight": 15,
        "correctionMessageBelow": "Raise your front arm level with shoulder height.",
        "correctionMessageAbove": "Lower your front arm to shoulder level parallel to the floor.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 80,
        "maxAngle": 105,
        "weight": 15,
        "correctionMessageBelow": "Raise your back arm level with shoulder height.",
        "correctionMessageAbove": "Lower your back arm to shoulder level parallel to the floor.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 85,
        "maxAngle": 90,
        "weight": 15,
        "correctionMessageBelow": "Stack your shoulders directly above your hips—do not lean forward.",
        "correctionMessageAbove": "Keep your spine vertical centered between both feet.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "virabhadrasana_iii",
    "name": "Warrior III",
    "sanskritName": "Virabhadrasana III",
    "difficulty": "advanced",
    "targetAreas": [
      "Core",
      "Glutes",
      "Hamstrings",
      "Balance"
    ],
    "description": "An aerial T-shape single leg balance with arms extended and back leg parallel to floor.",
    "safetyNote": "Level the hips toward the floor so the lifted hip does not roll open.",
    "defaultHoldTimeSeconds": 20,
    "referenceImage": "./poses/virabhadrasana_iii.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Keep your standing leg straight with a micro-soft knee.",
        "correctionMessageAbove": "Avoid locking standing knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 35,
        "correctionMessageBelow": "Lift your back leg higher until parallel to the floor.",
        "correctionMessageAbove": "Keep your back leg inline with your spine.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 25,
        "weight": 25,
        "correctionMessageBelow": "Lower your torso so it is parallel to the ground.",
        "correctionMessageAbove": "Lower your chest to horizontal T-shape position.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Reach your arms forward in line with your spine.",
        "correctionMessageAbove": "Extend arms straight forward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "trikonasana",
    "name": "Triangle Pose",
    "sanskritName": "Trikonasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Groin",
      "Hips",
      "Chest"
    ],
    "description": "A standing lateral bend creating stable triangular geometry through both legs and torso.",
    "safetyNote": "Lengthen both sides of the waist evenly. Avoid collapsing into the lower hand.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/trikonasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten your front left leg.",
        "correctionMessageAbove": "Do not hyperextend the front knee.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Keep your back leg straight and grounded.",
        "correctionMessageAbove": "Keep back leg stable.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Extend your top arm straight up toward the sky.",
        "correctionMessageAbove": "Keep your top arm in a vertical straight line with bottom arm.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 30,
        "maxAngle": 60,
        "weight": 25,
        "correctionMessageBelow": "Lengthen your spine sideways toward your front foot.",
        "correctionMessageAbove": "Do not bend too low if it collapses your chest forward.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "parsvakonasana",
    "name": "Extended Side Angle",
    "sanskritName": "Parsvakonasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quadriceps",
      "Obliques",
      "Groin",
      "Lungs"
    ],
    "description": "A long diagonal line of energy from the back outer heel through the outstretched upper fingertips.",
    "safetyNote": "Keep front thigh parallel to the floor without letting knee drift inward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/parsvakonasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 115,
        "weight": 30,
        "correctionMessageBelow": "Keep front knee above ankle at 90 degrees.",
        "correctionMessageAbove": "Bend front knee deeper toward 90 degrees.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten your back leg firmly.",
        "correctionMessageAbove": "Keep back leg fully engaged.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Reach top arm forward and overhead creating one long line.",
        "correctionMessageAbove": "Extend top arm past your ear.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 35,
        "maxAngle": 65,
        "weight": 20,
        "correctionMessageBelow": "Open chest toward the ceiling.",
        "correctionMessageAbove": "Lengthen the underside of your waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "garudasana",
    "name": "Eagle Pose",
    "sanskritName": "Garudasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Ankles",
      "Calves",
      "Thighs",
      "Upper Back"
    ],
    "description": "A winding single-leg balance pose intertwining the arms and legs to foster concentration and joint flexibility.",
    "safetyNote": "Keep hips square and avoid twisting the standing knee.",
    "defaultHoldTimeSeconds": 25,
    "referenceImage": "./poses/garudasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 100,
        "maxAngle": 145,
        "weight": 35,
        "correctionMessageBelow": "Do not sink too low on the standing knee.",
        "correctionMessageAbove": "Bend standing knee deeper and wrap legs snugly.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 75,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Lift your elbows to shoulder height.",
        "correctionMessageAbove": "Keep arms intertwined with elbows bent near 90 degrees.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Keep spine upright and chest lifted.",
        "correctionMessageAbove": "Avoid rounding forward excessively.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "natarajasana",
    "name": "Dancer Pose",
    "sanskritName": "Natarajasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Quadriceps",
      "Chest",
      "Shoulders",
      "Balance"
    ],
    "description": "A graceful backbend balancing on one foot while lifting and opening the heart and back leg.",
    "safetyNote": "Do not crunch the lower back; lift upward and backward evenly through the chest.",
    "defaultHoldTimeSeconds": 20,
    "referenceImage": "./poses/natarajasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten your standing leg.",
        "correctionMessageAbove": "Avoid hyperextending standing knee.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 40,
        "maxAngle": 85,
        "weight": 30,
        "correctionMessageBelow": "Kick your back foot higher into your hand.",
        "correctionMessageAbove": "Bend lifted knee and kick upward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 135,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Reach your front arm forward and slightly up.",
        "correctionMessageAbove": "Extend front arm actively.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 40,
        "maxAngle": 75,
        "weight": 20,
        "correctionMessageBelow": "Lift chest as you hinge forward.",
        "correctionMessageAbove": "Keep heart elevated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_chandrasana",
    "name": "Half Moon Pose",
    "sanskritName": "Ardha Chandrasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Outer Hips",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "An open-hip balance balancing on one foot and fingertip with the other leg hovering parallel.",
    "safetyNote": "Stack the top hip directly over the bottom hip. Look down for better stability.",
    "defaultHoldTimeSeconds": 25,
    "referenceImage": "./poses/ardha_chandrasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten standing leg.",
        "correctionMessageAbove": "Keep standing leg stable.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 35,
        "correctionMessageBelow": "Lift top leg parallel to floor and flex foot.",
        "correctionMessageAbove": "Keep lifted leg in line with torso.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Extend top arm straight up toward sky.",
        "correctionMessageAbove": "Keep arms vertically aligned.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 30,
        "weight": 20,
        "correctionMessageBelow": "Torso should be parallel to mat.",
        "correctionMessageAbove": "Open chest sideways.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "adho_mukha_svanasana",
    "name": "Downward-Facing Dog",
    "sanskritName": "Adho Mukha Svanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Shoulders",
      "Spine"
    ],
    "description": "An inverted V-shape posture that elongates the spine, opens shoulders, and strengthens arms.",
    "safetyNote": "Press firmly into knuckles to protect wrists. Bend knees slightly if hamstrings are tight.",
    "defaultHoldTimeSeconds": 45,
    "referenceImage": "./poses/adho_mukha_svanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 55,
        "maxAngle": 85,
        "weight": 30,
        "correctionMessageBelow": "Lift sitting bones high toward ceiling to form an inverted V.",
        "correctionMessageAbove": "Send hips back and up to form an apex angle.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press chest back toward thighs and open shoulders.",
        "correctionMessageAbove": "Keep shoulders open and active.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Keep left arm straight and press through palms.",
        "correctionMessageAbove": "Avoid hyper-locking left elbow.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 155,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten legs gently while keeping spine long.",
        "correctionMessageAbove": "Keep legs extended without hyperextension.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "bhujangasana",
    "name": "Cobra Pose",
    "sanskritName": "Bhujangasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Chest",
      "Lungs",
      "Shoulders"
    ],
    "description": "A gentle prone backbend that expands the chest and strengthens spinal extensor muscles.",
    "safetyNote": "Keep elbows hugged into the ribs; do not crunch neck or lower back.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/bhujangasana.png",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 110,
        "maxAngle": 160,
        "weight": 35,
        "correctionMessageBelow": "Keep elbows slightly bent and tucked into ribs.",
        "correctionMessageAbove": "Do not lock out elbows; keep a soft bend.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 145,
        "maxAngle": 175,
        "weight": 35,
        "correctionMessageBelow": "Press pelvis firmly into the mat as chest lifts.",
        "correctionMessageAbove": "Lift heart higher while grounding thighs.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 30,
        "maxAngle": 65,
        "weight": 30,
        "correctionMessageBelow": "Lift upper chest away from mat.",
        "correctionMessageAbove": "Keep shoulders pulled down away from ears.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "balasana",
    "name": "Child's Pose",
    "sanskritName": "Balasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Lower Back",
      "Hips",
      "Ankles",
      "Relaxation"
    ],
    "description": "A restorative resting posture that gently stretches hips, thighs, and ankles while relieving fatigue.",
    "safetyNote": "Widen knees if you need more room for your torso and breathing.",
    "defaultHoldTimeSeconds": 60,
    "referenceImage": "./poses/balasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 25,
        "maxAngle": 60,
        "weight": 40,
        "correctionMessageBelow": "Fold hips back onto heels comfortably.",
        "correctionMessageAbove": "Sit hips down toward your heels.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 20,
        "maxAngle": 55,
        "weight": 40,
        "correctionMessageBelow": "Rest belly between or on top of thighs.",
        "correctionMessageAbove": "Fold torso forward toward the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Extend arms forward along the mat.",
        "correctionMessageAbove": "Relax arms and shoulders completely.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "phalakasana",
    "name": "Plank Pose",
    "sanskritName": "Phalakasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Core",
      "Shoulders",
      "Wrists",
      "Spine"
    ],
    "description": "An essential full-body isometric hold that builds arm, shoulder, and core endurance.",
    "safetyNote": "Do not allow the hips to sag or hike up high. Keep core firmly engaged.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/phalakasana.png",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your arms and press away from the mat.",
        "correctionMessageAbove": "Keep elbows strong without locking.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 35,
        "correctionMessageBelow": "Do not sag hips down; lift core into a straight line.",
        "correctionMessageAbove": "Do not pike hips into the air; keep straight.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Straighten knees and push back through heels.",
        "correctionMessageAbove": "Keep legs straight and active.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 5,
        "maxAngle": 25,
        "weight": 20,
        "correctionMessageBelow": "Align crown, shoulders, hips, and heels in one straight plane.",
        "correctionMessageAbove": "Lower hips to form a flat plank line.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "chaturanga_dandasana",
    "name": "Four-Limbed Staff Pose",
    "sanskritName": "Chaturanga Dandasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Triceps",
      "Shoulders",
      "Core",
      "Wrists"
    ],
    "description": "A low hover above the mat with elbows bent at 90 degrees hugged closely along the ribcage.",
    "safetyNote": "Do not let shoulders dip below elbow level to avoid excess strain on the rotator cuff.",
    "defaultHoldTimeSeconds": 15,
    "referenceImage": "./poses/chaturanga_dandasana.png",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 80,
        "maxAngle": 105,
        "weight": 40,
        "correctionMessageBelow": "Do not let shoulders dip lower than elbows.",
        "correctionMessageAbove": "Bend elbows to 90 degrees and hug them to your ribs.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Keep hips aligned with shoulders; engage your core.",
        "correctionMessageAbove": "Do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Keep legs straight and heels energized.",
        "correctionMessageAbove": "Keep legs engaged.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "setu_bandhasana",
    "name": "Bridge Pose",
    "sanskritName": "Setu Bandhasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Glutes",
      "Hamstrings",
      "Chest",
      "Spine"
    ],
    "description": "A supine backbend lifting the pelvis toward the ceiling to open the heart and front body.",
    "safetyNote": "Keep knees hip-width apart and avoid turning the head while in the backbend.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/setu_bandhasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep feet stacked underneath your knees.",
        "correctionMessageAbove": "Walk feet slightly closer to hips.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 145,
        "maxAngle": 180,
        "weight": 40,
        "correctionMessageBelow": "Press through heels to lift hips higher.",
        "correctionMessageAbove": "Engage glutes and open front of hips.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 25,
        "maxAngle": 55,
        "weight": 30,
        "correctionMessageBelow": "Lift chest toward chin while keeping neck neutral.",
        "correctionMessageAbove": "Broaden through collarbones.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "paschimottanasana",
    "name": "Seated Forward Bend",
    "sanskritName": "Paschimottanasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Spine",
      "Lower Back"
    ],
    "description": "A deep seated forward fold that stretches the entire back of the body from heels to neck.",
    "safetyNote": "Lengthen forward through the sternum rather than pulling down with rounded shoulders.",
    "defaultHoldTimeSeconds": 40,
    "referenceImage": "./poses/paschimottanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 25,
        "maxAngle": 70,
        "weight": 45,
        "correctionMessageBelow": "Fold deeper over extended legs.",
        "correctionMessageAbove": "Hinge forward from hips and lengthen spine over thighs.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 35,
        "correctionMessageBelow": "Keep legs extended straight with flexed feet.",
        "correctionMessageAbove": "Keep legs grounded on mat.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Reach forward toward your toes or shins.",
        "correctionMessageAbove": "Relax shoulders away from ears.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "baddha_konasana",
    "name": "Bound Angle Pose",
    "sanskritName": "Baddha Konasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Inner Thighs",
      "Groin",
      "Hips",
      "Lower Spine"
    ],
    "description": "A seated hip opener with the soles of the feet pressed together and knees relaxing outward.",
    "safetyNote": "Sit on a cushion if your lower back rounds; never force knees down.",
    "defaultHoldTimeSeconds": 45,
    "referenceImage": "./poses/baddha_konasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Bring soles of feet together and let knees open wide.",
        "correctionMessageAbove": "Relax inner groins and bend knees outward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Open right knee outwards gently.",
        "correctionMessageAbove": "Relax right inner thigh.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Keep spine tall and sit up through crown.",
        "correctionMessageAbove": "Sit tall and avoid slouching back.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "vajrasana",
    "name": "Thunderbolt Pose",
    "sanskritName": "Vajrasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Quadriceps",
      "Ankles",
      "Digestion",
      "Spine"
    ],
    "description": "A kneeling posture sitting upright on the heels, promoting digestive health and meditation.",
    "safetyNote": "Place a blanket under shins or between thighs if knees feel compressed.",
    "defaultHoldTimeSeconds": 60,
    "referenceImage": "./poses/vajrasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 25,
        "maxAngle": 60,
        "weight": 40,
        "correctionMessageBelow": "Sit comfortably back on heels.",
        "correctionMessageAbove": "Kneel and sit back over heels.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 35,
        "correctionMessageBelow": "Keep torso upright and shoulders stacked above hips.",
        "correctionMessageAbove": "Avoid leaning backward or forward.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 15,
        "maxAngle": 45,
        "weight": 25,
        "correctionMessageBelow": "Rest hands gently on thighs.",
        "correctionMessageAbove": "Keep shoulders relaxed down.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "sukhasana",
    "name": "Easy Pose",
    "sanskritName": "Sukhasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Hips",
      "Spine",
      "Mindfulness"
    ],
    "description": "A comfortable cross-legged seated posture with an upright spine for breathing and meditation.",
    "safetyNote": "Elevate hips on a block or blanket if knees are higher than hip level.",
    "defaultHoldTimeSeconds": 60,
    "referenceImage": "./poses/sukhasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Cross legs comfortably.",
        "correctionMessageAbove": "Keep legs folded comfortably.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Cross legs comfortably.",
        "correctionMessageAbove": "Keep legs folded comfortably.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Lengthen spine upwards and relax shoulders.",
        "correctionMessageAbove": "Maintain an upright dignified posture.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "padmasana",
    "name": "Lotus Pose",
    "sanskritName": "Padmasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Hips",
      "Ankles",
      "Knees",
      "Spine"
    ],
    "description": "The revered classical meditation seat where each foot rests atop the opposite thigh.",
    "safetyNote": "Requires significant hip external rotation. Do not force if knee strain occurs.",
    "defaultHoldTimeSeconds": 45,
    "referenceImage": "./poses/padmasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 25,
        "maxAngle": 65,
        "weight": 35,
        "correctionMessageBelow": "Tuck left foot securely on opposite thigh.",
        "correctionMessageAbove": "Fold left leg into lotus position.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 25,
        "maxAngle": 65,
        "weight": 35,
        "correctionMessageBelow": "Tuck right foot securely on opposite thigh.",
        "correctionMessageAbove": "Fold right leg into lotus position.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Lengthen through spine with hands resting on knees.",
        "correctionMessageAbove": "Keep upper body tall and centered.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "savasana",
    "name": "Corpse Pose",
    "sanskritName": "Savasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Full Body Relaxation",
      "Nervous System"
    ],
    "description": "The final restorative resting posture where the body and mind absorb the benefits of practice.",
    "safetyNote": "Stay warm and comfortable. Use support under knees if lower back is sensitive.",
    "defaultHoldTimeSeconds": 120,
    "referenceImage": "./poses/savasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Extend left leg flat on the mat and relax foot.",
        "correctionMessageAbove": "Keep left leg naturally extended and released.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Extend right leg flat on the mat and relax foot.",
        "correctionMessageAbove": "Keep right leg naturally extended and released.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Lie fully flat on your back.",
        "correctionMessageAbove": "Allow body to melt completely into the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 20,
        "weight": 25,
        "correctionMessageBelow": "Rest head and spine flat in neutral alignment.",
        "correctionMessageAbove": "Release all tension in the torso.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "gomukhasana",
    "name": "Cow Face Pose",
    "sanskritName": "Gomukhasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/gomukhasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "virasana",
    "name": "Hero Pose",
    "sanskritName": "Virasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/virasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "dandasana",
    "name": "Staff Pose",
    "sanskritName": "Dandasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/dandasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "krounchasana",
    "name": "Heron Pose",
    "sanskritName": "Krounchasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/krounchasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "navasana",
    "name": "Boat Pose",
    "sanskritName": "Navasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/navasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "surya_yantrasana",
    "name": "Compass Pose",
    "sanskritName": "Surya Yantrasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/surya_yantrasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "hanumanasana",
    "name": "Monkey pose",
    "sanskritName": "Hanumanasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/hanumanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_kapotasana",
    "name": "Half Pigeon Pose",
    "sanskritName": "Ardha Kapotasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hips",
      "Spine",
      "Hamstrings",
      "Pelvic Floor",
      "Lower Back"
    ],
    "description": "Cultivates grounded awareness, hip mobility, spine lengthening, and steady breathing.",
    "safetyNote": "Sit tall on sitting bones; support knees with props if hip flexors or knees feel strain.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/ardha_kapotasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Open hips comfortably and ground sitting bones.",
        "correctionMessageAbove": "Keep pelvis grounded and level on the mat.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Sit up tall through your spine without slouching.",
        "correctionMessageAbove": "Keep rib cage lifted and shoulders relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 140,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Rest arms gently on knees or thighs.",
        "correctionMessageAbove": "Keep arms relaxed.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      }
    }
  },
  {
    "id": "parivrtta_trikonasana",
    "name": "Revolved Triangle Pose",
    "sanskritName": "Parivrtta Trikonasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/parivrtta_trikonasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your left leg without locking the knee joint.",
        "correctionMessageAbove": "Keep a micro-bend to protect the left knee.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your right leg firmly into the floor.",
        "correctionMessageAbove": "Engage right quadriceps to stabilize the knee.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 85,
        "maxAngle": 175,
        "weight": 20,
        "correctionMessageBelow": "Reach top arm up to the sky or toward foot.",
        "correctionMessageAbove": "Open your chest toward the ceiling.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 45,
        "maxAngle": 85,
        "weight": 40,
        "correctionMessageBelow": "Extend spine long over front leg; avoid collapsing chest.",
        "correctionMessageAbove": "Hinge deeply at the hip crease while keeping ribs long.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "utthita_hasta_padangusthasana_a",
    "name": "Extended Hand To Big Toe A",
    "sanskritName": "Utthita Hasta Padangusthasana A",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/utthita_hasta_padangusthasana_a.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Straighten standing leg and root through all four corners of foot.",
        "correctionMessageAbove": "Keep standing leg strong and engaged.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Lift lifted knee firmly and open hip.",
        "correctionMessageAbove": "Keep pelvis level and facing front.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Maintain upright posture; do not lean to the side.",
        "correctionMessageAbove": "Lengthen through the crown of your head.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 130,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Raise arms overhead or bring hands to heart center.",
        "correctionMessageAbove": "Relax shoulders down away from ears.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "utthita_hasta_padangusthasana_b",
    "name": "Extended Hand To Big Toe B",
    "sanskritName": "Utthita Hasta Padangusthasana B",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/utthita_hasta_padangusthasana_b.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Straighten standing leg and root through all four corners of foot.",
        "correctionMessageAbove": "Keep standing leg strong and engaged.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 40,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Lift lifted knee firmly and open hip.",
        "correctionMessageAbove": "Keep pelvis level and facing front.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Maintain upright posture; do not lean to the side.",
        "correctionMessageAbove": "Lengthen through the crown of your head.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 130,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Raise arms overhead or bring hands to heart center.",
        "correctionMessageAbove": "Relax shoulders down away from ears.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "baddha_parsvakonasana",
    "name": "Bound Side Angle Pose",
    "sanskritName": "Baddha Parsvakonasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/baddha_parsvakonasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 105,
        "weight": 25,
        "correctionMessageBelow": "Bend your front knee deeper toward 90 degrees over ankle.",
        "correctionMessageAbove": "Avoid over-bending your front knee past your ankle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your back leg firmly through the heel.",
        "correctionMessageAbove": "Keep back leg active and engaged.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your left arm level with shoulder height.",
        "correctionMessageAbove": "Lower your left shoulder away from ear.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your right arm level with shoulder height.",
        "correctionMessageAbove": "Lower your right shoulder away from ear.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Keep your torso centered between both legs.",
        "correctionMessageAbove": "Lift through your spine and square your hips.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_padma_vrksasana",
    "name": "Half Lotus Tree Pose",
    "sanskritName": "Ardha Padma Vrksasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/ardha_padma_vrksasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten left knee without hyperextending.",
        "correctionMessageAbove": "Keep knees soft and aligned over feet.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten right knee without hyperextending.",
        "correctionMessageAbove": "Keep knees soft and aligned over feet.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 30,
        "correctionMessageBelow": "Keep spine straight and pelvis neutral.",
        "correctionMessageAbove": "Lift tall through your chest.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 20,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Position arms into asana alignment.",
        "correctionMessageAbove": "Relax left shoulder.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 20,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Position arms into asana alignment.",
        "correctionMessageAbove": "Relax right shoulder.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "utthita_ashwa_sanchalanasana",
    "name": "High Lunge Pose",
    "sanskritName": "Utthita ashwa sanchalanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/utthita_ashwa_sanchalanasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 105,
        "weight": 25,
        "correctionMessageBelow": "Bend your front knee deeper toward 90 degrees over ankle.",
        "correctionMessageAbove": "Avoid over-bending your front knee past your ankle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your back leg firmly through the heel.",
        "correctionMessageAbove": "Keep back leg active and engaged.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your left arm level with shoulder height.",
        "correctionMessageAbove": "Lower your left shoulder away from ear.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your right arm level with shoulder height.",
        "correctionMessageAbove": "Lower your right shoulder away from ear.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Keep your torso centered between both legs.",
        "correctionMessageAbove": "Lift through your spine and square your hips.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "ashwa_sanchalanasana",
    "name": "Equestrian Pose",
    "sanskritName": "Ashwa Sanchalanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Quads",
      "Hamstrings",
      "Glutes",
      "Ankles",
      "Core",
      "Balance"
    ],
    "description": "Builds foundational strength, stability, balance, and mindful rooting through the feet.",
    "safetyNote": "Distribute weight evenly across the 4 corners of feet. Avoid locking knees backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/ashwa_sanchalanasana.png",
    "jointRules": {
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 85,
        "maxAngle": 105,
        "weight": 25,
        "correctionMessageBelow": "Bend your front knee deeper toward 90 degrees over ankle.",
        "correctionMessageAbove": "Avoid over-bending your front knee past your ankle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 20,
        "correctionMessageBelow": "Straighten your back leg firmly through the heel.",
        "correctionMessageAbove": "Keep back leg active and engaged.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your left arm level with shoulder height.",
        "correctionMessageAbove": "Lower your left shoulder away from ear.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 80,
        "maxAngle": 110,
        "weight": 15,
        "correctionMessageBelow": "Raise your right arm level with shoulder height.",
        "correctionMessageAbove": "Lower your right shoulder away from ear.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 80,
        "maxAngle": 90,
        "weight": 25,
        "correctionMessageBelow": "Keep your torso centered between both legs.",
        "correctionMessageAbove": "Lift through your spine and square your hips.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      }
    }
  },
  {
    "id": "janu_sirsasana",
    "name": "Head To Knee Pose",
    "sanskritName": "Janu Sirsasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/janu_sirsasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "marichyasana_1",
    "name": "Sage Marichi 1",
    "sanskritName": "Marichyasana I",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/marichyasana_1.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "upavistha_konasana",
    "name": "Wide Angle Seated Forward Bend",
    "sanskritName": "Upavistha Konasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/upavistha_konasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "parsvottanasana",
    "name": "Pyramid Pose",
    "sanskritName": "Parsvottanasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/parsvottanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_baddha_padmottanasana",
    "name": "Half Bound Lotus Standing Forward Bend",
    "sanskritName": "Ardha Baddha Padmottanasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/ardha_baddha_padmottanasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "baddha_padmasana",
    "name": "Locked Lotus Pose",
    "sanskritName": "Baddha Padmasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/baddha_padmasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "parsvottanasana_paschima_namaskarasana",
    "name": "Reverse Prayer Pyramid",
    "sanskritName": "Parsvottanasana Paschima Namaskarasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Hamstrings",
      "Calves",
      "Spine",
      "Lower Back"
    ],
    "description": "Soothes the central nervous system while gently lengthening the posterior muscle chain.",
    "safetyNote": "Hinge forward directly from the hip joints rather than rounding the lumbar spine.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "./poses/parsvottanasana_paschima_namaskarasana.png",
    "jointRules": {
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 30,
        "maxAngle": 75,
        "weight": 35,
        "correctionMessageBelow": "Hinge deeply from hip joints toward legs.",
        "correctionMessageAbove": "Fold forward from hips rather than waist.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend left leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking left knee backward.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Extend right leg long while keeping micro-bend.",
        "correctionMessageAbove": "Avoid locking right knee backward.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "dhanurasana",
    "name": "Bow Pose",
    "sanskritName": "Dhanurasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 45,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "eka_pada_rajakapotasana",
    "name": "King Pigeon Pose",
    "sanskritName": "Eka Pada Rajakapotasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 40,
        "maxAngle": 85,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "ustrasana",
    "name": "Camel Pose",
    "sanskritName": "Ustrasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 45,
        "maxAngle": 85,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "supta_virasana",
    "name": "Reclined Hero Pose",
    "sanskritName": "Supta Virasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 30,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "matsyasana",
    "name": "Fish Pose",
    "sanskritName": "Matsyasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 30,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "hasta_uttanasana",
    "name": "Raised Arm Pose",
    "sanskritName": "Hasta Uttanasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 45,
        "maxAngle": 85,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "camatkarasana",
    "name": "Wild Thing Pose",
    "sanskritName": "Camatkarasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 20,
        "maxAngle": 70,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "urdhva_dhanurasana",
    "name": "Wheel Pose",
    "sanskritName": "Urdhva Dhanurasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Chest",
      "Shoulders",
      "Spine",
      "Abdominals",
      "Hip Flexors"
    ],
    "description": "Invigorating expansion that opens the heart center, rib cage, and anterior body.",
    "safetyNote": "Engage the lower abdominals and buttocks to safeguard the lumbar spine. Avoid collapsing neck backward.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 45,
        "weight": 35,
        "correctionMessageBelow": "Arch through upper back to open chest.",
        "correctionMessageAbove": "Support lower back; do not compress lumbar spine.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "rightHip": {
        "joint": "rightHip",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 25,
        "correctionMessageBelow": "Press hips forward and open hip flexors.",
        "correctionMessageAbove": "Keep thighs parallel and strong.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_hip"
          ],
          [
            "right_hip",
            "right_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 80,
        "maxAngle": 170,
        "weight": 15,
        "correctionMessageBelow": "Roll shoulders back and expand chest.",
        "correctionMessageAbove": "Keep neck long and gaze gentle.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "ardha_matsyendrasana",
    "name": "Half Spinal Twist",
    "sanskritName": "Ardha Matsyendrasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Obliques",
      "Spine",
      "Shoulders",
      "Digestion"
    ],
    "description": "Detoxifying rotation that restores vertebral disc health, massages internal organs, and releases spinal tension.",
    "safetyNote": "Lengthen the crown toward the ceiling on every inhale; rotate from mid-back gently on exhale.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 40,
        "correctionMessageBelow": "Sit tall and rotate from mid-back.",
        "correctionMessageAbove": "Keep spine elongated while twisting.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 60,
        "maxAngle": 120,
        "weight": 30,
        "correctionMessageBelow": "Open chest toward the side of the room.",
        "correctionMessageAbove": "Keep both shoulders level.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep both sitting bones grounded.",
        "correctionMessageAbove": "Ground hips evenly on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      }
    }
  },
  {
    "id": "marichyasana_3",
    "name": "Sage Marichi 3",
    "sanskritName": "Marichyasana III",
    "difficulty": "intermediate",
    "targetAreas": [
      "Obliques",
      "Spine",
      "Shoulders",
      "Digestion"
    ],
    "description": "Detoxifying rotation that restores vertebral disc health, massages internal organs, and releases spinal tension.",
    "safetyNote": "Lengthen the crown toward the ceiling on every inhale; rotate from mid-back gently on exhale.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 40,
        "correctionMessageBelow": "Sit tall and rotate from mid-back.",
        "correctionMessageAbove": "Keep spine elongated while twisting.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 60,
        "maxAngle": 120,
        "weight": 30,
        "correctionMessageBelow": "Open chest toward the side of the room.",
        "correctionMessageAbove": "Keep both shoulders level.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep both sitting bones grounded.",
        "correctionMessageAbove": "Ground hips evenly on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      }
    }
  },
  {
    "id": "supta_matsyendrasana",
    "name": "Supine Spinal Twist",
    "sanskritName": "Supta Matsyendrasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Obliques",
      "Spine",
      "Shoulders",
      "Digestion"
    ],
    "description": "Detoxifying rotation that restores vertebral disc health, massages internal organs, and releases spinal tension.",
    "safetyNote": "Lengthen the crown toward the ceiling on every inhale; rotate from mid-back gently on exhale.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 25,
        "weight": 40,
        "correctionMessageBelow": "Sit tall and rotate from mid-back.",
        "correctionMessageAbove": "Keep spine elongated while twisting.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 60,
        "maxAngle": 120,
        "weight": 30,
        "correctionMessageBelow": "Open chest toward the side of the room.",
        "correctionMessageAbove": "Keep both shoulders level.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep both sitting bones grounded.",
        "correctionMessageAbove": "Ground hips evenly on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      }
    }
  },
  {
    "id": "parivrtta_janu_sirsasana",
    "name": "Revolved Head To Knee Pose",
    "sanskritName": "Parivrtta Janu Sirsasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Obliques",
      "Spine",
      "Shoulders",
      "Digestion"
    ],
    "description": "Detoxifying rotation that restores vertebral disc health, massages internal organs, and releases spinal tension.",
    "safetyNote": "Lengthen the crown toward the ceiling on every inhale; rotate from mid-back gently on exhale.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 40,
        "correctionMessageBelow": "Sit tall and rotate from mid-back.",
        "correctionMessageAbove": "Keep spine elongated while twisting.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 60,
        "maxAngle": 120,
        "weight": 30,
        "correctionMessageBelow": "Open chest toward the side of the room.",
        "correctionMessageAbove": "Keep both shoulders level.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep both sitting bones grounded.",
        "correctionMessageAbove": "Ground hips evenly on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      }
    }
  },
  {
    "id": "matsyendrasana",
    "name": "Lord Of The Fishes",
    "sanskritName": "Matsyendrasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Obliques",
      "Spine",
      "Shoulders",
      "Digestion"
    ],
    "description": "Detoxifying rotation that restores vertebral disc health, massages internal organs, and releases spinal tension.",
    "safetyNote": "Lengthen the crown toward the ceiling on every inhale; rotate from mid-back gently on exhale.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 75,
        "maxAngle": 90,
        "weight": 40,
        "correctionMessageBelow": "Sit tall and rotate from mid-back.",
        "correctionMessageAbove": "Keep spine elongated while twisting.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 60,
        "maxAngle": 120,
        "weight": 30,
        "correctionMessageBelow": "Open chest toward the side of the room.",
        "correctionMessageAbove": "Keep both shoulders level.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Keep both sitting bones grounded.",
        "correctionMessageAbove": "Ground hips evenly on the mat.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      }
    }
  },
  {
    "id": "halasana",
    "name": "Plow Pose",
    "sanskritName": "Halasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 20,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "salamba_sarvangasana",
    "name": "Shoulder Stand",
    "sanskritName": "Sarvangasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 55,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "sirsasana",
    "name": "Headstand Pose",
    "sanskritName": "Sirsasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 60,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "urdhva_dandasana",
    "name": "Half Headstand Pose",
    "sanskritName": "Urdhva Dandasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 60,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "padma_sarvangasana",
    "name": "Lotus Shoulderstand Pose",
    "sanskritName": "Padma Sarvangasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 55,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "matsyasana_variation",
    "name": "Super Fish Pose",
    "sanskritName": "Matsyasana variation",
    "difficulty": "intermediate",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 50,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "salamba_sirsasana",
    "name": "Supported Headstand Pose",
    "sanskritName": "Salamba Sirsasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back",
      "Arms",
      "Circulation"
    ],
    "description": "Reverses gravitational pull to stimulate venous blood return, clarity, and mental focus.",
    "safetyNote": "Never turn head while inverted. Keep cervical spine long and weight pressed into forearms/shoulders.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      },
      "rightShoulder": {
        "joint": "rightShoulder",
        "minAngle": 150,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Push firmly into mat and open shoulder angle.",
        "correctionMessageAbove": "Draw shoulder blades wide along ribcage.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_shoulder"
          ],
          [
            "right_shoulder",
            "right_elbow"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 60,
        "maxAngle": 90,
        "weight": 20,
        "correctionMessageBelow": "Lift sit bones high toward ceiling.",
        "correctionMessageAbove": "Keep spine straight and elongated.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      },
      "rightKnee": {
        "joint": "rightKnee",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 10,
        "correctionMessageBelow": "Extend heels down toward floor.",
        "correctionMessageAbove": "Keep legs active and straight.",
        "connectedLimbs": [
          [
            "right_hip",
            "right_knee"
          ],
          [
            "right_knee",
            "right_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "urdhva_mukha_svanasana",
    "name": "Upward Facing Dog",
    "sanskritName": "Urdhva Mukha Svanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Wrists",
      "Forearms",
      "Triceps",
      "Core",
      "Shoulders"
    ],
    "description": "Develops upper-body endurance, wrist resilience, deep core engagement, and calm focus under load.",
    "safetyNote": "Spread fingers wide like starfish and press knuckle pads firmly into the mat.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 20,
        "maxAngle": 65,
        "weight": 25,
        "correctionMessageBelow": "Lift hips to form straight line with spine.",
        "correctionMessageAbove": "Engage core; do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten legs firmly through heels.",
        "correctionMessageAbove": "Engage quadriceps.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "vasisthasana",
    "name": "Side Plank Pose",
    "sanskritName": "Vasisthasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Wrists",
      "Forearms",
      "Triceps",
      "Core",
      "Shoulders"
    ],
    "description": "Develops upper-body endurance, wrist resilience, deep core engagement, and calm focus under load.",
    "safetyNote": "Spread fingers wide like starfish and press knuckle pads firmly into the mat.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 10,
        "maxAngle": 45,
        "weight": 25,
        "correctionMessageBelow": "Lift hips to form straight line with spine.",
        "correctionMessageAbove": "Engage core; do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten legs firmly through heels.",
        "correctionMessageAbove": "Engage quadriceps.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "bakasana",
    "name": "Crane Pose",
    "sanskritName": "Bakasana",
    "difficulty": "intermediate",
    "targetAreas": [
      "Wrists",
      "Forearms",
      "Triceps",
      "Core",
      "Shoulders"
    ],
    "description": "Develops upper-body endurance, wrist resilience, deep core engagement, and calm focus under load.",
    "safetyNote": "Spread fingers wide like starfish and press knuckle pads firmly into the mat.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 40,
        "weight": 25,
        "correctionMessageBelow": "Lift hips to form straight line with spine.",
        "correctionMessageAbove": "Engage core; do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten legs firmly through heels.",
        "correctionMessageAbove": "Engage quadriceps.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "padma_mayurasana",
    "name": "Lotus Peacock Pose",
    "sanskritName": "Padma Mayurasana",
    "difficulty": "advanced",
    "targetAreas": [
      "Wrists",
      "Forearms",
      "Triceps",
      "Core",
      "Shoulders"
    ],
    "description": "Develops upper-body endurance, wrist resilience, deep core engagement, and calm focus under load.",
    "safetyNote": "Spread fingers wide like starfish and press knuckle pads firmly into the mat.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 35,
        "weight": 25,
        "correctionMessageBelow": "Lift hips to form straight line with spine.",
        "correctionMessageAbove": "Engage core; do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten legs firmly through heels.",
        "correctionMessageAbove": "Engage quadriceps.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "ashtanga_namaskara",
    "name": "Eight Limbed Salutation",
    "sanskritName": "Ashtanga namaskara",
    "difficulty": "intermediate",
    "targetAreas": [
      "Wrists",
      "Forearms",
      "Triceps",
      "Core",
      "Shoulders"
    ],
    "description": "Develops upper-body endurance, wrist resilience, deep core engagement, and calm focus under load.",
    "safetyNote": "Spread fingers wide like starfish and press knuckle pads firmly into the mat.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "leftElbow": {
        "joint": "leftElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_elbow"
          ],
          [
            "left_elbow",
            "left_wrist"
          ]
        ]
      },
      "rightElbow": {
        "joint": "rightElbow",
        "minAngle": 160,
        "maxAngle": 180,
        "weight": 30,
        "correctionMessageBelow": "Extend arms straight under shoulders.",
        "correctionMessageAbove": "Avoid hyperextending elbows.",
        "connectedLimbs": [
          [
            "right_shoulder",
            "right_elbow"
          ],
          [
            "right_elbow",
            "right_wrist"
          ]
        ]
      },
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 35,
        "weight": 25,
        "correctionMessageBelow": "Lift hips to form straight line with spine.",
        "correctionMessageAbove": "Engage core; do not pike hips up.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftKnee": {
        "joint": "leftKnee",
        "minAngle": 165,
        "maxAngle": 180,
        "weight": 15,
        "correctionMessageBelow": "Straighten legs firmly through heels.",
        "correctionMessageAbove": "Engage quadriceps.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_knee"
          ],
          [
            "left_knee",
            "left_ankle"
          ]
        ]
      }
    }
  },
  {
    "id": "supta_baddha_konasana",
    "name": "Reclining Bound Angle Pose",
    "sanskritName": "Supta Baddha konasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Full Body",
      "Nervous System",
      "Spine",
      "Breathing"
    ],
    "description": "Deeply relaxing practice to reset cortisol levels, release fascia tension, and nourish the nervous system.",
    "safetyNote": "Surrender muscle tension completely. Breathe slowly and evenly through the nose.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 20,
        "weight": 35,
        "correctionMessageBelow": "Align spine naturally along the mat.",
        "correctionMessageAbove": "Maintain steady, relaxed alignment.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Keep hips stacked squarely over knees.",
        "correctionMessageAbove": "Distribute weight evenly.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Stack shoulders directly over wrists.",
        "correctionMessageAbove": "Press floor away through palms.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "malasana",
    "name": "Garland Pose",
    "sanskritName": "Malasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Hips",
      "Shoulders",
      "Joint Mobility"
    ],
    "description": "Gently warms key joint capsules and awakens somatic body awareness before deeper asanas.",
    "safetyNote": "Move smoothly with breath; avoid forcing range of motion in cold joints.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 55,
        "maxAngle": 90,
        "weight": 35,
        "correctionMessageBelow": "Align spine naturally along the mat.",
        "correctionMessageAbove": "Maintain steady, relaxed alignment.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Keep hips stacked squarely over knees.",
        "correctionMessageAbove": "Distribute weight evenly.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Stack shoulders directly over wrists.",
        "correctionMessageAbove": "Press floor away through palms.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "bharmanasana",
    "name": "Table Pose",
    "sanskritName": "Bharmanasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Hips",
      "Shoulders",
      "Joint Mobility"
    ],
    "description": "Gently warms key joint capsules and awakens somatic body awareness before deeper asanas.",
    "safetyNote": "Move smoothly with breath; avoid forcing range of motion in cold joints.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 20,
        "weight": 35,
        "correctionMessageBelow": "Align spine naturally along the mat.",
        "correctionMessageAbove": "Maintain steady, relaxed alignment.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Keep hips stacked squarely over knees.",
        "correctionMessageAbove": "Distribute weight evenly.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Stack shoulders directly over wrists.",
        "correctionMessageAbove": "Press floor away through palms.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "bitilasana",
    "name": "Cow Pose",
    "sanskritName": "Bitilasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Hips",
      "Shoulders",
      "Joint Mobility"
    ],
    "description": "Gently warms key joint capsules and awakens somatic body awareness before deeper asanas.",
    "safetyNote": "Move smoothly with breath; avoid forcing range of motion in cold joints.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 25,
        "weight": 35,
        "correctionMessageBelow": "Align spine naturally along the mat.",
        "correctionMessageAbove": "Maintain steady, relaxed alignment.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Keep hips stacked squarely over knees.",
        "correctionMessageAbove": "Distribute weight evenly.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Stack shoulders directly over wrists.",
        "correctionMessageAbove": "Press floor away through palms.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  },
  {
    "id": "marjariasana",
    "name": "Cat Pose",
    "sanskritName": "Marjariasana",
    "difficulty": "beginner",
    "targetAreas": [
      "Spine",
      "Hips",
      "Shoulders",
      "Joint Mobility"
    ],
    "description": "Gently warms key joint capsules and awakens somatic body awareness before deeper asanas.",
    "safetyNote": "Move smoothly with breath; avoid forcing range of motion in cold joints.",
    "defaultHoldTimeSeconds": 30,
    "referenceImage": "",
    "jointRules": {
      "torso": {
        "joint": "torso",
        "minAngle": 0,
        "maxAngle": 25,
        "weight": 35,
        "correctionMessageBelow": "Align spine naturally along the mat.",
        "correctionMessageAbove": "Maintain steady, relaxed alignment.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "right_shoulder",
            "right_hip"
          ]
        ]
      },
      "leftHip": {
        "joint": "leftHip",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 35,
        "correctionMessageBelow": "Keep hips stacked squarely over knees.",
        "correctionMessageAbove": "Distribute weight evenly.",
        "connectedLimbs": [
          [
            "left_shoulder",
            "left_hip"
          ],
          [
            "left_hip",
            "left_knee"
          ]
        ]
      },
      "leftShoulder": {
        "joint": "leftShoulder",
        "minAngle": 70,
        "maxAngle": 110,
        "weight": 30,
        "correctionMessageBelow": "Stack shoulders directly over wrists.",
        "correctionMessageAbove": "Press floor away through palms.",
        "connectedLimbs": [
          [
            "left_hip",
            "left_shoulder"
          ],
          [
            "left_shoulder",
            "left_elbow"
          ]
        ]
      }
    }
  }
];
