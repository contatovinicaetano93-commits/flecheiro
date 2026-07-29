"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { method } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Method() {
  const root = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = root.current;
    const line = path.current;
    if (!el || !line) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.strokeDashoffset = "0";
      return;
    }

    const length = line.getTotalLength();
    line.style.strokeDasharray = `${length}`;
    line.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      gsap.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 65%",
          end: "bottom 45%",
          scrub: 0.7,
        },
      });

      gsap.from(".method-step", {
        opacity: 0,
        y: 36,
        stagger: 0.18,
        duration: 0.9,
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
      id="metodo"
      ref={root}
      className="section-pad border-t border-line-soft py-20 md:py-28"
      aria-labelledby="method-title"
    >
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-4">{method.eyebrow}</p>
        <h2
          id="method-title"
          className="display max-w-4xl text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] text-ink"
        >
          {method.title}
        </h2>

        <div className="relative mt-10 hidden md:block" aria-hidden>
          <svg
            className="h-20 w-full overflow-visible"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
          >
            <path
              ref={path}
              d="M 40 55 C 180 10, 320 70, 500 30 S 780 75, 960 25"
              fill="none"
              stroke="var(--arrow)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="960" cy="25" r="7" fill="var(--arrow)" opacity="0.95" />
          </svg>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {method.steps.map((step) => (
            <article
              key={step.id}
              className="method-step rounded-2xl border border-line-soft bg-void-soft p-6 md:p-8"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="display text-3xl text-arrow">{step.num}</span>
                <span className="text-[0.65rem] tracking-[0.16em] text-mute uppercase">
                  {step.part}
                </span>
              </div>
              <p className="mt-5 text-sm font-semibold tracking-wide text-mute uppercase">
                {step.name}
              </p>
              <h3 className="display mt-1 text-2xl text-ink md:text-3xl">
                {step.codename}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-mute md:text-[0.95rem]">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-line-soft pt-12 md:grid-cols-3">
          {method.process.map((step) => (
            <div key={step.num}>
              <p className="text-[0.7rem] tracking-[0.2em] text-arrow uppercase">
                {step.num} · Antes da proposta
              </p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
