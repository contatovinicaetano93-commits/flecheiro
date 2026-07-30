"use client";

import { useEffect, useState } from "react";
import { boot } from "@/lib/content";

type ForgePhase = "idle" | "forge" | "align" | "ready";

export function BootIntro() {
  const [visible, setVisible] = useState(0);
  const [phase, setPhase] = useState<"run" | "exit" | "done">("run");
  const [forge, setForge] = useState<ForgePhase>("idle");
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      setSkip(true);
      return;
    }

    let i = 0;
    setForge("forge");
    const tick = window.setInterval(() => {
      i += 1;
      setVisible(i);
      if (i === 2) setForge("align");
      if (i >= boot.lines.length) {
        window.clearInterval(tick);
        setForge("ready");
        window.setTimeout(() => setPhase("exit"), 900);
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
      <div className="section-pad relative z-10 grid w-full max-w-4xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-arrow" />
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-arrow uppercase">
              {boot.brand}
            </p>
          </div>
          <ul className="space-y-3 font-mono text-[0.8rem] tracking-wide text-ink/85 md:text-sm">
            {boot.lines.slice(0, visible).map((line) => (
              <li
                key={line.label}
                className="flex items-center justify-between gap-4"
              >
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

        <div className="relative mx-auto flex h-40 w-full max-w-sm items-center justify-center md:h-48">
          <svg
            viewBox="0 0 280 120"
            className={`boot-arrow h-full w-full text-arrow boot-arrow--${forge}`}
          >
            <circle
              className="boot-arrow__ring"
              cx="232"
              cy="60"
              r="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.35"
            />
            <circle
              className="boot-arrow__core"
              cx="232"
              cy="60"
              r="5"
              fill="currentColor"
            />
            <path
              className="boot-arrow__shaft"
              d="M24 60 H198"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="boot-arrow__tip"
              d="M178 42 L214 60 L178 78"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="boot-arrow__fletch"
              d="M36 46 L24 60 L36 74"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="absolute bottom-0 font-mono text-[0.62rem] tracking-[0.2em] text-mute uppercase">
            {forge === "forge" && "Forjando…"}
            {forge === "align" && "Alinhando…"}
            {forge === "ready" && "Pronta para lançar"}
            {forge === "idle" && "Preparando…"}
          </p>
        </div>
      </div>
    </div>
  );
}
