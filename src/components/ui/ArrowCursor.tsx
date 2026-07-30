"use client";

import { useEffect, useRef } from "react";

/** Custom arrow cursor active only while #alvo is in view (desktop). */
export function ArrowCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const active = useRef(false);

  useEffect(() => {
    const el = cursor.current;
    const zone = document.getElementById("alvo");
    if (!el || !zone) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    const setActive = (on: boolean) => {
      active.current = on;
      el.classList.toggle("is-on", on);
      document.documentElement.classList.toggle("arrow-cursor-on", on);
    };

    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting && entry.intersectionRatio > 0.18),
      { threshold: [0.18, 0.35] },
    );
    io.observe(zone);

    const onMove = (e: MouseEvent) => {
      if (!active.current) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("arrow-cursor-on");
    };
  }, []);

  return (
    <div ref={cursor} className="arrow-cursor" aria-hidden>
      <svg viewBox="0 0 48 20" className="h-4 w-10 text-arrow">
        <path
          d="M2 10 H34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M28 4 L40 10 L28 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
