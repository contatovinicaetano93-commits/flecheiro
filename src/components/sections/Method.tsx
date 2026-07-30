"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { method } from "@/lib/content";
import { MotionCard } from "@/components/ui/MotionCard";

gsap.registerPlugin(ScrollTrigger);

export function Method() {
  const root = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const tip = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = root.current;
    const line = path.current;
    const tipEl = tip.current;
    if (!el || !line) return;

    const length = line.getTotalLength();
    const placeTip = (progress: number) => {
      if (!tipEl) return;
      const p = line.getPointAtLength(length * progress);
      const p2 = line.getPointAtLength(Math.min(length, length * progress + 2));
      const angle = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
      tipEl.setAttribute(
        "transform",
        `translate(${p.x}, ${p.y}) rotate(${angle})`,
      );
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.strokeDashoffset = "0";
      placeTip(1);
      return;
    }

    line.style.strokeDasharray = `${length}`;
    line.style.strokeDashoffset = `${length}`;
    placeTip(0);

    const ctx = gsap.context(() => {
      const state = { t: 0 };
      gsap.to(state, {
        t: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 65%",
          end: "bottom 45%",
          scrub: 0.7,
        },
        onUpdate: () => {
          line.style.strokeDashoffset = `${length * (1 - state.t)}`;
          placeTip(state.t);
        },
      });

      gsap.from(".method-step", {
        opacity: 0,
        y: 28,
        stagger: 0.14,
        duration: 0.8,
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
            className="h-24 w-full overflow-visible"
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
            <circle cx="960" cy="25" r="8" fill="none" stroke="var(--arrow)" strokeWidth="1.5" opacity="0.55" />
            <circle cx="960" cy="25" r="3.5" fill="var(--arrow)" />
            <g ref={tip}>
              <path
                d="M-14 0 H10"
                fill="none"
                stroke="var(--arrow)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M2 -7 L16 0 L2 7"
                fill="none"
                stroke="var(--arrow)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <div className="mt-2 flex justify-between text-[0.62rem] tracking-[0.16em] text-mute uppercase">
            <span>Forjar</span>
            <span>Alinhar</span>
            <span>Lançar</span>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3 md:items-stretch">
          {method.steps.map((step) => (
            <MotionCard key={step.id} className="method-step rounded-2xl">
              <div className="card-dense p-5 md:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="display text-3xl text-arrow">{step.num}</span>
                  <span className="text-[0.62rem] tracking-[0.14em] text-mute uppercase">
                    {step.part}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-mute uppercase">
                    {step.name}
                  </p>
                  <h3 className="display mt-0.5 text-2xl text-ink md:text-[1.75rem]">
                    {step.codename}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-mute">{step.body}</p>
                <p className="card-dense__foot">{step.foot}</p>
              </div>
            </MotionCard>
          ))}
        </div>

        <div className="mt-12 grid gap-3 border-t border-line-soft pt-10 md:grid-cols-3">
          {method.process.map((step) => (
            <MotionCard key={step.num} className="rounded-xl" as="div">
              <div className="card-dense p-4 md:p-5">
                <p className="text-[0.68rem] tracking-[0.18em] text-arrow uppercase">
                  {step.num} · Antes da proposta
                </p>
                <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-mute">{step.body}</p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
