"use client";

import { useMemo, useState } from "react";
import { quest, solutions, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Answers = Record<string, string>;

export function TargetQuest() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const current = quest.steps[step];
  const progress = done ? 100 : Math.round((step / quest.steps.length) * 100);

  const recommended = useMemo(() => {
    const tagScore = new Map<string, number>();
    quest.steps.forEach((s) => {
      const chosen = answers[s.id];
      const opt = s.options.find((o) => o.id === chosen);
      opt?.tags.forEach((tag) => {
        tagScore.set(tag, (tagScore.get(tag) ?? 0) + 1);
      });
    });

    const ranked = solutions
      .map((sol) => ({
        sol,
        score: tagScore.get(sol.id) ?? 0,
      }))
      .sort((a, b) => b.score - a.score);

    const top = ranked.filter((r) => r.score > 0).slice(0, 3);
    if (top.length) return top.map((t) => t.sol);
    return solutions.slice(0, 3);
  }, [answers]);

  const labels = useMemo(() => {
    return quest.steps
      .map((s) => {
        const chosen = answers[s.id];
        return s.options.find((o) => o.id === chosen)?.label;
      })
      .filter(Boolean) as string[];
  }, [answers]);

  const waMessage = useMemo(() => {
    const rec = recommended.map((r) => r.title).join(", ");
    return `Olá! Vim pelo site da A Flecha Pro. Defini meu alvo: ${labels.join(" · ")}. Interesse em: ${rec}.`;
  }, [labels, recommended]);

  const select = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
  };

  const next = () => {
    if (!answers[current.id]) return;
    if (step < quest.steps.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    setDone(true);
  };

  const back = () => {
    if (done) {
      setDone(false);
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  return (
    <section
      id="alvo"
      className="section-pad relative overflow-hidden border-t border-line-soft py-20 md:py-28"
      aria-labelledby="quest-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,213,33,0.07),transparent_55%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="eyebrow mb-4">{quest.eyebrow}</p>
        <h2
          id="quest-title"
          className="display text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.05] text-ink"
        >
          {quest.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-mute md:text-lg">
          {quest.subtitle}
        </p>

        <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-line-soft">
          <div
            className="h-full rounded-full bg-arrow transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-[0.7rem] tracking-[0.16em] text-mute uppercase">
          {done
            ? "Alvo definido"
            : `Passo ${step + 1} de ${quest.steps.length}`}
        </p>

        {!done ? (
          <div className="mt-10">
            <h3 className="display text-2xl text-ink md:text-3xl">
              {current.question}
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {current.options.map((opt) => {
                const active = answers[current.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => select(opt.id)}
                    className={`quest-option focus-ring rounded-xl border border-line-soft bg-surface px-4 py-4 text-left text-sm font-medium text-ink md:text-[0.95rem] ${
                      active ? "is-active" : ""
                    }`}
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-arrow/70" />
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={back}
                  className="focus-ring btn-ghost text-sm"
                >
                  Voltar
                </button>
              )}
              <button
                type="button"
                onClick={next}
                disabled={!answers[current.id]}
                className="focus-ring btn-primary text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step === quest.steps.length - 1 ? "Mirar o alvo" : "Continuar"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-arrow/40 bg-void-soft p-6 md:p-8">
            <p className="eyebrow">Resultado da mira</p>
            <h3 className="display mt-3 text-2xl text-ink md:text-3xl">
              Seu caminho sugerido
            </h3>
            <p className="mt-3 text-sm text-mute">
              Com base nas suas respostas:{" "}
              <span className="text-ink/90">{labels.join(" · ")}</span>
            </p>

            <ul className="mt-6 space-y-3">
              {recommended.map((sol, i) => (
                <li
                  key={sol.id}
                  className="flex items-start gap-4 rounded-xl border border-line-soft bg-surface px-4 py-4"
                >
                  <span className="display text-xl text-arrow">{`0${i + 1}`}</span>
                  <div>
                    <p className="font-semibold text-ink">{sol.title}</p>
                    <p className="mt-1 text-sm text-mute">{sol.pitch}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                href={waLink(waMessage)}
                className="btn-primary"
                external
              >
                Lançar no WhatsApp
              </MagneticButton>
              <button
                type="button"
                onClick={reset}
                className="focus-ring btn-ghost text-sm"
              >
                Refazer mira
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
