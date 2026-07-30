"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cta, site, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const flight = useRef<SVGGElement>(null);
  const [shot, setShot] = useState(false);

  useEffect(() => {
    const tip = flight.current;
    if (!tip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!shot) {
      gsap.set(tip, { x: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tip,
        { x: 0, opacity: 1 },
        {
          x: 220,
          duration: 0.55,
          ease: "power3.in",
          onComplete: () => {
            gsap.fromTo(
              ".cta-impact",
              { scale: 1, opacity: 0.45 },
              {
                scale: 1.45,
                opacity: 1,
                duration: 0.22,
                yoyo: true,
                repeat: 1,
              },
            );
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [shot]);

  const fire = () => {
    if (shot) return;
    setShot(true);
    window.setTimeout(() => setShot(false), 1200);
  };

  return (
    <section
      id="contato"
      ref={root}
      className="section-pad relative overflow-hidden border-t border-line-soft py-24 md:py-32"
      aria-labelledby="cta-title"
    >
      <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
      <div className="mesh-arrow opacity-70" aria-hidden />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="eyebrow mb-5">Próximo movimento</p>
        <h2
          id="cta-title"
          className="display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] text-ink"
        >
          {cta.title}
          <span className="mt-2 block text-arrow">{cta.subtitle}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base text-mute md:text-lg">
          {cta.body}
        </p>

        <div className="cta-flight mx-auto mt-8 hidden h-16 w-full max-w-md md:block" aria-hidden>
          <svg viewBox="0 0 320 64" className="h-full w-full overflow-visible text-arrow">
            <circle
              className="cta-impact origin-center"
              cx="286"
              cy="32"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              opacity="0.45"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
            <circle cx="286" cy="32" r="4" fill="currentColor" />
            <g ref={flight} transform="translate(24 32)">
              <path
                d="M0 0 H48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M36 -8 L56 0 L36 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span onMouseEnter={fire} onFocus={fire}>
            <MagneticButton
              href={cta.primary.href}
              className="btn-primary"
              external
            >
              {cta.primary.label}
            </MagneticButton>
          </span>
          <MagneticButton
            href={cta.secondary.href}
            className="btn-ghost"
            external
          >
            {cta.secondary.label}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

function LitBrand() {
  const letters = site.name.replace(/\.$/, "").split("");
  const [lit, setLit] = useState<number | null>(null);

  return (
    <p
      className="display text-xl tracking-tight md:text-2xl"
      onMouseLeave={() => setLit(null)}
      aria-label={site.name}
    >
      {letters.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className={`footer-letter inline ${lit === i ? "is-lit" : ""}`}
          onMouseEnter={() => setLit(i)}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
      <span className="text-arrow">.</span>
    </p>
  );
}

export function Footer() {
  return (
    <footer className="section-pad border-t border-line-soft py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <LitBrand />
          <p className="mt-1 text-sm text-mute">{site.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-mute">
          <a
            href={site.instagram}
            className="focus-ring hover:text-arrow"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href={site.linkedin}
            className="focus-ring hover:text-arrow"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={waLink(
              "Olá! Vim pelo site da A Flecha Pro. e gostaria de conversar.",
            )}
            className="focus-ring hover:text-arrow"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a href="#topo" className="focus-ring hover:text-arrow">
            Voltar ao topo
          </a>
        </div>
      </div>
      <div className="glow-line mx-auto mt-8 h-px max-w-7xl" aria-hidden />
      <p className="mx-auto mt-6 max-w-7xl text-[0.7rem] text-mute/50">
        © {new Date().getFullYear()} A Flecha Pro. Todos os direitos reservados.
      </p>
    </footer>
  );
}
