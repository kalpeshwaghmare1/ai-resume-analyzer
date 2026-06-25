import Button from '../ui/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function CTA() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section aria-labelledby="cta-heading" className="py-3xl bg-surface relative overflow-hidden border-t border-outline-variant/20">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#2563eb_0%,transparent_50%)] opacity-[0.03]"></div>
      </div>
      <div ref={ref} className={`max-w-3xl mx-auto px-lg text-center flex flex-col items-center gap-lg relative z-10 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight" id="cta-heading">
          Start Optimizing Your Resume Today
        </h2>
        <p className="text-xl text-secondary">
          Get ATS scoring, keyword analysis, and actionable AI feedback in seconds.
        </p>
        <div className="mt-md">
          <Button to="/analyzer" variant="primary" size="xl">
            Start Analysis
          </Button>
        </div>
      </div>
    </section>
  );
}
