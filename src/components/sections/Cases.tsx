"use client";

import { cases } from "@/lib/content";

const tape = [
  "ESTRATÉGIA",
  "DIREÇÃO",
  "PROPÓSITO",
  "HUB B2B",
  "3Ps DO PRO",
  "O ALVO",
  "A FORJA",
  "O VOO",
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
              className="shrink-0 text-[0.7rem] tracking-[0.22em] text-mute/55 uppercase transition-colors hover:text-arrow"
            >
              {item}
              <span className="ml-8 text-arrow/50">/</span>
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

      <div className="mt-12 overflow-hidden marquee-hover">
        <div className="marquee-track gap-4 px-4">
          {loop.map((item, i) => (
            <article
              key={`${item.title}-${i}`}
              className="w-[280px] shrink-0 rounded-2xl border border-line-soft bg-surface p-5 md:w-[320px]"
            >
              <p className="text-[0.65rem] tracking-[0.16em] text-arrow uppercase">
                {item.client}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-mute">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
