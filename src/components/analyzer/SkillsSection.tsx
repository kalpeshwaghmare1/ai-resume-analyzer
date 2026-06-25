import React from 'react';

interface SkillsSectionProps {
  skills: {
    frontend: string[];
    backend: string[];
    tools: string[];
    database: string[];
    cloud: string[];
  };
  missingKeywords: string[];
  strengths?: { title: string; description: string }[];
  areasForImprovement?: { title: string; description: string }[];
  isAILoading?: boolean;
}

const SkillsSection = React.memo(function SkillsSection({ skills, missingKeywords, strengths, areasForImprovement, isAILoading }: SkillsSectionProps) {
  // Filter out empty categories
  const activeCategories = Object.entries(skills).filter(([_, categorySkills]) => categorySkills.length > 0);

  return (
    <>
      {/* Categorized Skills & Missing Keywords */}
      <div className="col-span-12 lg:col-span-7 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm">
        <div className="flex flex-col gap-2xl">
          {/* Found Skills Categories */}
          <div>
            <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-lg flex items-center gap-sm border-b border-outline-variant pb-sm">
              <span className="material-symbols-outlined text-[20px]">psychology</span>
              Found Skills
            </h3>
            <div className="flex flex-col gap-lg">
              {activeCategories.length > 0 ? (
                activeCategories.map(([category, categorySkills]) => (
                  <div key={category} className="flex flex-col gap-sm">
                    <span className="font-label-md text-label-md text-on-surface font-semibold capitalize">{category}</span>
                    <div className="flex flex-wrap gap-sm">
                      {categorySkills.map(skill => (
                        <span key={skill} className="bg-secondary-container text-on-secondary-container font-label-sm text-label-sm px-md py-xs rounded-full border border-secondary-fixed">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-secondary italic text-sm">No specific technical skills were detected based on our standard database.</p>
              )}
            </div>
          </div>
          {/* Missing Keywords */}
          <div>
            <h3 className="font-label-md text-label-md text-error uppercase tracking-wider mb-lg flex items-center gap-sm border-b border-outline-variant pb-sm">
              <span className="material-symbols-outlined text-[20px]">warning</span>
              Missing Keywords Focus
            </h3>
            <div className="bg-error-container bg-opacity-30 border border-[#fca5a5] rounded-lg p-md mb-md">
              <p className="font-body-sm text-body-sm text-on-surface-variant">Adding these keywords may improve ATS compatibility based on the typical role profile.</p>
            </div>
            <div className="flex flex-wrap gap-sm">
              {missingKeywords.length > 0 ? (
                missingKeywords.map(kw => (
                  <span key={kw} className="bg-surface-container-lowest text-error font-label-sm text-label-sm px-md py-xs rounded-full border border-error hover:bg-error hover:text-on-error transition-colors cursor-default">
                    {kw}
                  </span>
                ))
              ) : (
                <span className="text-tertiary italic text-sm">Excellent! No major keywords missing.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="col-span-12 lg:col-span-6 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm">
        <h3 className="font-label-md text-label-md text-tertiary uppercase tracking-wider mb-lg flex items-center gap-sm">
          <span className="material-symbols-outlined text-[20px]">thumb_up</span>
          Strengths
        </h3>
        <ul className="flex flex-col gap-lg">
          {strengths && strengths.length > 0 ? (
            strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-md bg-surface-container-low p-md rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-tertiary mt-xs text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <div>
                  <h4 className="font-label-md text-label-md text-on-surface mb-xs">{strength.title}</h4>
                  <p className="font-body-sm text-body-sm text-secondary">{strength.description}</p>
                </div>
              </li>
            ))
          ) : (
            <li className="w-full">
              {isAILoading ? (
                <div className="w-full flex flex-col gap-4 opacity-60">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex gap-md w-full">
                      <div className="w-6 h-6 rounded-full bg-outline-variant/20 animate-pulse flex-shrink-0"></div>
                      <div className="flex flex-col gap-2 flex-1 mt-1">
                        <div className="h-4 bg-outline-variant/20 rounded animate-pulse w-[40%]"></div>
                        <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[90%]"></div>
                        <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[60%]"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-on-surface-variant text-sm italic">No strengths identified.</span>
              )}
            </li>
          )}
        </ul>
      </div>

      <div className="col-span-12 lg:col-span-6 bg-surface border border-outline-variant/30 rounded-xl p-xl shadow-sm">
        <h3 className="font-label-md text-label-md text-error uppercase tracking-wider mb-lg flex items-center gap-sm">
          <span className="material-symbols-outlined text-[20px]">warning</span>
          Areas for Improvement
        </h3>
        <ul className="flex flex-col gap-lg">
          {areasForImprovement && areasForImprovement.length > 0 ? (
            areasForImprovement.map((area, idx) => (
              <li key={idx} className="flex items-start gap-md bg-error-container bg-opacity-20 p-md rounded-lg border border-[#fca5a5]">
                <span className="material-symbols-outlined text-error mt-xs text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                <div>
                  <h4 className="font-label-md text-label-md text-on-surface mb-xs">{area.title}</h4>
                  <p className="font-body-sm text-body-sm text-secondary">{area.description}</p>
                </div>
              </li>
            ))
          ) : (
            <li className="w-full">
              {isAILoading ? (
                <div className="w-full flex flex-col gap-4 opacity-60">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex gap-md w-full">
                      <div className="w-6 h-6 rounded-full bg-outline-variant/20 animate-pulse flex-shrink-0"></div>
                      <div className="flex flex-col gap-2 flex-1 mt-1">
                        <div className="h-4 bg-outline-variant/20 rounded animate-pulse w-[40%]"></div>
                        <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[90%]"></div>
                        <div className="h-3 bg-outline-variant/20 rounded animate-pulse w-[60%]"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-on-surface-variant text-sm italic">No areas for improvement identified.</span>
              )}
            </li>
          )}
        </ul>
      </div>
    </>
  );
});

export default SkillsSection;
