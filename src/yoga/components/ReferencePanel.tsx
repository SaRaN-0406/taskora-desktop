import React from 'react';
import { YogaPose, PoseEvaluationResult } from '../types';
import { ChevronDown, ChevronUp, CheckCircle, AlertTriangle, Activity } from 'lucide-react';

interface ReferencePanelProps {
  pose: YogaPose;
  evalResult: PoseEvaluationResult | null;
  isOpen: boolean;
  onToggle: () => void;
}

export const ReferencePanel: React.FC<ReferencePanelProps> = ({
  pose,
  evalResult,
  isOpen,
  onToggle,
}) => {
  const matchPct = evalResult?.matchPercentage ?? 0;
  const isMatched = evalResult?.isPoseMatched ?? false;

  return (
    <div className="bg-wellness-card border border-wellness-sand rounded-2xl shadow-sm overflow-hidden flex flex-col transition-all">
      {/* Header bar with toggle */}
      <div
        onClick={onToggle}
        className="p-4 bg-wellness-sageLight/50 flex items-center justify-between cursor-pointer select-none border-b border-wellness-sand"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-wellness-dark text-white flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-sm text-wellness-dark">
              {pose.category === 'workout'
                ? 'Workout Reference'
                : pose.category === 'breathing'
                ? 'Breathing Guide'
                : 'Asana Reference'}
            </h3>
            <p className="text-[11px] text-wellness-sage">{pose.name} ({pose.sanskritName})</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Live Match Badge */}
          <div
            className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors ${
              isMatched
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            <span>{matchPct}% Match</span>
          </div>

          <button className="text-wellness-dark/60 hover:text-wellness-dark p-1">
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="p-4 space-y-4">
          {/* Reference Image */}
          <div className="relative aspect-square max-w-[320px] mx-auto bg-wellness-bg rounded-2xl p-3 border-2 border-wellness-sand shadow-inner flex items-center justify-center overflow-hidden">
            {pose.referenceImage ? (
              <img
                src={pose.referenceImage}
                alt={`${pose.name} Alignment Reference`}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith('.svg')) {
                    target.src = `./poses/${pose.id}.svg`;
                  }
                }}
                className="w-full h-full object-contain drop-shadow-md hover:scale-105 transition-transform rounded-xl"
              />
            ) : (
              <div className="text-center px-4 text-wellness-dark/60 space-y-1">
                <p className="font-serif font-bold text-base text-wellness-dark">{pose.name}</p>
                <p className="text-xs italic text-wellness-sage">{pose.sanskritName}</p>
                <p className="text-[11px]">{pose.description}</p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-wellness-dark/90 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow">
              {pose.category === 'workout'
                ? 'WORKOUT FORM TARGET'
                : pose.category === 'breathing'
                ? 'POSTURE & BREATH'
                : 'REFERENCE ASANA POSTURE'}
            </div>
          </div>

          {/* Per-Joint Alignment Checklist */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-wellness-dark/70 mb-2">
              Joint Angle Requirements:
            </h4>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs">
              {Object.entries(pose.jointRules).map(([jointKey, rule]) => {
                const evalData = evalResult?.jointEvaluations?.[jointKey];
                const isCorrect = evalData?.status === 'correct';
                const isIncorrect = evalData?.status === 'incorrect';
                const currentAngle = evalData?.currentAngle;

                return (
                  <div
                    key={jointKey}
                    className={`p-2 rounded-lg border flex items-center justify-between transition-colors ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : isIncorrect
                        ? 'bg-rose-50/70 border-rose-200 text-rose-900'
                        : 'bg-wellness-bg/50 border-wellness-sand text-wellness-dark/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle className="w-3.5 h-3.5 text-wellness-correctGreen shrink-0" />
                      ) : isIncorrect ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-wellness-wrongRed shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-gray-400 shrink-0" />
                      )}
                      <div>
                        <span className="font-semibold capitalize">
                          {jointKey.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-[10px] text-gray-500 block">
                          Target: {rule.minAngle}&deg; &ndash; {rule.maxAngle}&deg;
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-bold text-xs">
                        {currentAngle !== null && currentAngle !== undefined ? `${currentAngle}°` : '—'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Safety Tip */}
          <div className="bg-wellness-terracottaLight/60 p-3 rounded-xl border border-wellness-terracotta/20 text-xs text-wellness-terracotta">
            <strong>Key Focus:</strong> {pose.safetyNote}
          </div>
        </div>
      )}
    </div>
  );
};
