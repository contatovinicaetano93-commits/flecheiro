"use client";

import { useState } from "react";
import { pillars, solutions, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Solutions() {
  const [active, setActive] = useState(solutions[0].id);
  const current = solutions.find((s) => s.id === active) ?? solutions[0];

  const groups = Array.from(new Set(solutions.map((s) => s.group)));

  return (
    <section
      id="ecossistema"
      className="section-pad border-t border-line-soft py-20 md:py-28"
      aria-labelledby="eco-title"
    >
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-4">Ecossistema</p>
        <h2
          id="eco-title"
          className="display max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-ink"
        >
          Tudo que sua empresa precisa, em um único lugar.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-mute md:text-lg">
          De projetos pequenos a grandes — visão 360° da empresa e do propósito.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-line-soft bg-surface px-5 py-5"
            >
              <h3 className="font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-mute">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-[0.7rem] tracking-[0.18em] text-mute uppercase">
              Soluções do Hub
            </p>
            <div className="mt-4 space-y-6">
              {groups.map((group) => (
                <div key={group}>
                  <p className="mb-2 text-[0.65rem] tracking-[0.16em] text-arrow uppercase">
                    {group}
                  </p>
                  <ul className="space-y-2">
                    {solutions
                      .filter((s) => s.group === group)
                      .map((sol) => {
                        const isActive = sol.id === active;
                        return (
                          <li key={sol.id}>
                            <button
                              type="button"
                              onClick={() => setActive(sol.id)}
                              className={`focus-ring w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                                isActive
                                  ? "border-arrow bg-surface-hover text-ink"
                                  : "border-line-soft bg-transparent text-mute hover:border-arrow-dim hover:text-ink"
                              }`}
                            >
                              {sol.title}
                            </button>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-arrow/30 bg-void-soft p-7 md:p-9">
            <p className="eyebrow">{current.group}</p>
            <h3 className="display mt-3 text-3xl text-ink md:text-4xl">
              {current.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-mute md:text-lg">
              {current.pitch}
            </p>
            <MagneticButton
              href={waLink(current.message)}
              className="btn-primary mt-8"
              external
            >
              {current.cta}
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
