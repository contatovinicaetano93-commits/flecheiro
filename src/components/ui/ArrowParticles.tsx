"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  ox: number;
  oy: number;
  r: number;
  a: number;
  speed: number;
};

function buildTargetPoints(cx: number, cy: number, scale: number) {
  const pts: { x: number; y: number }[] = [];
  const rings = [0.22, 0.42, 0.62, 0.82];
  for (const ring of rings) {
    const radius = scale * ring;
    const count = Math.floor(28 + ring * 50);
    for (let i = 0; i < count; i += 1) {
      const ang = (i / count) * Math.PI * 2;
      pts.push({
        x: cx + Math.cos(ang) * radius,
        y: cy + Math.sin(ang) * radius,
      });
    }
  }
  // arrow shaft + tip
  for (let i = 0; i < 40; i += 1) {
    pts.push({
      x: cx - scale * 0.75 + (i / 39) * scale * 0.95,
      y: cy + Math.sin(i * 0.35) * 1.2,
    });
  }
  for (let i = 0; i < 16; i += 1) {
    const t = i / 15;
    pts.push({
      x: cx + scale * 0.2 + t * scale * 0.18,
      y: cy - scale * 0.12 + t * scale * 0.12,
    });
    pts.push({
      x: cx + scale * 0.2 + t * scale * 0.18,
      y: cy + scale * 0.12 - t * scale * 0.12,
    });
  }
  // center core
  for (let i = 0; i < 18; i += 1) {
    const ang = (i / 18) * Math.PI * 2;
    pts.push({
      x: cx + Math.cos(ang) * scale * 0.05,
      y: cy + Math.sin(ang) * scale * 0.05,
    });
  }
  return pts;
}

export function ArrowParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let particles: Particle[] = [];
    let progress = 0;
    let scatter = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.min(w, h) * 0.38;
      const cx = w * 0.52;
      const cy = h * 0.48;
      const targets = buildTargetPoints(cx, cy, scale);
      const count = Math.min(520, targets.length * 2);
      particles = Array.from({ length: count }, (_, i) => {
        const t = targets[i % targets.length];
        const ox = cx + (Math.random() - 0.5) * w * 1.2;
        const oy = cy + (Math.random() - 0.5) * h * 1.1;
        return {
          x: ox,
          y: oy,
          ox,
          oy,
          tx: t.x + (Math.random() - 0.5) * 2.5,
          ty: t.y + (Math.random() - 0.5) * 2.5,
          r: 0.7 + Math.random() * 1.6,
          a: 0.25 + Math.random() * 0.65,
          speed: 0.45 + Math.random() * 0.55,
        };
      });
    };

    const onScroll = () => {
      const max = Math.max(1, window.innerHeight * 0.9);
      scatter = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      if (!reduced) {
        progress = Math.min(1, progress + 0.008);
      } else {
        progress = 1;
      }
      const pEase = progress * progress * (3 - 2 * progress);
      const t = time * 0.001;

      for (const p of particles) {
        const assemble = Math.min(1, pEase * p.speed * 1.35);
        const ax = p.ox + (p.tx - p.ox) * assemble;
        const ay = p.oy + (p.ty - p.oy) * assemble;
        const breathX = Math.sin(t * 0.7 + p.tx * 0.02) * 1.4;
        const breathY = Math.cos(t * 0.55 + p.ty * 0.02) * 1.4;
        const sx = ax + (p.ox - ax) * scatter * 1.15 + breathX * (1 - scatter);
        const sy = ay + (p.oy - ay) * scatter * 1.15 + breathY * (1 - scatter);
        p.x = sx;
        p.y = sy;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 213, 33, ${p.a * (1 - scatter * 0.75) * assemble * 1.15})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
