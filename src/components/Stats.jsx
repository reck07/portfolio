import { useEffect, useRef, useState } from 'react';

function useCountUp(target, start) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);

  return value;
}

function Stat({ value, suffix, label, inView }) {
  const count = useCountUp(value, inView);
  return (
    <div className="stat-item">
      <h3 className="stat-value">
        {count.toLocaleString("en-US")}
        {suffix}
      </h3>
      <p className="stat-label">{label}</p>
    </div>
  );
}

function Stats() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 90, suffix: "%", label: "Crop prediction accuracy" },
    { value: 2200, suffix: "+", label: "Soil samples analyzed" },
    { value: 10, suffix: "+", label: "API endpoints shipped" },
    { value: 2, suffix: "", label: "Platforms shipped (Web + Android)" },
  ];

  return (
    <section ref={ref} className="section stats-section">
      <div className="stats-container">
        {stats.map((s, i) => (
          <Stat key={i} value={s.value} suffix={s.suffix} label={s.label} inView={inView} />
        ))}
      </div>
    </section>
  );
}

export default Stats;