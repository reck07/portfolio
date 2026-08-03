import { useEffect, useState } from 'react';

const bootLines = [
  'HASEB_OS v1.0 — secure boot',
  'loading kernel ............ OK',
  'mounting portfolio ........ OK',
  'loading projects .......... OK',
  'establishing session ...... OK',
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);
  return reduced;
}

function BootScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setProgress(100);
      setHidden(true);
      onDone();
      return;
    }

    const total = 1800;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / total, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setHidden(true);
          onDone();
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, onDone]);

  const visibleLines = Math.min(
    bootLines.length,
    Math.floor((progress / 100) * bootLines.length) + (progress >= 100 ? 0 : 0)
  );

  return (
    <div className={`boot-screen ${hidden ? 'boot-hidden' : ''}`} aria-hidden="true">
      <div className="boot-terminal">
        <p className="boot-brand">HASEB_OS // V1.0</p>
        <div className="boot-lines">
          {bootLines.slice(0, visibleLines).map((line, i) => (
            <p className="boot-line" key={i}>{line}</p>
          ))}
          <p className="boot-cursor">▍</p>
        </div>
        <div className="boot-bar">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="boot-percent">{progress}%</p>
      </div>
    </div>
  );
}

export default BootScreen;
