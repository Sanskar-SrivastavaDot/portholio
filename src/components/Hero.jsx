import { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, FileText, ArrowDown } from 'lucide-react';
import { personal } from '../data/portfolio';

const roles = [
  'Software Developer',
  'AI/ML Enthusiast',
  'Hackathon Winner',
  'Problem Solver',
  'Google Ambassador',
];

function TypewriterText({ texts, speed = 80, pause = 1800 }) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting) {
      if (display.length < current.length) {
        timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), speed / 2);
      } else {
        setDeleting(false);
        setIdx((idx + 1) % texts.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, texts, speed, pause]);

  return (
    <span className="text-amber-DEFAULT">
      {display}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  const canvasRef = useRef(null);

  // Particle/grid animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ pointerEvents: 'none' }}
      />

      {/* Radial glow center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-amber-DEFAULT/5 blur-[150px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center pt-24 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-DEFAULT/30 bg-amber-glow text-amber-DEFAULT text-xs font-mono mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-DEFAULT animate-pulse-slow" />
          Available for SDE Internships
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-text mb-4 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Chhitiz{' '}
          <span className="text-gradient">Srivastava</span>
        </h1>

        {/* Typewriter */}
        <div className="text-2xl sm:text-3xl font-semibold mb-6 h-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <TypewriterText texts={roles} />
        </div>

        {/* Sub */}
        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Google Student Ambassador · Techkriti IIT Kanpur Hackathon Winner · Building
          AI/ML-driven applications and real-time systems at{' '}
          <span className="text-text font-medium">AKTU, Prayagraj</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <a
            href="public/Chhitiz_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber text-bg text-sm font-semibold hover:bg-amber-dim transition-colors duration-200"
          >
            <FileText size={15} />
            Download Resume
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface text-text text-sm font-medium hover:border-amber-DEFAULT/50 transition-all duration-200"
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface text-text text-sm font-medium hover:border-amber-DEFAULT/50 transition-all duration-200"
          >
            <Linkedin size={15} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface text-text text-sm font-medium hover:border-amber-DEFAULT/50 transition-all duration-200"
          >
            <Mail size={15} />
            Email
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {[
            { v: '7.96', l: 'CGPA', s: '/10' },
            { v: '100+', l: 'Students', s: '' },
            { v: '4+', l: 'Projects', s: '' },
            { v: '8+', l: 'Certs', s: '' },
          ].map((s) => (
            <div key={s.l} className="p-4 rounded-xl border border-border bg-surface/60">
              <div className="text-2xl font-bold text-amber-DEFAULT font-mono">
                {s.v}<span className="text-sm text-muted">{s.s}</span>
              </div>
              <div className="text-xs text-muted mt-1">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-float">
          <span className="text-xs text-muted tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} className="text-amber-DEFAULT" />
        </div>
      </div>
    </section>
  );
}
