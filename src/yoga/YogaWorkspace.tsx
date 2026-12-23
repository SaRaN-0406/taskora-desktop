import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flower2,
  History,
  Image as ImageIcon,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";
import { AppData, YogaSessionRecord } from "../types";
import {
  ActivePlaylist,
  AsanaPracticeRecord,
  DayOfWeek,
  DaySchedule,
  PoseEvaluationResult,
  YogaPose,
} from "./types";
import { YOGA_POSES_DATABASE } from "./poseEngine/poseRules";
import { WORKOUT_AND_BREATHING_ACTIVITIES } from "./poseEngine/activitiesData";
import { evaluatePose } from "./poseEngine/poseEvaluator";
import { AutoPoseCandidate, recognizeUserPose } from "./poseEngine/autoPoseRecognizer";
import { renderSkeleton } from "./poseEngine/skeletonRenderer";
import { Landmark } from "./poseEngine/angleCalculator";
import {
  RepCounterState,
  createInitialRepState,
  getRepTrackedAngle,
  updateRepState,
} from "./poseEngine/repCounter";
import {
  BreathingState,
  advanceBreathingState,
  createInitialBreathingState,
  playBreathingChime,
} from "./poseEngine/breathingEngine";
import { usePoseDetection } from "./hooks/usePoseDetection";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { CameraFeed } from "./components/CameraFeed";
import { ReferencePanel } from "./components/ReferencePanel";
import { CorrectionBanner } from "./components/CorrectionBanner";
import { BreathingPacer } from "./components/BreathingPacer";
import { WorkoutHUD } from "./components/WorkoutHUD";
import { InstantReplayModal, ReplayFrame } from "./components/InstantReplayModal";
import { WeeklyPlanSection, getTodayDayOfWeek } from "./components/WeeklyPlanSection";

type YogaSubTab = "library" | "live" | "image" | "history";

interface YogaWorkspaceProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
}

const ALL_ACTIVITIES: YogaPose[] = [
  ...YOGA_POSES_DATABASE.map((p) => ({
    ...p,
    category: p.category || ("yoga" as const),
    trackingMode: p.trackingMode || ("hold" as const),
    caloriesPerMinute: p.caloriesPerMinute ?? 3.0,
  })),
  ...WORKOUT_AND_BREATHING_ACTIVITIES,
];

function createDefaultWeeklyPlan(): DaySchedule[] {
  const days: Array<{ day: DayOfWeek; label: string; focus: string }> = [
    { day: "monday", label: "Monday", focus: "Mobility & Core" },
    { day: "tuesday", label: "Tuesday", focus: "Strength & Balance" },
    { day: "wednesday", label: "Wednesday", focus: "Mid-Week Flow" },
    { day: "thursday", label: "Thursday", focus: "Upper Body & Posture" },
    { day: "friday", label: "Friday", focus: "Flexibility & Recovery" },
    { day: "saturday", label: "Saturday", focus: "Full Body Practice" },
    { day: "sunday", label: "Sunday", focus: "Restorative & Breathwork" },
  ];
  return days.map(({ day, label, focus }, idx) => ({
    day,
    label,
    focus,
    items: [
      {
        uid: `plan-${day}-1`,
        poseId: ALL_ACTIVITIES[idx % Math.min(10, ALL_ACTIVITIES.length)].id,
        customDurationSeconds: 30,
      },
      {
        uid: `plan-${day}-2`,
        poseId: ALL_ACTIVITIES[(idx + 3) % Math.min(15, ALL_ACTIVITIES.length)].id,
        customDurationSeconds: 30,
      },
    ],
  }));
}

