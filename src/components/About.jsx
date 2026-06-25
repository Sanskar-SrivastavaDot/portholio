import { useScrollReveal } from '../hooks/useScrollReveal';
import { MapPin, GraduationCap, Trophy, Users } from 'lucide-react';
import { education } from '../data/portfolio';

const timeline = [
  {
    year: '2018',
    title: 'High School',
    org: 'CBSE — 88%',
    desc: 'Built a strong foundation in Mathematics and Sciences.',
    icon: GraduationCap,
  },
  {
    year: '2022',
    title: 'Intermediate (PCM)',
    org: 'CBSE — 75%',
    desc: 'Developed interest in programming and problem-solving.',
    icon: GraduationCap,
  },
  {
    year: '2023',
    title: 'B.Tech CSE — AKTU',
    org: 'Shambhunath Inst. of Engg. & Technology',
    desc: 'CGPA 7.96/10. Deep dives into DSA, OOP, DBMS, OS, and Computer Networks.',
    icon: GraduationCap,
  },
  {
    year: '2024',
    title: 'First AI Projects',
    org: 'Personal Projects',
    desc: 'Built Text-to-Image Generator and Quest-App — exploring Generative AI independently.',
    icon: Trophy,
  },
  {
    year: 'Mar 2026',
    title: 'Hackathon Winner 🏆',
    org: 'Techkriti — IIT Kanpur',
    desc: 'Won the flagship hackathon at IIT Kanpur with the Campus Navigation App.',
    icon: Trophy,
    highlight: true,
  },
  {
    year: 'Apr 2026',
    title: 'Google Student Ambassador',
    org: 'Google for Developers',
    desc: 'Selected to represent Google developer technologies, leading workshops for 100+ students.',
    icon: Users,
    highlight: true,
  },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-5 sm:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">
            // about
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text">My Story</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — bio */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-5 text-muted leading-relaxed">
              <p className="text-text text-lg font-medium">
                I'm a Computer Science undergraduate who believes software should solve real problems,
                not just demonstrate technique.
              </p>
              <p>
                At AKTU's Shambhunath Institute, I've maintained a CGPA of{' '}
                <span className="text-text font-semibold">7.96/10</span> while building AI-powered
                platforms, winning hackathons, and mentoring peers as a{' '}
                <span className="text-text font-semibold">Google Student Ambassador</span>.
              </p>
              <p>
                My technical work centers on AI/ML applications, geolocation systems, and full-stack
                development — all grounded in practical impact. My Campus Navigation App, built for
                Techkriti IIT Kanpur, won first place and was deployed for real visitors.
              </p>
              <p>
                Beyond code, I organize, speak, and lead — from TEDx logistics to campus ambassador
                programs across IIT Delhi's eDC, 1Stop.ai, LetsUpgrade, and more.
              </p>
              <p>
                I'm currently seeking <span className="text-amber-DEFAULT font-semibold">SDE internships</span>{' '}
                where I can apply strong problem-solving, system design, and full-stack skills.
              </p>
            </div>

            {/* Info grid */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { icon: MapPin, label: 'Location', value: 'Prayagraj, UP' },
                { icon: GraduationCap, label: 'Degree', value: 'B.Tech CSE' },
                { icon: Users, label: 'Role', value: 'Google Ambassador' },
                { icon: Trophy, label: 'Award', value: 'IIT Kanpur Winner' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface">
                  <Icon size={14} className="text-amber-DEFAULT flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="text-sm text-text font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — timeline */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

              <div className="space-y-6">
                {timeline.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="relative flex gap-6 pl-12">
                      {/* Icon node */}
                      <div
                        className={`absolute left-0 w-9 h-9 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                          item.highlight
                            ? 'border-amber-DEFAULT bg-amber-glow'
                            : 'border-border bg-surface'
                        }`}
                      >
                        <Icon size={14} className={item.highlight ? 'text-amber-DEFAULT' : 'text-muted'} />
                      </div>

                      {/* Content */}
                      <div className="pb-6">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-amber-DEFAULT">{item.year}</span>
                          {item.highlight && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-glow text-amber-DEFAULT border border-amber-DEFAULT/30">
                              Key Milestone
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-semibold text-text">{item.title}</h3>
                        <p className="text-xs text-amber-DEFAULT/80 mb-1">{item.org}</p>
                        <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
