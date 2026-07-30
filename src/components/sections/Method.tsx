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

        <div className="mt-8 grid gap-3 md:grid-cols-3 md:items-stretch">
          {method.steps.map((step) => (
            <MotionCard
              key={step.id}
              className="method-step rounded-2xl"
            >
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