export function YogaWorkspace({ data, onMutate }: YogaWorkspaceProps) {
  const [subTab, setSubTab] = useState<YogaSubTab>("library");

  // Library state
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<"all" | "yoga" | "workout" | "breathing">("all");
  const [diffFilter, setDiffFilter] = useState<"all" | "beginner" | "intermediate" | "advanced">("all");
  const [showWeeklyPlan, setShowWeeklyPlan] = useState(false);
  const [selectedPlanDay, setSelectedPlanDay] = useState<DayOfWeek>(getTodayDayOfWeek());
  const [weeklyPlan, setWeeklyPlan] = useState<DaySchedule[]>(() => {
    try {
      const saved = localStorage.getItem("taskora_yoga_weekly_plan");
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return createDefaultWeeklyPlan();
  });

  // Live session state
  const [selectedPose, setSelectedPose] = useState<YogaPose>(ALL_ACTIVITIES[0]);
  const [targetDuration, setTargetDuration] = useState<number>(30);
  const [timerRemaining, setTimerRemaining] = useState<number>(30);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isReferenceOpen, setIsReferenceOpen] = useState<boolean>(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [isAutoDetect, setIsAutoDetect] = useState<boolean>(false);
  const [detectedPoseName, setDetectedPoseName] = useState<string | null>(null);
  const [sessionCompletedBanner, setSessionCompletedBanner] = useState<string | null>(null);
  const [sessionStartTime, setSessionStartTime] = useState<string>(() => new Date().toISOString());

  // Playlist state
  const [activePlaylist, setActivePlaylist] = useState<ActivePlaylist | null>(null);
  const [playlistIndex, setPlaylistIndex] = useState<number>(0);

  // Workout & Breathing state
  const [repState, setRepState] = useState<RepCounterState>(() =>
    createInitialRepState(ALL_ACTIVITIES[0].repRule)
  );
  const [breathingState, setBreathingState] = useState<BreathingState>(() =>
    createInitialBreathingState(
      ALL_ACTIVITIES[0].breathingPattern || {
        inhaleSec: 4,
        holdInSec: 4,
        exhaleSec: 4,
        holdOutSec: 4,
        cycles: 6,
      }
    )
  );
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);

  // Replay & Accuracy tracking
  const [isReplayOpen, setIsReplayOpen] = useState(false);
  const replayFramesRef = useRef<ReplayFrame[]>([]);
  const lastFrameRecordedRef = useRef<number>(0);
  const currentHoldTimeRef = useRef<number>(0);
  const accuracySamplesRef = useRef<number[]>([]);
  const [practicedAsanas, setPracticedAsanas] = useState<AsanaPracticeRecord[]>([]);

  // Camera & Pose detection (only active when subTab === 'live')
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inactiveVideoRef = useRef<HTMLVideoElement | null>(null);
  const { landmarks, isLoading, cameraError, fps } = usePoseDetection(
    subTab === "live" ? videoRef : inactiveVideoRef
  );

  const { speak, cancel: cancelSpeech } = useSpeechSynthesis({ enabled: voiceEnabled });
  const lastSpokenRef = useRef<{ text: string; time: number }>({ text: "", time: 0 });

  const trackingMode = selectedPose.trackingMode || "hold";

  // Evaluate current pose
  const evalResult: PoseEvaluationResult | null = useMemo(() => {
    if (subTab !== "live" || !landmarks) return null;
    if (trackingMode === "breathing") return null;
    return evaluatePose(landmarks, selectedPose);
  }, [subTab, landmarks, selectedPose, trackingMode]);

  // Auto-Pose Scanner
  useEffect(() => {
    if (subTab !== "live" || !isAutoDetect || !landmarks) return;
    const result = recognizeUserPose(landmarks, ALL_ACTIVITIES);
    if (result.detectedCandidate && result.detectedCandidate.matchPercentage >= 65) {
      setDetectedPoseName(result.detectedCandidate.pose.name);
      if (
        result.detectedCandidate.pose.id !== selectedPose.id &&
        result.detectedCandidate.matchPercentage >= 78
      ) {
        switchPose(result.detectedCandidate.pose);
      }
    } else {
      setDetectedPoseName(null);
    }
  }, [subTab, isAutoDetect, landmarks, selectedPose.id]);

  // Record replay frames + accuracy + rep updates
  useEffect(() => {
    if (subTab !== "live" || !landmarks) return;

    const now = performance.now();
    if (now - lastFrameRecordedRef.current >= 150) {
      lastFrameRecordedRef.current = now;
      replayFramesRef.current.push({
        timestamp: Date.now(),
        landmarks: landmarks.map((l) => ({ ...l })),
        jointEvaluations: evalResult?.jointEvaluations ?? {},
        matchPercentage: evalResult?.matchPercentage ?? 0,
        isPoseMatched: evalResult?.isPoseMatched ?? false,
        activeCorrection: evalResult?.activeCorrection ?? null,
      });
      if (replayFramesRef.current.length > 200) {
        replayFramesRef.current.shift();
      }
    }

    if (evalResult && evalResult.isFullyVisible) {
      accuracySamplesRef.current.push(evalResult.matchPercentage);
      if (accuracySamplesRef.current.length > 300) {
        accuracySamplesRef.current.shift();
      }
    }

    // Rep counting for workouts
    if (trackingMode === "reps" && selectedPose.repRule && isTimerRunning) {
      const angle = getRepTrackedAngle(landmarks, selectedPose.repRule);
      if (angle !== null) {
        setRepState((prev) => {
          const result = updateRepState(prev, angle, selectedPose.repRule!);
          if (result.repJustCounted && voiceEnabled) {
            speak(`${result.state.repsCompleted}`);
          }
          return result.state;
        });
      }
    }

    // Voice correction coaching (throttled every 4.5s)
    if (
      voiceEnabled &&
      isTimerRunning &&
      evalResult?.voiceCorrection &&
      !evalResult.isPoseMatched
    ) {
      const t = Date.now();
      if (
        t - lastSpokenRef.current.time > 4500 ||
        lastSpokenRef.current.text !== evalResult.voiceCorrection
      ) {
        lastSpokenRef.current = { text: evalResult.voiceCorrection, time: t };
        speak(evalResult.voiceCorrection);
      }
    }
  }, [subTab, landmarks, evalResult, trackingMode, selectedPose, isTimerRunning, voiceEnabled, speak]);

  // Form-gated hold timer (1s tick)
  useEffect(() => {
    if (subTab !== "live" || !isTimerRunning || trackingMode !== "hold") return;
    const id = setInterval(() => {
      const canCount = Boolean(evalResult?.isFullyVisible && evalResult?.isPoseMatched);
      if (canCount) {
        currentHoldTimeRef.current += 1;
        setTimerRemaining((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            handleEndSession(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [subTab, isTimerRunning, trackingMode, evalResult?.isFullyVisible, evalResult?.isPoseMatched]);

  // Breathing engine tick
  useEffect(() => {
    if (subTab !== "live" || trackingMode !== "breathing" || !isBreathingRunning) return;
    const pattern = selectedPose.breathingPattern || {
      inhaleSec: 4,
      holdInSec: 4,
      exhaleSec: 4,
      holdOutSec: 4,
      cycles: 6,
    };
    const id = setInterval(() => {
      setBreathingState((prev) => {
        const res = advanceBreathingState(prev, pattern, 1);
        if (res.phaseChanged) {
          playBreathingChime(res.state.phaseKey);
          if (voiceEnabled && res.voiceCue) {
            speak(res.voiceCue);
          }
        }
        if (res.completedJustNow) {
          setIsBreathingRunning(false);
        }
        return res.state;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [subTab, trackingMode, isBreathingRunning, selectedPose, voiceEnabled, speak]);

  const switchPose = (pose: YogaPose, durationSec?: number) => {
    // Archive current pose record if any hold time accumulated
    if (currentHoldTimeRef.current > 0) {
      const avg =
        accuracySamplesRef.current.length > 0
          ? Math.round(
              accuracySamplesRef.current.reduce((a, b) => a + b, 0) /
                accuracySamplesRef.current.length
            )
          : 0;
      setPracticedAsanas((prev) => [
        ...prev,
        {
          poseId: selectedPose.id,
          poseName: selectedPose.name,
          sanskritName: selectedPose.sanskritName,
          category: selectedPose.category,
          holdTimeSeconds: currentHoldTimeRef.current,
          accuracyPercentage: avg,
        },
      ]);
    }

    currentHoldTimeRef.current = 0;
    accuracySamplesRef.current = [];
    const dur = durationSec ?? pose.defaultHoldTimeSeconds ?? 30;
    setSelectedPose(pose);
    setTargetDuration(dur);
    setTimerRemaining(dur);
    setIsTimerRunning(false);
    setRepState(createInitialRepState(pose.repRule));
    setBreathingState(
      createInitialBreathingState(
        pose.breathingPattern || {
          inhaleSec: 4,
          holdInSec: 4,
          exhaleSec: 4,
          holdOutSec: 4,
          cycles: 6,
        }
      )
    );
    setIsBreathingRunning(false);
  };

  const handleEndSession = async (completed = true) => {
    setIsTimerRunning(false);
    setIsBreathingRunning(false);
    cancelSpeech();

    const avgAcc =
      accuracySamplesRef.current.length > 0
        ? Math.round(
            accuracySamplesRef.current.reduce((a, b) => a + b, 0) /
              accuracySamplesRef.current.length
          )
        : evalResult?.matchPercentage ?? 80;

    const held = Math.max(currentHoldTimeRef.current, targetDuration - timerRemaining);
    const calPerMin = selectedPose.caloriesPerMinute ?? 3.2;
    const caloriesEstimate = Number(((held / 60) * calPerMin).toFixed(1));

    const allRecords: AsanaPracticeRecord[] = [
      ...practicedAsanas,
      {
        poseId: selectedPose.id,
        poseName: selectedPose.name,
        sanskritName: selectedPose.sanskritName,
        category: selectedPose.category,
        holdTimeSeconds: held,
        repsCompleted: repState.totalRepsAcrossSets,
        cyclesCompleted: breathingState.cycle,
        accuracyPercentage: avgAcc,
      },
    ];

    await onMutate("saveYogaSession", {
      poseId: selectedPose.id,
      poseName:
        allRecords.length > 1
          ? allRecords.map((r) => r.poseName).join(", ")
          : selectedPose.name,
      category: selectedPose.category || "yoga",
      asanasPracticed: allRecords,
      plannedHoldTimeSeconds: targetDuration,
      actualHoldTimeSeconds: held,
      repsCompleted: repState.totalRepsAcrossSets,
      cyclesCompleted: breathingState.cycle,
      caloriesEstimate,
      accuracyPercentage: avgAcc,
      startedAt: sessionStartTime,
      endedAt: new Date().toISOString(),
      completed,
    });

    setSessionCompletedBanner(
      `Saved "${selectedPose.name}" (${held}s, ${avgAcc}% accuracy) to Yoga History & Health Workouts!`
    );
    currentHoldTimeRef.current = 0;
    accuracySamplesRef.current = [];
    setPracticedAsanas([]);
    setSessionStartTime(new Date().toISOString());
  };

  // Hands-free Voice Commands
  const { isListening, toggleListening } = useSpeechRecognition(
    {
      onStartPose: (poseId) => {
        const match = ALL_ACTIVITIES.find((p) => p.id === poseId);
        if (match) {
          switchPose(match);
          speak(`Starting ${match.name}`);
        }
      },
      onNextPose: () => {
        const idx = ALL_ACTIVITIES.findIndex((p) => p.id === selectedPose.id);
        const next = ALL_ACTIVITIES[(idx + 1) % ALL_ACTIVITIES.length];
        switchPose(next);
        speak(`Switching to ${next.name}`);
      },
      onPrevPose: () => {
        const idx = ALL_ACTIVITIES.findIndex((p) => p.id === selectedPose.id);
        const prev = ALL_ACTIVITIES[(idx - 1 + ALL_ACTIVITIES.length) % ALL_ACTIVITIES.length];
        switchPose(prev);
        speak(`Switching to ${prev.name}`);
      },
      onSetTimer: (sec) => {
        setTargetDuration(sec);
        setTimerRemaining(sec);
        speak(`Timer set to ${sec} seconds`);
      },
      onPauseTimer: () => {
        setIsTimerRunning(false);
        speak("Timer paused");
      },
      onResumeTimer: () => {
        setIsTimerRunning(true);
        speak("Starting timer");
      },
      onResetTimer: () => {
        setTimerRemaining(targetDuration);
        setIsTimerRunning(false);
      },
      onStopSession: () => {
        handleEndSession(true);
      },
      onQueryPosture: () => {
        if (evalResult?.voiceCorrection) speak(evalResult.voiceCorrection);
        else if (evalResult?.isPoseMatched) speak("Your posture looks aligned!");
      },
      onEnableAutoDetect: () => setIsAutoDetect(true),
      onDisableAutoDetect: () => setIsAutoDetect(false),
      onToggleAutoDetect: () => setIsAutoDetect((v) => !v),
      onQueryCurrentPose: () => speak(`Current pose is ${selectedPose.name}`),
    },
    subTab === "live",
    ALL_ACTIVITIES
  );

  // Filtered library activities
  const filteredPoses = useMemo(() => {
    return ALL_ACTIVITIES.filter((p) => {
      if (catFilter !== "all" && (p.category || "yoga") !== catFilter) return false;
      if (diffFilter !== "all" && p.difficulty !== diffFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.sanskritName.toLowerCase().includes(q) ||
          p.targetAreas.some((a) => a.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [catFilter, diffFilter, search]);

  // === IMAGE RECOGNIZER STATE ===
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isImgProcessing, setIsImgProcessing] = useState(false);
  const [imgResult, setImgResult] = useState<{
    topCandidate: AutoPoseCandidate | null;
    candidates: AutoPoseCandidate[];
    landmarks: Landmark[] | null;
  } | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const imgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setImgResult(null);
    };
    reader.readAsDataURL(file);
  };

  const analyzeStaticImage = async () => {
    if (!imgRef.current || !imageSrc) return;
    setIsImgProcessing(true);

    const runOnPose = (PoseCtor: any) => {
      const pose = new PoseCtor({
        locateFile: (file: string) => `./mediapipe/pose/${file}`,
      });
      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: false,
        enableSegmentation: false,
        minDetectionConfidence: 0.3,
        minTrackingConfidence: 0.3,
      });
      pose.onResults((results: any) => {
        const lm: Landmark[] | null = results.poseLandmarks ?? null;
        if (lm && lm.length > 0) {
          const rec = recognizeUserPose(lm, ALL_ACTIVITIES);
          setImgResult({
            topCandidate: rec.detectedCandidate,
            candidates: rec.topCandidates,
            landmarks: lm,
          });
          const canvas = imgCanvasRef.current;
          const img = imgRef.current;
          if (canvas && img) {
            canvas.width = img.naturalWidth || 640;
            canvas.height = img.naturalHeight || 480;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              const ev = rec.detectedCandidate ? evaluatePose(lm, rec.detectedCandidate.pose) : null;
              renderSkeleton(ctx, lm, ev?.jointEvaluations ?? {}, canvas.width, canvas.height);
            }
          }
        } else {
          setImgResult({ topCandidate: null, candidates: [], landmarks: null });
        }
        setIsImgProcessing(false);
        try {
          pose.close();
        } catch {
          // ignore
        }
      });
      pose.send({ image: imgRef.current });
    };

    if ((window as any).Pose) {
      runOnPose((window as any).Pose);
    } else {
      const script = document.createElement("script");
      script.src = "./mediapipe/pose/pose.js";
      script.onload = () => {
        if ((window as any).Pose) runOnPose((window as any).Pose);
        else setIsImgProcessing(false);
      };
      script.onerror = () => setIsImgProcessing(false);
      document.head.appendChild(script);
    }
  };

  // History metrics
  const yogaSessions: YogaSessionRecord[] = data.yogaSessions || [];
  const totalSec = yogaSessions.reduce((s, x) => s + (x.actualHoldTimeSeconds || 0), 0);
  const avgAcc =
    yogaSessions.length > 0
      ? Math.round(
          yogaSessions.reduce((s, x) => s + (x.accuracyPercentage || 0), 0) /
            yogaSessions.length
        )
      : 0;

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden p-6 gap-5">
      {/* Header & Sub-Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-orange-400">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>AI Exercise Coach • Workouts, Yoga &amp; Breathing</span>
          </div>
          <h1 className="text-[22px] font-semibold tracking-tight">
            Exercise AI Form &amp; Fitness Studio
          </h1>
        </div>

        <div className="flex items-center gap-1.5 neu-inset p-1 rounded-2xl">
          {[
            { id: "library" as YogaSubTab, label: "Exercise Library", icon: BookOpen },
            { id: "live" as YogaSubTab, label: "Live AI Coach", icon: Camera },
            { id: "image" as YogaSubTab, label: "Image Analyzer", icon: ImageIcon },
            { id: "history" as YogaSubTab, label: "History", icon: History },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-[12.5px] flex items-center gap-1.5 transition-all cursor-pointer ${
                subTab === tab.id
                  ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white font-medium shadow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* === TAB 1: POSE & WORKOUT LIBRARY === */}
      {subTab === "library" && (
        <div className="flex-1 overflow-y-auto space-y-5 pr-1">
          {/* Controls */}
          <div className="neu-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[200px] neu-inset rounded-xl px-3 py-2 flex items-center gap-2">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search workouts, yoga poses, squats, push-ups, breathing..."
                className="w-full bg-transparent text-[13px] outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All", icon: Sparkles },
                  { id: "yoga", label: "Yoga", icon: Flower2 },
                  { id: "workout", label: "Workouts", icon: Dumbbell },
                  { id: "breathing", label: "Breathing", icon: Wind },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCatFilter(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-[12px] flex items-center gap-1 cursor-pointer ${
                    catFilter === c.id ? "bg-orange-500 text-white font-medium" : "neu-btn text-zinc-300"
                  }`}
                >
                  <c.icon className="w-3.5 h-3.5" />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as typeof diffFilter)}
              className="neu-inset rounded-xl px-3 py-2 text-[12.5px] outline-none"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <button
              onClick={() => setShowWeeklyPlan((v) => !v)}
              className="neu-btn px-3.5 py-2 rounded-xl text-[12.5px] text-orange-400 cursor-pointer"
            >
              {showWeeklyPlan ? "Hide Weekly Plan" : "Weekly Plan"}
            </button>
          </div>

          {showWeeklyPlan && (
            <WeeklyPlanSection
              plan={weeklyPlan}
              allPoses={ALL_ACTIVITIES}
              selectedDay={selectedPlanDay}
              onSelectDay={setSelectedPlanDay}
              onUpdatePlan={(next) => {
                setWeeklyPlan(next);
                localStorage.setItem("taskora_yoga_weekly_plan", JSON.stringify(next));
              }}
              onResetDefaultPlan={() => {
                const def = createDefaultWeeklyPlan();
                setWeeklyPlan(def);
                localStorage.setItem("taskora_yoga_weekly_plan", JSON.stringify(def));
              }}
              onStartPlaylist={(playlist) => {
                setActivePlaylist(playlist);
                setPlaylistIndex(0);
                if (playlist.items[0]) {
                  switchPose(playlist.items[0].pose, playlist.items[0].customDurationSeconds);
                  setSubTab("live");
                }
              }}
            />
          )}

          {/* Grid of Poses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-6">
            {filteredPoses.map((pose) => (
              <div
                key={pose.id}
                className="neu-card rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-orange-500/40 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="h-36 rounded-xl neu-inset flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={pose.referenceImage}
                      alt={pose.name}
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.dataset.fallback) {
                          img.dataset.fallback = "1";
                          img.src = `./poses/${pose.id}.svg`;
                        } else {
                          img.style.display = "none";
                        }
                      }}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[14px] font-semibold truncate">{pose.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 capitalize shrink-0">
                        {pose.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/[0.06] text-zinc-300 capitalize">
                        {pose.category || "yoga"}
                      </span>
                      <span className="text-[11px] text-zinc-400 truncate">
                        {pose.sanskritName}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-zinc-400 line-clamp-2 mt-1">
                      {pose.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    switchPose(pose, pose.defaultHoldTimeSeconds);
                    setSessionCompletedBanner(null);
                    setSubTab("live");
                  }}
                  className="w-full py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:opacity-95 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Start with AI Coach</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === TAB 2: LIVE AI CAMERA COACH === */}
      {subTab === "live" && (
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {sessionCompletedBanner && (
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/40 px-4 py-3 flex items-center justify-between text-[13px] text-emerald-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {sessionCompletedBanner}
              </span>
              <button
                onClick={() => setSessionCompletedBanner(null)}
                className="text-xs underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {activePlaylist && (
            <div className="neu-card rounded-2xl px-4 py-2.5 flex items-center justify-between text-[12.5px]">
              <span>
                Playlist Item {playlistIndex + 1}/{activePlaylist.items.length}:{" "}
                <strong className="text-orange-400">{selectedPose.name}</strong>
              </span>
              {playlistIndex + 1 < activePlaylist.items.length && (
                <button
                  onClick={() => {
                    const nextIdx = playlistIndex + 1;
                    const nextItem = activePlaylist.items[nextIdx];
                    setPlaylistIndex(nextIdx);
                    switchPose(nextItem.pose, nextItem.customDurationSeconds);
                  }}
                  className="px-3 py-1 rounded-lg bg-orange-500 text-white text-[12px] cursor-pointer"
                >
                  Next Asana
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Camera + Skeleton */}
            <div className="lg:col-span-7 space-y-4">
              <CameraFeed
                videoRef={videoRef}
                landmarks={landmarks}
                evalResult={evalResult}
                isLoading={isLoading}
                cameraError={cameraError}
                fps={fps}
                pose={selectedPose}
                allPoses={ALL_ACTIVITIES}
                onPoseChange={(id) => {
                  const found = ALL_ACTIVITIES.find((p) => p.id === id);
                  if (found) switchPose(found);
                }}
                isAutoDetectActive={isAutoDetect}
                onToggleAutoDetect={() => setIsAutoDetect((v) => !v)}
                detectedPoseName={detectedPoseName}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 neu-card rounded-2xl px-4 py-2.5 text-[12px]">
                <div className="flex items-center gap-2">
                  <span>Hold Duration:</span>
                  {[20, 30, 45, 60].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => {
                        setTargetDuration(sec);
                        setTimerRemaining(sec);
                      }}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                        targetDuration === sec
                          ? "bg-orange-500 text-white font-medium"
                          : "neu-inset text-zinc-300"
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className="neu-btn px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-orange-400 cursor-pointer"
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{voiceEnabled ? "Voice Coach On" : "Muted"}</span>
                </button>
              </div>
            </div>

            {/* Right: Controls, HUD, Reference */}
            <div className="lg:col-span-5 space-y-4">
              {trackingMode === "breathing" ? (
                <BreathingPacer
                  name={selectedPose.name}
                  pattern={
                    selectedPose.breathingPattern || {
                      inhaleSec: 4,
                      holdInSec: 4,
                      exhaleSec: 4,
                      holdOutSec: 4,
                      cycles: 6,
                    }
                  }
                  state={breathingState}
                  isRunning={isBreathingRunning}
                  onToggle={() => setIsBreathingRunning((v) => !v)}
                  onReset={() => {
                    setIsBreathingRunning(false);
                    setBreathingState(
                      createInitialBreathingState(
                        selectedPose.breathingPattern || {
                          inhaleSec: 4,
                          holdInSec: 4,
                          exhaleSec: 4,
                          holdOutSec: 4,
                          cycles: 6,
                        }
                      )
                    );
                  }}
                  onEndSession={() => handleEndSession(true)}
                />
              ) : (
                <>
                  {trackingMode === "reps" && selectedPose.repRule && (
                    <WorkoutHUD
                      name={selectedPose.name}
                      rule={selectedPose.repRule}
                      state={repState}
                      onSkipRest={() =>
                        setRepState((prev) => ({
                          ...prev,
                          isResting: false,
                          restRemaining: 0,
                          feedbackCue: selectedPose.repRule?.cueDown || "Ready!",
                        }))
                      }
                      onReset={() => {
                        setIsTimerRunning(false);
                        setRepState(createInitialRepState(selectedPose.repRule));
                      }}
                      onEndSession={() => handleEndSession(true)}
                      isListening={isListening}
                      onToggleVoice={toggleListening}
                    />
                  )}

                  <CorrectionBanner
                    correctionText={evalResult?.activeCorrection ?? null}
                    isMatched={evalResult?.isPoseMatched ?? false}
                    isFullyVisible={evalResult?.isFullyVisible ?? false}
                    timerRemaining={timerRemaining}
                    plannedDuration={targetDuration}
                    isTimerRunning={isTimerRunning}
                    onToggleTimer={() => setIsTimerRunning((v) => !v)}
                    onResetTimer={() => {
                      setIsTimerRunning(false);
                      setTimerRemaining(targetDuration);
                    }}
                    onEndSession={() => handleEndSession(true)}
                    isListening={isListening}
                    onToggleVoice={toggleListening}
                    onOpenReplay={
                      replayFramesRef.current.length > 0
                        ? () => setIsReplayOpen(true)
                        : undefined
                    }
                  />
                </>
              )}

              <ReferencePanel
                pose={selectedPose}
                evalResult={evalResult}
                isOpen={isReferenceOpen}
                onToggle={() => setIsReferenceOpen((o) => !o)}
              />
            </div>
          </div>

          <InstantReplayModal
            isOpen={isReplayOpen}
            onClose={() => setIsReplayOpen(false)}
            frames={replayFramesRef.current}
            asanaName={selectedPose.name}
          />
        </div>
      )}

      {/* === TAB 3: IMAGE POSE ANALYZER === */}
      {subTab === "image" && (
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5 pr-1">
          <div className="lg:col-span-7 neu-card rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold">Upload Exercise Image for AI Detection</h2>
              <label className="px-3.5 py-2 rounded-xl bg-orange-500 text-white text-[12px] font-medium flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Choose Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadImage}
                  className="hidden"
                />
              </label>
            </div>

            <div className="relative flex-1 min-h-[340px] rounded-2xl neu-inset flex items-center justify-center overflow-hidden">
              {imageSrc ? (
                <>
                  <img
                    ref={imgRef}
                    src={imageSrc}
                    alt="Uploaded pose"
                    className="max-h-[420px] max-w-full object-contain"
                  />
                  <canvas
                    ref={imgCanvasRef}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />
                </>
              ) : (
                <div className="text-center text-zinc-500 text-[13px] space-y-2">
                  <ImageIcon className="w-10 h-10 mx-auto opacity-40" />
                  <p>Upload any workout or yoga photo to detect the exercise &amp; skeleton</p>
                </div>
              )}
            </div>

            {imageSrc && (
              <button
                onClick={analyzeStaticImage}
                disabled={isImgProcessing}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-medium text-[13px] cursor-pointer disabled:opacity-50"
              >
                {isImgProcessing ? "Analyzing Pose Landmarks..." : "Analyze Pose with AI"}
              </button>
            )}
          </div>

          <div className="lg:col-span-5 neu-card rounded-2xl p-5 space-y-4">
            <h2 className="text-[15px] font-semibold">Detection Results</h2>
            {imgResult ? (
              imgResult.topCandidate ? (
                <div className="space-y-4">
                  <div className="neu-inset rounded-2xl p-4 space-y-1">
                    <div className="text-[11px] uppercase text-orange-400 font-semibold">
                      Top Match ({Math.round(imgResult.topCandidate.matchPercentage)}%)
                    </div>
                    <div className="text-[18px] font-bold">{imgResult.topCandidate.pose.name}</div>
                    <div className="text-[12px] text-zinc-400">
                      {imgResult.topCandidate.pose.sanskritName}
                    </div>
                    <button
                      onClick={() => {
                        switchPose(imgResult.topCandidate!.pose);
                        setSubTab("live");
                      }}
                      className="mt-3 px-4 py-1.5 rounded-xl bg-orange-500 text-white text-[12px] font-medium cursor-pointer"
                    >
                      Practice This Exercise Live
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[12px] text-zinc-400 font-medium">Other Candidates</div>
                    {imgResult.candidates.slice(1, 5).map((c) => (
                      <div
                        key={c.pose.id}
                        className="neu-inset rounded-xl px-3 py-2 flex items-center justify-between text-[12.5px]"
                      >
                        <span>{c.pose.name}</span>
                        <span className="text-orange-400 font-medium">{Math.round(c.matchPercentage)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-[13px] text-zinc-400">
                  No clear human body landmarks detected in this image. Try a full-body photo.
                </div>
              )
            ) : (
              <div className="text-[13px] text-zinc-500">
                Upload an image and click "Analyze Pose with AI" to see joint evaluation and pose classification.
              </div>
            )}
          </div>
        </div>
      )}

      {/* === TAB 4: SESSION HISTORY === */}
      {subTab === "history" && (
        <div className="flex-1 overflow-y-auto space-y-5 pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="neu-card rounded-2xl p-4">
              <div className="text-[12px] text-zinc-400 flex items-center justify-between">
                <span>Total Sessions</span>
                <Activity className="w-4 h-4 text-orange-400" />
              </div>
              <div className="text-[24px] font-bold mt-1">{yogaSessions.length}</div>
            </div>
            <div className="neu-card rounded-2xl p-4">
              <div className="text-[12px] text-zinc-400 flex items-center justify-between">
                <span>Total Practice Time</span>
                <Clock className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-[24px] font-bold mt-1">
                {Math.floor(totalSec / 60)}m {totalSec % 60}s
              </div>
            </div>
            <div className="neu-card rounded-2xl p-4">
              <div className="text-[12px] text-zinc-400 flex items-center justify-between">
                <span>Average Accuracy</span>
                <Award className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-[24px] font-bold mt-1 text-emerald-400">{avgAcc}%</div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <h2 className="text-[15px] font-semibold">Saved Exercise &amp; Workout Sessions</h2>
            {yogaSessions.length > 0 && (
              <button
                onClick={() => onMutate("clearYogaSessions")}
                className="neu-btn px-3 py-1.5 rounded-xl text-[12px] text-rose-400 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear History
              </button>
            )}
          </div>

          {yogaSessions.length === 0 ? (
            <div className="neu-card rounded-2xl p-10 text-center text-zinc-500 text-[13px]">
              No Exercise AI sessions recorded yet. Start a Live AI Coach session to track your workouts, yoga, or breathing!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6">
              {yogaSessions.map((sess) => {
                const matchPose = ALL_ACTIVITIES.find((p) => p.id === sess.poseId);
                return (
                  <div key={sess.id} className="neu-card rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[14.5px] font-semibold">{sess.poseName}</div>
                        <div className="text-[11.5px] text-zinc-400">
                          {new Date(sess.startedAt).toLocaleString()}
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 text-[11.5px] font-semibold">
                        {sess.accuracyPercentage}% accuracy
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[12px] text-zinc-300 pt-1">
                      <span>
                        Duration: {sess.actualHoldTimeSeconds}s • {sess.caloriesEstimate} kcal
                      </span>
                      {matchPose && (
                        <button
                          onClick={() => {
                            switchPose(matchPose);
                            setSubTab("live");
                          }}
                          className="text-orange-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Practice Again
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
