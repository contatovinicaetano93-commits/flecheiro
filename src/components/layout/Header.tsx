"use client";

import { useEffect, useState } from "react";
import { nav, site, waLink } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-400 ${
        scrolled
          ? "border-b border-line-soft bg-void/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-pad mx-auto flex h-16 max-w-7xl items-center justify-between md:h-[4.25rem]">
        <a href="#topo" className="focus-ring group flex items-center gap-2.5">
          <span
            className="relative flex h-8 w-8 items-center justify-center"
            aria-hidden
          >
            <svg viewBox="0 0 32 32" className="h-7 w-7 text-arrow">
              <circle
                cx="16"
                cy="16"
                r="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.35"
              />
              <circle
                cx="16"
                cy="16"
                r="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.55"
              />
              <path
                d="M6 16h14l-3.5-3.5M20 16l-3.5 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="display text-[0.95rem] tracking-tight text-ink md:text-base">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring text-[0.8rem] font-medium tracking-wide text-mute transition-colors hover:text-arrow"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MagneticButton
          href={waLink(
            "Olá! Vim pelo site da A Flecha Pro. e gostaria de conversar sobre uma demanda.",
          )}
          className="btn-primary text-[0.78rem] md:text-[0.82rem]"
          external
        >
          Vamos conversar
        </MagneticButton>
      </div>
    </header>
  );
}
