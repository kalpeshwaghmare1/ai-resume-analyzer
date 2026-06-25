import Button from '../ui/Button';

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative pt-xl pb-xl md:pt-3xl md:pb-2xl overflow-hidden">
      {/* Background Decoration */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#2563eb_0%,transparent_50%)] opacity-[0.05]"></div>
      </div>
      <div className="max-w-max-width mx-auto px-lg relative z-10 grid md:grid-cols-2 gap-2xl items-center mt-xl">
        {/* Left Content */}
        <div className="flex flex-col gap-lg items-start">
          <div className="inline-flex items-center gap-sm bg-surface text-on-surface px-md py-sm rounded-full border border-outline-variant/30 text-sm font-medium shadow-sm" role="status">
            <span className="material-symbols-outlined text-primary text-[16px]">target</span>
            ATS Compatibility & Keyword Analysis
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-on-surface font-extrabold tracking-tight leading-tight max-w-2xl" id="hero-heading">
            Land More Interviews with<br />AI-Powered Resume Analysis
          </h1>
          <p className="font-body-lg text-xl text-secondary max-w-lg leading-relaxed">
            Upload your resume and instantly receive an ATS score, skill analysis, strengths, weaknesses, missing keywords, and personalized recommendations.
          </p>
          <div className="flex flex-wrap gap-md mt-sm">
            <Button to="/analyzer" variant="primary" size="lg">
              Analyze Resume
            </Button>
            <Button to="/analyzer?sample=true" variant="outline" size="lg">
              View Sample Analysis
            </Button>
          </div>
          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-x-lg gap-y-sm mt-lg pt-lg border-t border-outline-variant/30 w-full">
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
              <span className="text-sm text-secondary font-medium">ATS Compatibility Analysis</span>
            </div>
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
              <span className="text-sm text-secondary font-medium">AI-Powered Resume Feedback</span>
            </div>
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
              <span className="text-sm text-secondary font-medium">Instant Keyword Detection</span>
            </div>
            <div className="flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
              <span className="text-sm text-secondary font-medium">Actionable Improvement Suggestions</span>
            </div>
          </div>
        </div>
        {/* Right Mockup */}
        <div aria-label="Dashboard Preview Mockup" className="relative w-full flex items-center justify-center lg:justify-end mt-xl md:mt-0">
          <div className="w-full max-w-xl relative">
            <div className="bg-surface rounded-2xl p-xl flex flex-col gap-lg relative z-10 shadow-md border border-outline-variant/30">
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-md">
                <h3 className="font-medium text-on-surface flex items-center gap-sm text-lg">
                  <span className="material-symbols-outlined text-primary">analytics</span> Resume Health
                </h3>
                <span className="bg-tertiary-container/10 text-tertiary-container px-sm py-xs rounded-full text-xs font-bold uppercase tracking-wider">Excellent</span>
              </div>
              <div className="flex justify-center items-center py-md">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 100 100">
                    <circle className="text-surface-variant stroke-current opacity-30" cx="50" cy="50" fill="transparent" r="40" strokeWidth="8"></circle>
                    <circle className="text-primary stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeLinecap="round" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="30"></circle>
                  </svg>
                  <div className="flex flex-col items-center relative z-10">
                    <span className="text-5xl font-bold text-primary leading-none">88</span>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest mt-1">ATS Score</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-md pt-2 border-t border-outline-variant/10 mt-sm">
                <div>
                  <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-sm">Top Skills</h4>
                  <div className="flex flex-wrap gap-xs">
                    <span className="bg-secondary-container text-on-secondary-container px-sm py-1 rounded text-xs font-medium">React</span>
                    <span className="bg-secondary-container text-on-secondary-container px-sm py-1 rounded text-xs font-medium">TypeScript</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-error uppercase tracking-wider mb-sm">Missing</h4>
                  <div className="flex flex-wrap gap-xs">
                    <span className="bg-error/5 text-error px-sm py-1 rounded text-xs border border-error/10 font-medium">Docker</span>
                    <span className="bg-error/5 text-error px-sm py-1 rounded text-xs border border-error/10 font-medium">AWS</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating overlapping cards - Hidden on mobile to prevent horizontal overflow */}
            <div className="absolute top-16 -left-12 bg-surface rounded-xl p-md shadow-lg border border-outline-variant/30 w-52 z-20 hidden lg:block">
              <div className="flex items-center justify-between mb-sm">
                <span className="material-symbols-outlined text-secondary text-[16px]">bolt</span>
                <span className="text-[10px] text-tertiary font-bold uppercase tracking-wider">Priority Fix</span>
              </div>
              <div className="text-sm text-on-surface font-medium leading-tight">Missing leadership verbs</div>
            </div>

            <div className="absolute top-[45%] -right-10 bg-surface rounded-xl p-md shadow-lg border border-outline-variant/30 w-48 z-20 hidden lg:block">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">fact_check</span>
                <span className="text-sm font-medium text-on-surface">24 Skills Extracted</span>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-6 bg-surface rounded-xl p-md shadow-lg border border-outline-variant/30 w-56 z-20 hidden lg:flex gap-sm items-start">
              <span className="material-symbols-outlined text-error text-[20px]">warning</span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-on-surface">Format Issue</span>
                <span className="text-xs text-secondary mt-1">Inconsistent date formats</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
