import { useScrollReveal } from '../hooks/useScrollReveal';
import { experience } from '../data/portfolio';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';

export default function Experience() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="py-24 px-5 sm:px-8 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">// experience</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text">Where I've Worked</h2>
        </div>

        <div className="space-y-5">
          {experience.map((exp, i) => (
            <div
              key={i}
              className={`group rounded-2xl border border-border bg-surface p-6 sm:p-8 card-hover transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 mb-6">
                {/* Current badge */}
                {exp.type === 'current' && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
                    <span className="text-xs text-green-400 font-medium">Current</span>
                  </div>
                )}

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text mb-1">{exp.role}</h3>
                  <p className="text-amber-DEFAULT font-medium text-sm">{exp.org}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Metric highlight */}
                <div className="flex-shrink-0 px-4 py-3 rounded-xl border border-amber-DEFAULT/20 bg-amber-glow text-center">
                  <p className="text-xs text-amber-DEFAULT font-semibold">{exp.metric}</p>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5">
                {exp.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-sm text-muted">
                    <ChevronRight size={14} className="text-amber-DEFAULT flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
