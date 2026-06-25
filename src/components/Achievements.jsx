import { useScrollReveal } from '../hooks/useScrollReveal';
import { achievements, leadership } from '../data/portfolio';

export default function Achievements() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="achievements" className="py-24 px-5 sm:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">
            // achievements & leadership
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text">Recognition & Impact</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-6">
              Certifications & Awards
            </h3>
            <div className="space-y-3">
              {achievements.map((ach, i) => (
                <div
                  key={i}
                  className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-700 card-hover ${
                    ach.highlight
                      ? 'border-amber-DEFAULT/30 bg-amber-glow'
                      : 'border-border bg-surface'
                  } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="text-2xl w-10 text-center flex-shrink-0">{ach.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${ach.highlight ? 'text-text' : 'text-text/80'}`}>
                      {ach.title}
                    </p>
                    <p className="text-xs text-muted">{ach.org}</p>
                  </div>
                  <span className="text-xs font-mono text-muted flex-shrink-0">{ach.year}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div>
            <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-6">
              Leadership & Community
            </h3>
            <div className="grid gap-3">
              {leadership.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-4 rounded-xl border border-border bg-surface card-hover transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${i * 60 + 200}ms` }}
                >
                  <div className="text-xl w-9 text-center flex-shrink-0">{item.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text truncate">{item.role}</p>
                    <p className="text-xs text-amber-DEFAULT">{item.org}</p>
                    <p className="text-xs text-muted">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
