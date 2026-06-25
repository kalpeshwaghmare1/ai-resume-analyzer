import React from 'react';

interface ExecutiveSummaryProps {
  summary: string;
  isAILoading?: boolean;
}

const ExecutiveSummary = React.memo(function ExecutiveSummary({ summary, isAILoading }: ExecutiveSummaryProps) {
  return (
    <div className="col-span-12 lg:col-span-5 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm relative overflow-hidden">

       <div className="relative z-10">
        <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-md flex items-center gap-sm">
          <span className="material-symbols-outlined text-[20px]">subject</span>
          Executive Summary
        </h3>
        <div className="bg-surface-container/30 p-lg rounded-xl border border-outline-variant/30 min-h-[100px] flex flex-col justify-center">
          {isAILoading ? (
            <div className="w-full flex flex-col gap-3">
              <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-full"></div>
              <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[90%]"></div>
              <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[75%]"></div>
              <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[85%]"></div>
            </div>
          ) : (
            <p className="text-body-md text-on-surface-variant leading-relaxed whitespace-pre-wrap">
              {summary || 'AI analysis is temporarily unavailable.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
});

export default ExecutiveSummary;
