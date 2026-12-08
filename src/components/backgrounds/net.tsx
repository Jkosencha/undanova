"use client";

/**
 * "Connected network" background for the home hero: small mist-blue points
 * drift slowly and bounce off the edges; points closer than LINK px are joined
 * by a thin line that fades with distance, and points near the cursor link to
 * it. Fills its parent (place it inside a positioned element).
 *
 * Kept light: fewer points on phones, paused when it's off-screen, faded out
 * (inline opacity 0 on its parent) or the tab is hidden, and a single still
 * frame under reduced motion.
 */
import { useEffect, useRef } from "react";

const MIST = "143, 179, 196"; // #8FB3C4, the logo's dot
const LINK = 130; // px: join points closer than this
const CURSOR_LINK = 180; // px: join points this close to the cursor
const SPEED = 0.25; // px per frame (at 60fps), kept slow

type Point = { x: number; y: number; vx: number; vy: number };

export function NetBackground({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let cursor: { x: number; y: number } | null = null;
    let frame = 0;
    let visible = true;

    const seed = () => {
      const count = window.innerWidth < 600 ? 40 : 90;
      points = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = SPEED * (0.4 + Math.random() * 0.6);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = host.getBoundingClientRect();
      const [oldWidth, oldHeight] = [width, height];
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Keep points where they were, in proportion; start afresh if there was no size before.
      if (points.length === 0 || !oldWidth || !oldHeight) seed();
      else
        points.forEach((p) => {
          p.x *= width / oldWidth;
          p.y *= height / oldHeight;
        });
      if (still) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${MIST}, ${(1 - Math.sqrt(d2) / LINK) * 0.45})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (cursor) {
          const dx = a.x - cursor.x;
          const dy = a.y - cursor.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CURSOR_LINK * CURSOR_LINK) {
            ctx.strokeStyle = `rgba(${MIST}, ${(1 - Math.sqrt(d2) / CURSOR_LINK) * 0.7})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(cursor.x, cursor.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = `rgba(${MIST}, 0.9)`;
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
        }
        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
          p.y = Math.max(0, Math.min(height, p.y));
        }
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    // Shown: false while the host is faded fully out with an inline opacity of 0
    // (the hero's teal page before it appears), so nothing runs unseen.
    const isShown = () => parseFloat(host.style.opacity || "1") > 0;
    let shown = isShown();

    const start = () => {
      if (still || frame || !visible || !shown || document.hidden) return;
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(host);

    // Pause while off-screen or the tab is hidden.
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    viewObserver.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const fadeObserver = new MutationObserver(() => {
      shown = isShown();
      if (shown) start();
      else stop();
    });
    fadeObserver.observe(host, { attributes: true, attributeFilter: ["style"] });

    // The cursor: tracked on the whole hero, since content sits above the canvas.
    const section = host.closest("section") ?? host;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      cursor = { x: e.clientX - box.left, y: e.clientY - box.top };
      if (still) draw();
    };
    const onLeave = () => {
      cursor = null;
      if (still) draw();
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    start();
    return () => {
      stop();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      fadeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
