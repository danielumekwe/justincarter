"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 850, suffix: "+", label: "COMPLETED PROJECTS" },
  { target: 320, suffix: "+", label: "ENGINEERING STAFF" },
  { target: 45, suffix: "+", label: "GLOBAL CLIENTS" },
  { target: 120, suffix: "+", label: "ACTIVE CONTRACTS" },
];

const DURATION = 1800;

export default function StatsBar() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frame: number;
    const startTime = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - startTime) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((stat) => Math.round(stat.target * eased)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started]);

  return (
    <section className="bg-white py-16">
      <div
        ref={gridRef}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 text-center sm:grid-cols-4"
      >
        {STATS.map((stat, index) => (
          <div key={stat.label}>
            <div className="font-heading text-[38px] font-medium text-black">
              {counts[index]}
              {stat.suffix}
            </div>
            <div className="mt-2 text-xs font-medium tracking-wide text-black/60">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
