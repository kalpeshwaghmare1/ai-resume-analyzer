import React from 'react';

interface ATSScoreProps {
  score: number;
  health: 'Excellent' | 'Good' | 'Needs Improvement';
  keywordsScore: number;
  structureScore: number;
  readabilityScore: number;
  quickInsights?: { type: 'positive' | 'negative' | 'neutral'; text: string }[];
}

const ATSScore = React.memo(function ATSScore({ score, health, keywordsScore, structureScore, readabilityScore, quickInsights }: ATSScoreProps) {
  const dashArray = 251.2;
  const dashOffset = dashArray - (dashArray * score) / 100;
  
  const healthColor = health === 'Excellent' ? 'tertiary' : health === 'Good' ? '[#f59e0b]' : 'error';
  const healthIcon = health === 'Excellent' ? 'verified' : health === 'Good' ? 'check_circle' : 'warning';

  return (
    <div className="col-span-12 lg:col-span-5 bg-surface border border-outline-variant/30 rounded-xl p-xl flex flex-col justify-center items-center gap-xl shadow-sm">
      <div className="flex flex-col items-center gap-lg w-full">
        <div className="relative">
          <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
            <circle className="text-surface-variant stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeWidth="8"></circle>
            <circle className="text-primary stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeLinecap="round" strokeWidth="8" style={{ strokeDasharray: dashArray, strokeDashoffset: dashOffset, transition: 'stroke-dashoffset 1s ease-in-out' }}></circle>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[56px] font-bold text-on-surface drop-shadow-sm tracking-tighter">{score}</span>
          </div>
        </div>
        <div className="bg-surface-container-high bg-opacity-50 px-md py-1 rounded-full border border-outline-variant">
          <span className="text-label-sm font-label-sm text-secondary">ATS Compatibility Score</span>
        </div>
      </div>
      <div className="flex flex-col z-10 w-full pt-lg border-t border-outline-variant/20">
        <div className="flex items-center justify-between gap-md mb-lg">
          <div className="flex items-center gap-sm">
              <span className={`bg-${healthColor} bg-opacity-10 text-${healthColor} px-md py-1 rounded-full font-label-sm text-label-sm border border-${healthColor}/20 flex items-center gap-xs`}>
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>{healthIcon}</span> {health}
              </span>
          </div>
          <div className="flex flex-col gap-1 flex-1 max-w-[120px]">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">
              <span>Health Indicator</span>
            </div>
            <div className="w-full bg-gradient-to-r from-error via-[#f59e0b] to-tertiary rounded-full h-1.5 relative opacity-80">
              <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full shadow-sm border border-outline-variant transition-all duration-1000 flex items-center justify-center" style={{ left: `${Math.max(0, Math.min(100, score))}%`, transform: 'translate(-50%, -50%)' }}>
                <div className={`w-2 h-2 rounded-full bg-${healthColor}`}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-md mb-lg">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-secondary">Keywords</span>
            <span className="text-label-md font-semibold text-on-surface">{keywordsScore}<span className="text-secondary font-normal">/15</span></span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-secondary">Structure</span>
            <span className="text-label-md font-semibold text-on-surface">{structureScore}<span className="text-secondary font-normal">/40</span></span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-secondary">Formatting</span>
            <span className="text-label-md font-semibold text-on-surface">{readabilityScore}<span className="text-secondary font-normal">/15</span></span>
          </div>
        </div>
        <div className="flex flex-col gap-sm">
          {quickInsights && quickInsights.length > 0 ? (
            quickInsights.map((insight, index) => (
              <div key={index} className="flex items-center gap-sm text-body-sm text-on-surface-variant">
                <span className={`material-symbols-outlined text-[18px] ${insight.type === 'positive' ? 'text-tertiary' : insight.type === 'negative' ? 'text-error' : 'text-[#f59e0b]'}`}>
                  {insight.type === 'positive' ? 'check_circle' : insight.type === 'negative' ? 'warning' : 'info'}
                </span> {insight.text}
              </div>
            ))
          ) : (
            <div className="flex items-center gap-sm text-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-tertiary text-[18px]">check_circle</span> Parsed {score}% of requested rules successfully
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default ATSScore;
