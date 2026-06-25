import { useState } from 'react';
import { Github, ExternalLink, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/portfolio';

const filters = ['All', 'AI/ML', 'Full Stack'];

export default function Projects() {
  const { ref, isVisible } = useScrollReveal();
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-5 sm:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`mb-10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">// projects</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text">Featured Work</h2>
          <p className="text-muted mt-3 max-w-lg">
            Shipped products and hackathon winners — each solving a real-world problem.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className={`flex gap-2 mb-10 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === f
                  ? 'bg-amber-DEFAULT text-bg'
                  : 'border border-border text-muted hover:text-text hover:border-amber-DEFAULT/40'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, isVisible }) {
  return (
    <div
      className={`group relative rounded-2xl border border-border bg-surface p-6 card-hover flex flex-col transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Top bar */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-glow border border-amber-DEFAULT/20 flex items-center justify-center text-xl">
            {project.icon}
          </div>
          <div>
            <h3 className="text-base font-semibold text-text">{project.title}</h3>
            {project.highlight && (
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={10} className="text-amber-DEFAULT fill-amber-DEFAULT" />
                <span className="text-xs text-amber-DEFAULT">Featured</span>
              </div>
            )}
          </div>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full border border-border text-muted font-mono">
          {project.category}
        </span>
      </div>

      {/* Subtitle */}
      <p className="text-xs font-mono text-amber-DEFAULT/80 mb-3">{project.subtitle}</p>

      {/* Description */}
      <p className="text-sm text-muted leading-relaxed flex-1 mb-5">{project.description}</p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-bg border border-border text-muted font-mono">
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-amber-DEFAULT transition-colors duration-200 font-medium"
        >
          <Github size={13} />
          Source Code
        </a>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-amber-DEFAULT transition-colors duration-200 font-medium"
          >
            <ExternalLink size={13} />
            Live Demo
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-border cursor-not-allowed font-medium">
            <ExternalLink size={13} />
            Demo Soon
          </span>
        )}
      </div>

      {/* Hover accent border */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-amber-DEFAULT to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
    </div>
  );
}
