import React, { useRef, useEffect } from 'react';
import { Landmark } from '../poseEngine/angleCalculator';
import { PoseEvaluationResult, YogaPose } from '../types';
import { renderSkeleton } from '../poseEngine/skeletonRenderer';
import { AlertCircle, CheckCircle2, UserX, Camera, Sparkles, Wand2, ChevronDown, Activity } from 'lucide-react';

interface CameraFeedProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  landmarks: Landmark[] | null;
  evalResult: PoseEvaluationResult | null;
  isLoading: boolean;
  cameraError: string | null;
  fps: number;
  pose?: YogaPose | null;
  allPoses?: YogaPose[];
  onPoseChange?: (poseId: string) => void;
  isAutoDetectActive?: boolean;
  onToggleAutoDetect?: () => void;
  detectedPoseName?: string | null;
  divergenceNotice?: string | null;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({
  videoRef,
  landmarks,
  evalResult,
  isLoading,
  cameraError,
  fps,
  pose,
  allPoses = [],
  onPoseChange,
  isAutoDetectActive = false,
  onToggleAutoDetect,
  detectedPoseName,
  divergenceNotice,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Match canvas coordinate space to display size
    const width = canvas.clientWidth || 640;
    const height = canvas.clientHeight || 480;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    if (landmarks && evalResult) {
      renderSkeleton(ctx, landmarks, evalResult.jointEvaluations, width, height);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }, [landmarks, evalResult]);

  const isMatched = evalResult?.isPoseMatched ?? false;
  const isFullyVisible = evalResult?.isFullyVisible ?? false;
  const alignedCount = evalResult?.aligned17Count ?? (isMatched ? 17 : 12);
  const keypointsList = evalResult?.keypoints17 || [];

  return (
    <div className="relative w-full aspect-video md:aspect-[4/3] lg:aspect-video bg-wellness-dark rounded-3xl overflow-hidden shadow-2xl border-4 border-wellness-sand/80">
      {/* Underlying Video Stream */}
      <video
        ref={videoRef}
        playsInline
        muted
        autoPlay
        className="w-full h-full object-cover transform -scale-x-100"
      />

      {/* Skeleton Canvas Overlay (Mirrored to align with user webcam) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover transform -scale-x-100 pointer-events-none z-10"
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-wellness-dark/85 backdrop-blur-sm flex flex-col items-center justify-center text-white z-30">
          <div className="w-12 h-12 border-4 border-wellness-sage border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-base font-bold">Initializing camera &amp; 17-point pose analyzer...</p>
          <p className="text-xs text-wellness-sageLight/80 mt-1">Stand back so your body keypoints are visible</p>
        </div>
      )}

      {/* Camera Error Notification */}
      {cameraError && (
        <div className="absolute top-4 left-4 right-4 bg-rose-600/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl text-xs flex items-center gap-2 shadow-xl z-30">
          <Camera className="w-5 h-5 shrink-0" />
          <span className="font-semibold">{cameraError}</span>
        </div>
      )}

      {/* IN-CAMERA STYLED POSE TITLE BAR & HUD */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-black/80 backdrop-blur-md border border-white/20 rounded-2xl p-3 sm:px-5 sm:py-3 shadow-2xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Sparkles className="w-5 h-5 text-emerald-200" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                {isAutoDetectActive ? 'AI Auto Asana Scanner' : 'Active Asana Practice'}
              </span>
              <span className="text-[9px] bg-white/20 text-white font-extrabold px-2 py-0.5 rounded-full border border-white/30">
                17-Point Body Vision
              </span>
              {fps > 0 && (
                <span className="text-[9px] font-mono text-white/70">
                  {fps} FPS
                </span>
              )}
            </div>

            {/* In-Camera Asana Dropdown / Title */}
            <div className="flex items-center gap-2">
              {allPoses.length > 0 && onPoseChange ? (
                <div className="relative inline-block max-w-full">
                  <select
                    value={pose?.id || ''}
                    onChange={(e) => onPoseChange(e.target.value)}
                    className="font-serif text-lg sm:text-2xl lg:text-3xl font-black text-white bg-transparent pr-7 cursor-pointer focus:outline-none hover:text-emerald-300 leading-tight appearance-none truncate"
                  >
                    {allPoses.map((p) => (
                      <option key={p.id} value={p.id} className="bg-wellness-dark text-white font-sans text-sm">
                        {p.name} ({p.sanskritName})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-emerald-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              ) : (
                <h2 className="font-serif text-lg sm:text-2xl font-black text-white truncate">
                  {pose?.name} <span className="text-emerald-400 italic font-normal text-sm">({pose?.sanskritName})</span>
                </h2>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Auto-Detect Toggle & Asana State Alert */}
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          {/* AI Auto Recognition Toggle Button */}
          {onToggleAutoDetect && (
            <button
              onClick={onToggleAutoDetect}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
                isAutoDetectActive
                  ? 'bg-emerald-500 text-black border border-emerald-300 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
              title="Toggle AI Auto Asana Recognition"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>{isAutoDetectActive ? 'Auto: Active' : 'Auto Detect'}</span>
            </button>
          )}

          {/* Form State Alert Badge */}
          {!isFullyVisible ? (
            <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/95 text-white font-black text-xs sm:text-sm tracking-wider flex items-center gap-1.5 shadow-xl border border-amber-300">
              <UserX className="w-4 h-4" />
              <span>OUT OF FRAME</span>
            </div>
          ) : isMatched ? (
            <div className="px-3.5 py-1.5 rounded-xl bg-emerald-600/95 text-white font-black text-xs sm:text-sm tracking-wider flex items-center gap-1.5 shadow-xl border border-emerald-300 animate-pulse">
              <CheckCircle2 className="w-4 h-4" />
              <span>CORRECT ASANA</span>
            </div>
          ) : (
            <div className="px-3.5 py-1.5 rounded-xl bg-rose-600/95 text-white font-black text-xs sm:text-sm tracking-wider flex items-center gap-1.5 shadow-xl border border-rose-300">
              <AlertCircle className="w-4 h-4" />
              <span>WRONG ASANA</span>
            </div>
          )}
        </div>
      </div>

      {/* Cross-Pose Divergence Alert Banner (When user does a different asana) */}
      {divergenceNotice && isFullyVisible && (
        <div className="absolute top-20 left-4 right-4 z-20 bg-amber-950/95 border-2 border-amber-400 text-amber-100 p-3 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 duration-300">
          <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 animate-bounce" />
          <div className="text-xs sm:text-sm font-bold leading-snug">
            <span className="text-amber-300 uppercase tracking-wide block text-[10px]">Alternative Asana Detected</span>
            {divergenceNotice}
          </div>
        </div>
      )}

      {/* Auto-Detected Pose Banner */}
      {isAutoDetectActive && detectedPoseName && (
        <div className="absolute top-20 right-4 z-20 bg-black/85 border border-emerald-400 text-emerald-300 px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-emerald-400" />
          <span>Recognized Asana: {detectedPoseName}</span>
        </div>
      )}

      {/* 17-Point Body Recognition HUD (Bottom Output Bar) */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 bg-black/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-xl text-xs font-black border border-emerald-500/40">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>17-Point Analysis: {alignedCount} / 17 Aligned</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-semibold text-white/80">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF66]" /> Aligned
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF1744]" /> Adjust Point
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" /> Tracking
            </span>
          </div>
        </div>

        <div className="text-xs font-mono font-bold text-emerald-400">
          {evalResult?.matchPercentage ?? 0}% Pose Score
        </div>
      </div>
    </div>
  );
};
