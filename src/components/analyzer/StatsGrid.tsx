import React from 'react';

interface StatsGridProps {
  statistics: {
    wordCount: number;
    skillsFound: number;
    experienceSections: number;
    educationSections: number;
    missingKeywordsCount: number;
  };
}

const StatsGrid = React.memo(function StatsGrid({ statistics }: StatsGridProps) {
  const stats = [
    { label: 'Word Count', value: statistics.wordCount, icon: 'text_snippet' },
    { label: 'Skills Found', value: statistics.skillsFound, icon: 'code' },
    { label: 'Experience Sections', value: statistics.experienceSections, icon: 'work_history' },
    { label: 'Education Sections', value: statistics.educationSections, icon: 'school' },
    { label: 'Missing Keywords', value: statistics.missingKeywordsCount, icon: 'warning', highlight: statistics.missingKeywordsCount > 0 },
  ];

  return (
    <div className="col-span-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-md">
      {stats.map((stat, idx) => (
        <div key={idx} className={`bg-surface border ${stat.highlight ? 'border-[#f59e0b]' : 'border-outline-variant/30'} rounded-xl px-md py-sm flex items-center gap-md shadow-sm relative overflow-hidden`}>
          {stat.highlight && <div className="absolute inset-0 bg-[#f59e0b]/5 pointer-events-none"></div>}
          <div className={`w-8 h-8 rounded-full ${stat.highlight ? 'bg-[#f59e0b]/20 text-[#f59e0b]' : 'bg-primary/10 text-primary'} flex items-center justify-center relative z-10 flex-shrink-0`}>
            <span className="material-symbols-outlined text-[16px]">{stat.icon}</span>
          </div>
          <div className="flex flex-col z-10 overflow-hidden">
            <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold truncate">{stat.label}</span>
            <span className="text-xl font-bold text-on-surface leading-none mt-1">{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
});

export default StatsGrid;
