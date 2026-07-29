"use client";

import { useEffect, useState } from "react";
import { boot } from "@/lib/content";

export function BootIntro() {
  const [visible, setVisible] = useState(0);
  const [phase, setPhase] = useState<"run" | "exit" | "done">("run");
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      setSkip(true);
      return;
    }

    let i = 0;
    const tick = window.setInterval(() => {
      i += 1;
      setVisible(i);
      if (i >= boot.lines.length) {
        window.clearInterval(tick);
        window.setTimeout(() => setPhase("exit"), 700);
      }
    }, 420);

    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = window.setTimeout(() => setPhase("done"), 750);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (skip || phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-void ${
        phase === "exit" ? "boot-intro--exit" : ""
      }`}
      aria-hidden
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="section-pad relative z-10 w-full max-w-2xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-arrow" />
          <p className="font-mono text-[0.65rem] tracking-[0.22em] text-arrow uppercase">
            {boot.brand}
          </p>
        </div>
        <ul className="space-y-3 font-mono text-[0.8rem] tracking-wide text-ink/85 md:text-sm">
          {boot.lines.slice(0, visible).map((line) => (
            <li key={line.label} className="flex items-center justify-between gap-4">
              <span>{line.label}</span>
              {line.status ? (
                <span className="animate-pulse-glow text-arrow">{line.status}</span>
              ) : (
                <span className="boot-cursor inline-block h-3 w-2 bg-arrow" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
