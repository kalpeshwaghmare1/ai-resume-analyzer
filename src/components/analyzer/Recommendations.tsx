import React from 'react';

interface Recommendation {
  priority: 'High' | 'Medium' | 'Low';
  message: string;
}

interface RecommendationsProps {
  recommendations: Recommendation[];
  isAILoading?: boolean;
}

const Recommendations = React.memo(function Recommendations({ recommendations, isAILoading }: RecommendationsProps) {
  return (
    <div className="col-span-12 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm">
      <div className="flex justify-between items-center mb-lg">
        <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider flex items-center gap-sm">
          <span className="material-symbols-outlined text-[20px]">fact_check</span>
          Actionable Recommendations
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {recommendations.map((rec, index) => (
          <div key={index} className="flex items-start gap-md p-md rounded-lg border border-outline-variant/30 bg-surface hover:bg-surface-container-lowest transition-colors shadow-sm">
            <div className="mt-1 flex-shrink-0">
              <span className={`material-symbols-outlined text-[20px] ${rec.priority === 'High' ? 'text-error' : rec.priority === 'Medium' ? 'text-[#f59e0b]' : 'text-primary'}`}>
                {rec.priority === 'High' ? 'error' : rec.priority === 'Medium' ? 'warning' : 'lightbulb'}
              </span>
            </div>
            <div className="flex flex-col gap-xs">
              <div className="flex items-center gap-xs mb-1">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-xs py-[2px] rounded ${rec.priority === 'High' ? 'bg-error/10 text-error' : rec.priority === 'Medium' ? 'bg-[#f59e0b]/10 text-[#f59e0b]' : 'bg-primary/10 text-primary'}`}>
                  {rec.priority} Priority
                </span>
              </div>
              <span className="font-body-md text-body-md text-on-surface">{rec.message}</span>
            </div>
          </div>
        ))}
        {recommendations.length === 0 && (
          <div className="w-full col-span-2">
            {isAILoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg w-full opacity-60">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start gap-md p-md rounded-lg border border-outline-variant/20 bg-surface shadow-sm">
                    <div className="w-5 h-5 rounded-full bg-outline-variant/20 animate-pulse flex-shrink-0 mt-1"></div>
                    <div className="flex flex-col gap-2 flex-1 mt-1">
                      <div className="h-4 bg-outline-variant/20 rounded animate-pulse w-[30%] mb-1"></div>
                      <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[90%]"></div>
                      <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[60%]"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-on-surface-variant italic text-sm">No recommendations available.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

export default Recommendations;
