import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personal } from '../data/portfolio';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-border bg-bg py-10 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm text-amber-DEFAULT font-bold mb-1">CS/</p>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Chhitiz Srivastava. Crafted with React, Vite & Tailwind.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-amber-DEFAULT transition-colors">
            <Github size={17} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-amber-DEFAULT transition-colors">
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${personal.email}`} className="text-muted hover:text-amber-DEFAULT transition-colors">
            <Mail size={17} />
          </a>
          <button
            onClick={scrollTop}
            className="ml-2 w-8 h-8 rounded-lg border border-border bg-surface text-muted hover:text-amber-DEFAULT hover:border-amber-DEFAULT/40 flex items-center justify-center transition-all duration-200"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
