import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Features() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section aria-labelledby="features-heading" className="py-3xl bg-surface" id="features">
      <div className="max-w-max-width mx-auto px-lg" ref={ref}>
        <div className={`text-center max-w-2xl mx-auto mb-3xl transition-all duration-700 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-on-surface tracking-tight" id="features-heading">
            Actionable insights, not just scores
          </h2>
          <p className="mt-md text-lg text-secondary">
            Get comprehensive, AI-driven analysis that uncovers exactly why your resume might be failing the ATS, and how to fix it.
          </p>
        </div>

        <div className={`grid md:grid-cols-3 gap-lg transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          {/* Feature 1: ATS Score Analysis */}
          <div className="bg-surface border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:border-outline-variant/60 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <div className="p-xl pb-lg">
              <h3 className="text-xl font-bold text-on-surface mb-2 tracking-tight">Precision ATS Scoring</h3>
              <p className="text-sm text-secondary leading-relaxed">Instantly gauge your resume's impact with simulated ATS scoring algorithms.</p>
            </div>
            <div className="flex-1 bg-surface-container-lowest/50 p-xl flex items-center justify-center border-t border-outline-variant/10">
              <div className="w-full bg-surface rounded-2xl border border-outline-variant/20 shadow-sm p-lg relative flex flex-col">
                <div className="flex justify-between items-center mb-lg">
                  <h4 className="font-bold text-on-surface text-[10px] uppercase tracking-wider">Overall Score</h4>
                  <span className="bg-tertiary-container/10 text-tertiary-container px-xs py-[2px] rounded text-[10px] font-bold uppercase tracking-wider">Good</span>
                </div>
                <div className="flex justify-center items-center py-sm">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 100 100">
                      <circle className="text-surface-variant stroke-current opacity-30" cx="50" cy="50" fill="transparent" r="40" strokeWidth="8"></circle>
                      <circle className="text-primary stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeLinecap="round" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="62.8"></circle>
                    </svg>
                    <div className="flex flex-col items-center relative z-10">
                      <span className="text-4xl font-bold text-primary leading-none">75</span>
                    </div>
                  </div>
                </div>
                <div className="mt-md space-y-xs">
                  <div className="flex justify-between text-xs">
                    <span className="text-secondary font-medium">Keywords</span>
                    <span className="font-bold text-on-surface">12/15</span>
                  </div>
                  <div className="w-full bg-surface-variant/30 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[80%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Keyword Detection */}
          <div className="bg-surface border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:border-outline-variant/60 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <div className="p-xl pb-lg">
              <h3 className="text-xl font-bold text-on-surface mb-2 tracking-tight">Smart Keyword Matching</h3>
              <p className="text-sm text-secondary leading-relaxed">Automatically extract and cross-reference your skills against industry standards.</p>
            </div>
            <div className="flex-1 bg-surface-container-lowest/50 p-xl flex items-center justify-center border-t border-outline-variant/10">
              <div className="w-full bg-surface rounded-2xl border border-outline-variant/20 shadow-sm p-lg relative flex flex-col gap-lg">
                <div>
                  <h4 className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span> Found Skills
                  </h4>
                  <div className="flex flex-wrap gap-xs">
                    <span className="bg-secondary-container text-on-secondary-container text-xs px-2 py-1 rounded-md font-medium">React</span>
                    <span className="bg-secondary-container text-on-secondary-container text-xs px-2 py-1 rounded-md font-medium">TypeScript</span>
                    <span className="bg-secondary-container text-on-secondary-container text-xs px-2 py-1 rounded-md font-medium">Node.js</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-error uppercase tracking-wider mb-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">warning</span> Missing
                  </h4>
                  <div className="flex flex-wrap gap-xs">
                    <span className="bg-error/5 text-error border border-error/10 text-xs px-2 py-1 rounded-md font-medium">Docker</span>
                    <span className="bg-error/5 text-error border border-error/10 text-xs px-2 py-1 rounded-md font-medium">AWS</span>
                  </div>
                </div>
                <div className="pt-sm border-t border-outline-variant/10 flex justify-between items-center">
                  <span className="text-xs text-secondary font-medium uppercase tracking-wider">Match Rate</span>
                  <span className="text-sm font-bold text-primary">78%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: AI Recommendations */}
          <div className="bg-surface border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:border-outline-variant/60 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <div className="p-xl pb-lg">
              <h3 className="text-xl font-bold text-on-surface mb-2 tracking-tight">Actionable Directives</h3>
              <p className="text-sm text-secondary leading-relaxed">Receive highly specific, prioritized recommendations to instantly improve your resume.</p>
            </div>
            <div className="flex-1 bg-surface-container-lowest/50 p-xl flex flex-col gap-md justify-center border-t border-outline-variant/10">
              <div className="bg-surface rounded-xl border-l-4 border-l-error border-y border-r border-outline-variant/20 shadow-sm p-md flex gap-sm items-start">
                <span className="material-symbols-outlined text-error text-[18px] mt-0.5">error</span>
                <div>
                  <h5 className="text-sm font-bold text-on-surface leading-tight">Quantify Achievements</h5>
                  <p className="text-xs text-secondary mt-1 leading-relaxed">Change "Improved performance" to "Increased page speed by 40%".</p>
                </div>
              </div>
              <div className="bg-surface rounded-xl border-l-4 border-l-primary border-y border-r border-outline-variant/20 shadow-sm p-md flex gap-sm items-start opacity-80">
                <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">info</span>
                <div>
                  <h5 className="text-sm font-bold text-on-surface leading-tight">Move Education Down</h5>
                  <p className="text-xs text-secondary mt-1 leading-relaxed">Place experience above education to prioritize relevant history.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
