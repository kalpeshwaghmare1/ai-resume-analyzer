import React from 'react';

interface ScoreBreakdownProps {
  breakdown: {
    contactInfo: number;
    skills: number;
    experience: number;
    education: number;
    keywords: number;
    formatting: number;
  };
}

const ScoreBreakdown = React.memo(function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  const categories = [
    { label: 'Contact Info', score: breakdown.contactInfo, max: 10, icon: 'contact_mail' },
    { label: 'Skills', score: breakdown.skills, max: 20, icon: 'psychology' },
    { label: 'Experience', score: breakdown.experience, max: 25, icon: 'work' },
    { label: 'Education', score: breakdown.education, max: 15, icon: 'school' },
    { label: 'Keywords', score: breakdown.keywords, max: 15, icon: 'key' },
    { label: 'Formatting', score: breakdown.formatting, max: 15, icon: 'format_paint' },
  ];

  return (
    <div className="col-span-12 lg:col-span-7 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm flex flex-col">
      <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-lg flex items-center gap-sm">
        <span className="material-symbols-outlined text-[20px]">analytics</span>
        Score Breakdown
      </h3>
      <div className="flex flex-col gap-md flex-grow justify-center">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex flex-col gap-xs">
            <div className="flex justify-between items-center text-label-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">{cat.icon}</span>
                {cat.label}
              </div>
              <span className="font-semibold text-on-surface">{cat.score} <span className="text-secondary text-label-sm font-normal">/ {cat.max}</span></span>
            </div>
            <div className="w-full bg-surface-variant rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${(cat.score / cat.max) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ScoreBreakdown;
