"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

function CounterItem({ value, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setN(value);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.4, rootMargin: "-60px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - (1 - t) ** 4;
      setN(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <div ref={ref} className="border-line-soft px-2 py-6 md:border-r md:last:border-r-0">
      <p className="display text-4xl tabular-nums tracking-tight text-ink md:text-5xl">
        {n.toLocaleString("pt-BR")}
        <span className="text-arrow">{suffix}</span>
      </p>
      <p className="mt-2 max-w-[14rem] text-sm text-mute">{label}</p>
    </div>
  );
}

export function Metrics({
  items,
}: {
  items: { value: number; suffix?: string; label: string }[];
}) {
  return (
    <section className="section-pad border-y border-line-soft" aria-label="Números">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {items.map((item) => (
          <CounterItem key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
