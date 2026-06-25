import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer aria-label="Site Footer" className="border-t border-outline-variant/60 bg-surface mt-auto">
      <div className="px-lg py-xl max-w-max-width mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left gap-xl">
          <div className="flex flex-col items-center md:items-start gap-1 max-w-xs">
            <span className="text-base font-bold text-on-surface tracking-tight flex items-center gap-1.5 group">
              <div className="bg-primary/10 text-primary p-1 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>document_scanner</span>
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-on-surface to-on-surface/70">AI Resume Analyzer</span>
            </span>
            <p className="text-sm text-secondary mt-1 leading-relaxed">
              AI-powered ATS analysis and resume optimization for modern job seekers.
            </p>
            <div className="text-xs text-secondary/60 mt-3 flex flex-col gap-0.5">
              <span>© 2026 AI Resume Analyzer</span>
              <span>Designed by <span className="font-medium text-secondary">Kalpesh Waghmare</span></span>
            </div>
          </div>

          <div className="flex gap-2xl mt-xl md:mt-0 text-left">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold text-on-surface tracking-wider uppercase mb-1">Product</span>
              <Link className="text-sm font-medium text-secondary hover:text-primary transition-colors" to="/#features">Features</Link>
              <Link className="text-sm font-medium text-secondary hover:text-primary transition-colors" to="/#how-it-works">How It Works</Link>
              <a className="text-sm font-medium text-secondary hover:text-primary transition-colors" href="https://github.com/kalpeshwaghmare1/ai-resume-analyzer" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold text-on-surface tracking-wider uppercase mb-1">Legal</span>
              <Link className="text-sm font-medium text-secondary hover:text-primary transition-colors" to="/privacy">Privacy</Link>
              <Link className="text-sm font-medium text-secondary hover:text-primary transition-colors" to="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
