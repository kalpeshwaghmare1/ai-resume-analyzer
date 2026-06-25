import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav aria-label="Main Navigation" className="w-full top-0 sticky z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm transition-all duration-200">
      <div className="flex justify-between items-center w-full px-lg md:px-xl max-w-max-width mx-auto h-14">
        <div className="flex items-center gap-8">
          <Link aria-label="AI Resume Analyzer Home" className="text-base md:text-lg font-bold flex items-center gap-1.5 md:gap-2 tracking-tight group" to="/">
            <div className="bg-primary/10 text-primary p-1 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>document_scanner</span>
            </div>
            <span className="hidden sm:inline bg-clip-text text-transparent bg-gradient-to-r from-on-surface to-on-surface/70">AI Resume Analyzer</span>
            <span className="sm:hidden bg-clip-text text-transparent bg-gradient-to-r from-on-surface to-on-surface/70">Resume AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-2" role="menubar">
            <Link className="text-sm font-medium text-secondary hover:text-on-surface transition-colors px-2 py-1.5" to="/#features" role="menuitem">Features</Link>
            <Link className="text-sm font-medium text-secondary hover:text-on-surface transition-colors px-2 py-1.5" to="/#how-it-works" role="menuitem">How It Works</Link>
            <Link className="text-sm font-medium text-secondary hover:text-on-surface transition-colors px-2 py-1.5" to="/analyzer" role="menuitem">Analyzer</Link>
          </div>
        </div>
        <div className="flex items-center">
          <Link to="/analyzer" className="bg-on-surface text-surface hover:bg-on-surface/90 text-sm font-medium px-4 py-1.5 rounded-full transition-colors shadow-sm">
            Analyze Resume
          </Link>
        </div>
      </div>
    </nav>
  );
}
