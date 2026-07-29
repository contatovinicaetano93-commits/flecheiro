"use client";

import { useState } from "react";
import { cta, site, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CTA() {
  return (
    <section
      id="contato"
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
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href={cta.primary.href} className="btn-primary" external>
            {cta.primary.label}
          </MagneticButton>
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
