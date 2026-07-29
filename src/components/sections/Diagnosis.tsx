"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { diagnosis } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Diagnosis() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".diag-item", {
        opacity: 0,
        x: -28,
        stagger: 0.14,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="section-pad border-t border-line-soft py-20 md:py-28"
      aria-labelledby="diag-title"
    >
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-4">{diagnosis.eyebrow}</p>
        <h2
          id="diag-title"
          className="display max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-ink"
        >
          {diagnosis.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-mute md:text-lg">
          {diagnosis.subtitle}
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {diagnosis.items.map((item) => (
            <article
              key={item.num}
              className="diag-item group relative overflow-hidden rounded-2xl border border-line-soft bg-surface p-6 md:p-7"
            >
              <span className="display text-4xl text-arrow/80">{item.num}</span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute md:text-[0.95rem]">
                {item.body}
              </p>
              <div
                className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-arrow/10 blur-2xl transition-opacity group-hover:opacity-100"
                aria-hidden
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
