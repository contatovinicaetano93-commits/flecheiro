"use client";

import { cases } from "@/lib/content";
import { MotionCard } from "@/components/ui/MotionCard";

const tape = [
  "ESTRATÉGIA",
  "DIREÇÃO",
  "PROPÓSITO",
  "HUB B2B",
  "3Ps DO PRO",
  "FORJAR",
  "ALINHAR",
  "LANÇAR",
];

export function Cases() {
  const loop = [...cases, ...cases];
  const tapeLoop = [...tape, ...tape];

  return (
    <section
      id="flechas"
      className="border-t border-line-soft py-20 md:py-28"
      aria-labelledby="cases-title"
    >
      <div className="tape-row overflow-hidden py-3" aria-hidden>
        <div className="marquee-track gap-8 px-4">
          {tapeLoop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="shrink-0 text-[0.7rem] tracking-[0.22em] text-mute/70 uppercase transition-colors hover:text-arrow"
            >
              {item}
              <span className="ml-8 text-arrow">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="section-pad mx-auto mt-12 max-w-7xl">
        <p className="eyebrow mb-4">Flechas que escolheram direção</p>
        <h2
          id="cases-title"
          className="display max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-ink"
        >
          Marcas que já miraram conosco.
        </h2>
      </div>

      <div className="marquee-hover mt-10 overflow-hidden">
        <div className="marquee-track gap-3 px-4">
          {loop.map((item, i) => (
            <MotionCard
              key={`${item.title}-${i}`}
              className="w-[260px] shrink-0 rounded-xl md:w-[280px]"
            >
              <div className="card-dense p-4">
                <p className="text-[0.62rem] tracking-[0.16em] text-arrow uppercase">
                  {item.client}
                </p>
                <h3 className="text-base font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-snug text-mute">{item.body}</p>
                <p className="card-dense__foot">Case · direção estratégica</p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
