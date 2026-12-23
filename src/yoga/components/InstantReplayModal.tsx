import React, { useState, useEffect, useRef } from 'react';
import { Landmark } from '../poseEngine/angleCalculator';
import { renderSkeleton } from '../poseEngine/skeletonRenderer';
import { Play, Pause, RotateCcw, X, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export interface ReplayFrame {
  landmarks: Landmark[];
  jointEvaluations: Record<string, any>;
  matchPercentage: number;
  isPoseMatched: boolean;
  activeCorrection: string | null;
  timestamp: number;
}

interface InstantReplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  frames: ReplayFrame[];
  asanaName: string;
}

export const InstantReplayModal: React.FC<InstantReplayModalProps> = ({
  isOpen,
  onClose,
  frames,
  asanaName
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5, 1, 2
  const animRef = useRef<any>(null);

  // Reset index to start when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setIsPlaying(true);
    } else {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    }
  }, [isOpen]);

  // Frame animation loop
  useEffect(() => {
    if (!isOpen || frames.length === 0 || !isPlaying) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    let lastTime = performance.now();
    const interval = (1000 / 20) / playbackSpeed; // ~20 fps smooth playback

    const loop = (now: number) => {
      if (now - lastTime >= interval) {
        lastTime = now;
        setCurrentIndex(prev => {
          if (prev >= frames.length - 1) {
            return 0; // loop replay
          }
          return prev + 1;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOpen, isPlaying, playbackSpeed, frames.length]);

  // Render active frame onto canvas
  useEffect(() => {
    if (!isOpen || frames.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frame = frames[currentIndex];
    if (frame && frame.landmarks) {
      const width = canvas.width || 640;
      const height = canvas.height || 480;
      ctx.fillStyle = '#0F1E17';
      ctx.fillRect(0, 0, width, height);
      renderSkeleton(ctx, frame.landmarks, frame.jointEvaluations || {}, width, height);
    }
  }, [currentIndex, isOpen, frames]);

  if (!isOpen) return null;

  const currentFrame = frames[currentIndex] || frames[0];
  const totalFrames = frames.length;

  return (
    <div className="fixed inset-0 bg-wellness-dark/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-wellness-card border-2 border-wellness-sand rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-wellness-sand">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-emerald-200" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-700">
                Instant Asana Form Replay
              </span>
              <h3 className="font-serif text-lg font-black text-wellness-dark">
                {asanaName} Practice Review
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-wellness-sand/80 hover:bg-wellness-sand flex items-center justify-center text-wellness-dark transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video / Canvas Screen */}
        <div className="relative aspect-video w-full bg-wellness-dark rounded-2xl overflow-hidden border border-wellness-sand flex items-center justify-center">
          {frames.length === 0 ? (
            <div className="text-white/60 text-xs text-center p-6">
              No recent practice frames recorded yet.
            </div>
          ) : (
            <>
              <canvas
                ref={canvasRef}
                width={640}
                height={480}
                className="w-full h-full object-cover transform -scale-x-100"
              />

              {/* In-Replay HUD Badge */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span className="text-xs font-bold uppercase tracking-wider bg-black/75 backdrop-blur-xs text-white px-3 py-1 rounded-full border border-white/20">
                  Frame {currentIndex + 1} / {totalFrames}
                </span>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full flex items-center gap-1 border ${
                      currentFrame?.isPoseMatched
                        ? 'bg-emerald-600/90 text-white border-emerald-400'
                        : 'bg-rose-600/90 text-white border-rose-400'
                    }`}
                  >
                    {currentFrame?.isPoseMatched ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    <span>{currentFrame?.matchPercentage ?? 0}% Match</span>
                  </span>
                </div>
              </div>

              {/* Bottom Correction Text */}
              {currentFrame?.activeCorrection && (
                <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-xs text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold truncate border border-white/10">
                  {currentFrame.activeCorrection}
                </div>
              )}
            </>
          )}
        </div>

        {/* Playback Controls & Scrubber */}
        {frames.length > 0 && (
          <div className="space-y-3 pt-1">
            {/* Timeline Scrubber */}
            <div className="space-y-1">
              <input
                type="range"
                min="0"
                max={Math.max(0, totalFrames - 1)}
                value={currentIndex}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentIndex(parseInt(e.target.value, 10));
                }}
                className="w-full accent-emerald-600 h-2 bg-wellness-sand rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-wellness-dark/60 font-mono">
                <span>0.0s</span>
                <span>{(totalFrames / 12).toFixed(1)}s hold</span>
              </div>
            </div>

            {/* Buttons Bar */}
            <div className="flex items-center justify-between gap-3">
              {/* Play / Pause / Restart */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-wellness-dark text-white hover:bg-wellness-deepGreen text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentIndex(0);
                    setIsPlaying(true);
                  }}
                  className="p-2 rounded-xl bg-wellness-sand text-wellness-dark hover:bg-wellness-sand/80 text-xs font-semibold transition-all"
                  title="Restart Replay"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Buttons */}
              <div className="flex items-center gap-1 bg-wellness-sand/60 p-1 rounded-xl">
                {[1, 1.5, 2].map(speed => (
                  <button
                    key={speed}
                    onClick={() => setPlaybackSpeed(speed)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${
                      playbackSpeed === speed
                        ? 'bg-wellness-dark text-white shadow-2xs'
                        : 'text-wellness-dark/70 hover:text-wellness-dark'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>

              {/* Done Button */}
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-wellness-sand text-wellness-dark font-bold text-xs hover:bg-wellness-sand/80 transition-all"
              >
                Close Replay
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
