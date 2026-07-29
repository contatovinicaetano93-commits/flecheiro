"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { hero, site } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowParticles } from "@/components/ui/ArrowParticles";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 14, duration: 0.6 })
        .from(".hero-brand", { opacity: 0, y: 36, duration: 0.95 }, "-=0.25")
        .from(".hero-line", { opacity: 0, y: 22, duration: 0.8 }, "-=0.45")
        .from(".hero-body", { opacity: 0, y: 18, duration: 0.7 }, "-=0.4")
        .from(".hero-cta", { opacity: 0, y: 14, duration: 0.6 }, "-=0.35")
        .from(".hero-scroll", { opacity: 0, y: 10, duration: 0.5 }, "-=0.2");
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="topo"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 md:justify-center md:pb-24 md:pt-32"
    >
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
      <div className="mesh-arrow" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,var(--void)_78%)]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute top-[6%] right-[-4%] h-[min(78vw,640px)] w-[min(78vw,640px)] md:top-[4%] md:right-[0%]"
        aria-hidden
      >
        <ArrowParticles />
      </div>

      <div className="section-pad relative z-10 mx-auto w-full max-w-7xl">
        <p className="hero-eyebrow eyebrow mb-5 max-w-xl">{hero.eyebrow}</p>
        <h1 className="hero-brand display max-w-4xl text-[clamp(3.2rem,11vw,7.5rem)] leading-[0.9] text-ink">
          {site.name}
        </h1>
        <p className="hero-line mt-5 max-w-2xl text-[clamp(1.2rem,2.6vw,1.85rem)] font-medium leading-snug text-ink/90">
          Direção para empresas que querem acertar o{" "}
          <span className="text-arrow">alvo</span>.
        </p>
        <p className="hero-body mt-5 max-w-xl text-base leading-relaxed text-mute md:text-lg">
          {hero.body}
        </p>
        <div className="hero-cta mt-9 flex flex-wrap items-center gap-3">
          <MagneticButton href={hero.primary.href} className="btn-primary">
            {hero.primary.label}
          </MagneticButton>
          <MagneticButton
            href={hero.secondary.href}
            className="btn-ghost"
            external
          >
            {hero.secondary.label}
          </MagneticButton>
        </div>

        <div className="hero-scroll mt-14 flex items-center gap-3 text-[0.68rem] tracking-[0.24em] text-mute/70 uppercase">
          <span>Scroll</span>
          <span className="animate-nudge text-arrow" aria-hidden>
            ↓
          </span>
          <span className="hidden text-mute/40 sm:inline">
            {site.tagline}
          </span>
        </div>
      </div>

      <div className="glow-line absolute inset-x-0 bottom-0 h-px" aria-hidden />
    </section>
  );
}
