"use client";

import { who } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function WhoWeAre() {
  return (
    <section
      id="hub"
      className="section-pad relative overflow-hidden py-20 md:py-28"
      aria-labelledby="who-title"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[radial-gradient(ellipse_at_left,rgba(255,213,33,0.08),transparent_65%)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <p className="eyebrow mb-4">{who.eyebrow}</p>
          <h2
            id="who-title"
            className="display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-ink"
          >
            {who.title}
          </h2>
          <p className="display mt-3 text-[clamp(1.5rem,3vw,2.4rem)] text-arrow">
            {who.highlight}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mute md:text-lg">
            {who.body}
          </p>
        </Reveal>
        <ul className="space-y-4">
          {who.points.map((point, i) => (
            <Reveal key={point} x={-24} delay={0.08 * i}>
              <li className="flex items-start gap-3 border-l-2 border-arrow pl-4 text-base text-ink/90 md:text-lg">
                {point}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
