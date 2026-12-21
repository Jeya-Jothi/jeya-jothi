"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Echo-trail cursor effect for big text.
 *
 * Two ghost copies of the text, tinted in the brand reds, sit behind the sharp
 * text. Near the cursor they slide out behind your movement: the faster you
 * move, the longer the echoes stretch; when you slow down they settle into a
 * thin colour fringe. Away from the cursor nothing shows.
 *
 * The real text stays in the DOM (SEO safe); ghosts are aria-hidden.
 * Only runs with a mouse (hover + fine pointer) and when motion is allowed.
 * The animation loop sleeps whenever the cursor is away.
 *
 * (Same name and usage as before: <LiquidText>...</LiquidText>.)
 */
export default function LiquidText({
  children,
  className = "",
  /** Size of the area around the cursor where echoes appear, in px */
  radius = 300,
  /** Longest an echo can stretch while you move fast, in px */
  trail = 70,
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
  trail?: number;
}) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const nearId = `echo-near-${uid}`;
  const farId = `echo-far-${uid}`;

  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const wrapNear = useRef<HTMLDivElement>(null);
  const wrapFar = useRef<HTMLDivElement>(null);
  const innerNear = useRef<HTMLDivElement>(null);
  const innerFar = useRef<HTMLDivElement>(null);

  // Mouse devices only (no touch), and not for reduced-motion users
  useEffect(() => {
    if (reduce) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    const wraps = [wrapNear.current, wrapFar.current];
    const near = innerNear.current;
    const far = innerFar.current;
    if (!root || !near || !far || wraps.some((w) => !w)) return;

    // target cursor (local px), smoothed cursor, and its radius
    let tx = 0,
      ty = 0,
      tr = 0;
    let cx = 0,
      cy = 0,
      cr = 0;
    // pointer velocity (smoothed, px per event)
    let vx = 0,
      vy = 0;
    // current echo offsets
    let n = { x: 0, y: 0 };
    let f = { x: 0, y: 0 };
    let raf = 0;
    let running = false;

    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const hide = () => {
      for (const w of wraps) if (w) w.style.visibility = "hidden";
    };

    const paint = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cr += (tr - cr) * 0.12;
      vx *= 0.9; // velocity fades when the mouse stops
      vy *= 0.9;

      // Where each echo wants to be: opposite to the movement, plus a small
      // constant fringe so a colour edge is always visible near the cursor
      const nTx = clamp(-vx * 1.4, trail * 0.5) - 5;
      const nTy = clamp(-vy * 1.4, trail * 0.5) - 2;
      const fTx = clamp(-vx * 2.6, trail) - 10;
      const fTy = clamp(-vy * 2.6, trail) - 4;
      // The far echo lags more, which gives the trailing look
      n.x += (nTx - n.x) * 0.2;
      n.y += (nTy - n.y) * 0.2;
      f.x += (fTx - f.x) * 0.1;
      f.y += (fTy - f.y) * 0.1;

      near.style.transform = `translate3d(${n.x}px, ${n.y}px, 0)`;
      far.style.transform = `translate3d(${f.x}px, ${f.y}px, 0)`;

      if (cr < 1 && tr === 0) {
        hide();
        running = false;
        return;
      }

      const mask = `radial-gradient(circle ${cr}px at ${cx}px ${cy}px, #000 0%, #000 45%, transparent 100%)`;
      for (const w of wraps) {
        if (!w) continue;
        w.style.visibility = "visible";
        w.style.maskImage = w.style.webkitMaskImage = mask;
      }

      raf = requestAnimationFrame(paint);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(paint);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return; // hidden at this breakpoint
      // The hero squeezes sideways on scroll; convert screen px to local px
      const sx = rect.width / (root.offsetWidth || rect.width);
      const sy = rect.height / (root.offsetHeight || rect.height);
      // How far the cursor is from the text box (0 when inside it)
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const isNear = Math.hypot(dx, dy) < radius * 0.6;

      tx = (e.clientX - rect.left) / sx;
      ty = (e.clientY - rect.top) / sy;
      vx = vx * 0.6 + (e.movementX / sx) * 0.4;
      vy = vy * 0.6 + (e.movementY / sy) * 0.4;
      tr = isNear ? radius : 0;
      if (isNear && cr < 1) {
        cx = tx;
        cy = ty;
      }
      if (isNear || cr >= 1) start();
    };

    const onLeave = () => {
      tr = 0;
      start();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, radius, trail]);

  const ghost =
    "pointer-events-none absolute inset-0 select-none will-change-[mask-image]";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {enabled && (
        <>
          {/* Two flat-colour filters: they paint the text silhouette in a
              single brand colour. Static, so they cost almost nothing. */}
          <svg
            width="0"
            height="0"
            className="pointer-events-none absolute"
            aria-hidden="true"
            focusable="false"
          >
            <filter id={farId} colorInterpolationFilters="sRGB">
              <feFlood
                style={{ floodColor: "var(--color-sceptre-200, #f2b8bf)" }}
              />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
            <filter id={nearId} colorInterpolationFilters="sRGB">
              <feFlood
                style={{ floodColor: "var(--color-sceptre-400, #cf5f6e)" }}
              />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </svg>

          {/* Far echo (pale), behind everything */}
          <div
            ref={wrapFar}
            aria-hidden="true"
            className={ghost}
            style={{ visibility: "hidden" }}
          >
            <div
              ref={innerFar}
              className="will-change-transform"
              style={{ filter: `url(#${farId})` }}
            >
              {children}
            </div>
          </div>

          {/* Near echo (stronger) */}
          <div
            ref={wrapNear}
            aria-hidden="true"
            className={ghost}
            style={{ visibility: "hidden" }}
          >
            <div
              ref={innerNear}
              className="will-change-transform"
              style={{ filter: `url(#${nearId})` }}
            >
              {children}
            </div>
          </div>
        </>
      )}

      {/* Sharp, real text, always on top */}
      <div className="relative">{children}</div>
    </div>
  );
}
