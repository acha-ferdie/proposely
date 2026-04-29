"use client";

import { useEffect, useState } from "react";

const stages = [
  "Analyzing your project...",
  "Crafting your narrative...",
  "Building your proposal...",
  "Finalizing details...",
];

export default function StepTwo() {
  const [stageIndex, setStageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stageDuration = 3500;
    const stageTimer = setInterval(() => {
      setStageIndex(prev => Math.min(prev + 1, stages.length - 1));
    }, stageDuration);

    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 92) return prev;
        return prev + Math.random() * 3;
      });
    }, 400);

    return () => {
      clearInterval(stageTimer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-10">
      {/* Animated logo */}
      <div className="relative">
        <div className="w-20 h-20 bg-neutral-900 rounded-3xl flex items-center justify-center animate-pulse">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
          Creating your proposal
        </h2>
        <p className="text-neutral-400 transition-all duration-500">
          {stages[stageIndex]}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-xs bg-neutral-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-neutral-900 rounded-full transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-neutral-300">Claude Opus 4.6 is writing your proposal&hellip;</p>
    </div>
  );
}
