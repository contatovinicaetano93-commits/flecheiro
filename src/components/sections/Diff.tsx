"use client";

import { diff, purpose } from "@/lib/content";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/ui/Reveal";

export function Diff() {
  return (
    <section
      className="section-pad border-t border-line-soft py-20 md:py-28"
      aria-labelledby="diff-title"
    >
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-4">{diff.eyebrow}</p>
        <h2
          id="diff-title"
          className="display max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-ink"
        >
          {diff.title}
        </h2>
        <p className="mt-3 text-xl text-arrow md:text-2xl">{diff.subtitle}</p>

        <div className="mt-12 grid gap-3 lg:grid-cols-2">
          <MotionCard className="rounded-2xl" as="div">
            <div className="p-5 md:p-6">
              <p className="text-[0.7rem] tracking-[0.18em] text-mute uppercase">
                O mercado entrega
              </p>
              <ul className="mt-4 space-y-2.5">
                {diff.market.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm text-mute md:text-[0.95rem]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mute/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </MotionCard>
          <MotionCard className="rounded-2xl border-arrow/45" as="div">
            <div className="p-5 md:p-6">
              <p className="text-[0.7rem] tracking-[0.18em] text-arrow uppercase">
                A Flecha Pro. entrega
              </p>
              <ul className="mt-4 space-y-2.5">
                {diff.us.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm text-ink md:text-[0.95rem]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-arrow shadow-[0_0_8px_rgba(255,213,33,0.8)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </MotionCard>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {diff.values.map((v) => (
            <span
              key={v}
              className="rounded-full border border-arrow/40 bg-arrow/10 px-4 py-2 text-[0.72rem] tracking-wide text-arrow uppercase"
            >
              {v}
            </span>
          ))}
        </div>

        <Reveal className="mt-20 max-w-3xl">
          <p className="eyebrow mb-4">{purpose.eyebrow}</p>
          <h3 className="display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.08] text-ink">
            {purpose.title}
          </h3>
          <p className="display mt-3 text-2xl text-arrow md:text-3xl">
            {purpose.highlight}
          </p>
          <p className="mt-5 text-base leading-relaxed text-mute md:text-lg">
            {purpose.body}
          </p>
          <p className="mt-6 border-l-2 border-arrow pl-4 font-medium text-ink">
            {purpose.mission}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
