"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { diagnosis } from "@/lib/content";
import { MotionCard } from "@/components/ui/MotionCard";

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
        y: 28,
        stagger: 0.12,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 72%",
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

        <div className="mt-12 grid gap-3 md:grid-cols-3 md:items-stretch">
          {diagnosis.items.map((item) => (
            <MotionCard
              key={item.num}
              className="diag-item rounded-2xl"
            >
              <div className="card-dense p-5 md:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="display text-3xl text-arrow">{item.num}</span>
                  <span className="h-px flex-1 bg-arrow/35" aria-hidden />
                </div>
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-mute">
                  {item.body}
                </p>
                <p className="card-dense__foot">{item.foot}</p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
