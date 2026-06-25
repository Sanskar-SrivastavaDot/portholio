import { useEffect, useState } from 'react';

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = ['Initializing...', 'Loading projects...', 'Almost there...'];

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(onDone, 300);
      }
      setProgress(Math.min(p, 100));
      setPhase(p < 40 ? 0 : p < 75 ? 1 : 2);
    }, 120);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-amber-DEFAULT/5 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo mark */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl border border-border flex items-center justify-center bg-surface">
            <span className="font-mono text-xl font-bold text-amber-DEFAULT">CS</span>
          </div>
          <div
            className="absolute inset-0 rounded-2xl border border-amber-DEFAULT/30 animate-ping"
            style={{ animationDuration: '1.5s' }}
          />
        </div>

        {/* Progress bar */}
        <div className="w-56 space-y-3">
          <div className="h-px bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-DEFAULT rounded-full transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center">
            <p className="text-xs text-muted font-mono">{phases[phase]}</p>
            <p className="text-xs text-muted font-mono">{Math.round(progress)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
