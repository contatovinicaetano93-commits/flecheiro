"use client";

import { useState } from "react";
import { pillars, solutions, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MotionCard } from "@/components/ui/MotionCard";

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

        <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <MotionCard key={p.title} className="rounded-xl" as="div">
              <div className="flex items-start gap-3 p-4">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-arrow shadow-[0_0_10px_rgba(255,213,33,0.7)]"
                  aria-hidden
                />
                <div>
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm text-mute">{p.body}</p>
                </div>
              </div>
            </MotionCard>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-[0.7rem] tracking-[0.18em] text-mute uppercase">
              Soluções do Hub
            </p>
            <div className="mt-4 space-y-5">
              {groups.map((group) => (
                <div key={group}>
                  <p className="mb-2 text-[0.65rem] tracking-[0.16em] text-arrow uppercase">
                    {group}
                  </p>
                  <ul className="grid gap-2">
                    {solutions
                      .filter((s) => s.group === group)
                      .map((sol) => {
                        const isActive = sol.id === active;
                        return (
                          <li key={sol.id}>
                            <button
                              type="button"
                              onClick={() => setActive(sol.id)}
                              className={`focus-ring w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-[border-color,background,color,transform] duration-200 ${
                                isActive
                                  ? "translate-x-1 border-arrow bg-surface-hover text-ink shadow-[0_0_20px_rgba(255,213,33,0.15)]"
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

          <MotionCard className="rounded-2xl border-arrow/40" as="div">
            <div className="card-dense min-h-[280px] p-6 md:p-8">
              <p className="eyebrow">{current.group}</p>
              <h3 className="display text-3xl text-ink md:text-4xl">
                {current.title}
              </h3>
              <p className="text-base leading-relaxed text-mute md:text-lg">
                {current.pitch}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <MagneticButton
                  href={waLink(current.message)}
                  className="btn-primary"
                  external
                >
                  {current.cta}
                </MagneticButton>
                <span className="text-[0.7rem] tracking-[0.16em] text-arrow uppercase">
                  Próximo passo · WhatsApp
                </span>
              </div>
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
