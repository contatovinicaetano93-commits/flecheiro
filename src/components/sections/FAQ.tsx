"use client";

import { useState } from "react";
import { faq } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="section-pad border-t border-line-soft py-20 md:py-28"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">Clareza antes do primeiro passo</p>
        <h2
          id="faq-title"
          className="display text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink"
        >
          Perguntas que miram o essencial.
        </h2>

        <ul className="mt-10 divide-y divide-line-soft border-y border-line-soft">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  className="focus-ring flex w-full items-start justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="text-base font-semibold text-ink md:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-arrow transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-350 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-mute md:text-[0.95rem]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
