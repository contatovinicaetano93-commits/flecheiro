"use client";

import { useEffect, useState } from "react";
import { guideStages } from "@/lib/content";

export function GuideRail() {
  const [active, setActive] = useState(guideStages[0].id);

  useEffect(() => {
    const ids = guideStages.map((s) => s.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className="pointer-events-none fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 xl:block"
      aria-label="Progresso da jornada"
    >
      <ol className="pointer-events-auto flex flex-col items-end gap-3">
        {guideStages.map((stage) => {
          const isActive = active === stage.id;
          return (
            <li key={stage.id}>
              <a
                href={`#${stage.id}`}
                className="focus-ring group flex items-center gap-2.5"
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`text-[0.65rem] tracking-[0.14em] uppercase transition-colors ${
                    isActive ? "text-arrow" : "text-mute/50 group-hover:text-mute"
                  }`}
                >
                  {stage.label}
                </span>
                <span
                  className={`guide-dot block h-2 w-2 rounded-full ${
                    isActive ? "is-active" : "bg-mute/35"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
