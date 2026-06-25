import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section aria-labelledby="how-it-works-heading" className="py-3xl bg-surface-bright relative overflow-hidden" id="how-it-works">
      <div className="max-w-max-width mx-auto px-lg relative z-10" ref={ref}>
        <div className={`text-center mb-2xl transition-all duration-700 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-4xl font-bold text-on-surface tracking-tight" id="how-it-works-heading">
            How It Works
          </h2>
        </div>
        <div className={`relative max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          {/* Connecting Line (Desktop) */}
          <div aria-hidden="true" className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-outline-variant/40 -translate-y-1/2 z-0"></div>
          <div className="grid md:grid-cols-3 gap-xl relative z-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center gap-lg relative">
              <div className="w-24 h-24 rounded-2xl bg-surface border border-outline-variant/30 flex items-center justify-center shadow-sm relative z-10">
                <span aria-hidden="true" className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>upload_file</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-on-surface mb-2">1. Upload Resume</h3>
                <p className="text-sm text-secondary leading-relaxed">Upload your current resume in PDF or DOCX format securely.</p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center gap-lg relative">
              <div className="w-24 h-24 rounded-2xl bg-surface border border-outline-variant/30 flex items-center justify-center shadow-sm relative z-10">
                <span aria-hidden="true" className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-on-surface mb-2">2. Analyze with AI</h3>
                <p className="text-sm text-secondary leading-relaxed">Our AI models instantly scan and evaluate your content.</p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center gap-lg relative">
              <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center shadow-md relative z-10">
                <span aria-hidden="true" className="material-symbols-outlined text-on-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-on-surface mb-2">3. Improve and Apply</h3>
                <p className="text-sm text-secondary leading-relaxed">Apply the actionable insights and land more interviews.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
