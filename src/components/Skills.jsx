import { useScrollReveal } from '../hooks/useScrollReveal';
import { skills } from '../data/portfolio';
import { Code2, Globe, Database, Brain, Wrench } from 'lucide-react';

const iconMap = { Code2, Globe, Database, Brain, Wrench };

const categoryColors = {
  Languages: 'from-blue-500/10 to-blue-500/5 border-blue-500/20 hover:border-blue-400/40',
  'Web & Frameworks': 'from-green-500/10 to-green-500/5 border-green-500/20 hover:border-green-400/40',
  'Cloud & Databases': 'from-purple-500/10 to-purple-500/5 border-purple-500/20 hover:border-purple-400/40',
  'AI & Data Science': 'from-amber-500/10 to-amber-500/5 border-amber-500/20 hover:border-amber-400/40',
  'Tools & Platforms': 'from-rose-500/10 to-rose-500/5 border-rose-500/20 hover:border-rose-400/40',
};

const iconColors = {
  Languages: 'text-blue-400',
  'Web & Frameworks': 'text-green-400',
  'Cloud & Databases': 'text-purple-400',
  'AI & Data Science': 'text-amber-DEFAULT',
  'Tools & Platforms': 'text-rose-400',
};

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="py-24 px-5 sm:px-8 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">
            // skills
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text">Technical Arsenal</h2>
          <p className="text-muted mt-3 max-w-lg">
            Technologies I've used to build real-world AI/ML applications, full-stack systems, and cloud-integrated tools.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Code2;
            const gradient = categoryColors[cat.category] || 'from-border to-border/50 border-border';
            const iconColor = iconColors[cat.category] || 'text-muted';

            return (
              <div
                key={cat.category}
                className={`group rounded-xl border bg-gradient-to-br p-5 card-hover transition-all duration-700 ${gradient} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-8 h-8 rounded-lg bg-bg/60 flex items-center justify-center ${iconColor}`}>
                    <Icon size={15} />
                  </div>
                  <h3 className="text-sm font-semibold text-text">{cat.category}</h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md bg-bg/60 text-muted border border-border/60 font-mono group-hover:text-text transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Horizontal scrolling ticker */}
        <div className="mt-12 overflow-hidden relative">
          <div className="flex gap-6 animate-[scroll_25s_linear_infinite]" style={{
            animation: 'marquee 25s linear infinite',
            width: 'max-content',
          }}>
            {[...Array(3)].flatMap(() =>
              ['Python', 'Machine Learning', 'OpenAI API', 'C++', 'JavaScript', 'Firebase', 'Oracle Cloud', 'REST APIs', 'Git', 'MySQL', 'Laravel', 'Generative AI', 'Pandas', 'NumPy', 'Geopy']
                .map((s) => (
                  <span key={s + Math.random()} className="text-xs text-muted/50 font-mono whitespace-nowrap px-3 py-1.5 border border-border/30 rounded-full bg-surface/30">
                    {s}
                  </span>
                ))
            )}
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-33.33%); }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
