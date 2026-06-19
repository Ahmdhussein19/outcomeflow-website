"use client";

import { useEffect, useRef } from "react";

const FRAME_PATH = [
  { t: 0, x: 0, y: 0 },
  { t: 0.25, x: 100, y: 0 },
  { t: 0.5, x: 100, y: 100 },
  { t: 0.65, x: 0, y: 100 },
  { t: 1, x: 0, y: 0 },
] as const;

/** Higher = full border loop completes in less scroll distance */
const SCROLL_SPEED = 1;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function interpolateFramePath(progress: number) {
  const p = clamp(progress, 0, 1);

  for (let i = 0; i < FRAME_PATH.length - 1; i++) {
    const a = FRAME_PATH[i];
    const b = FRAME_PATH[i + 1];
    if (p >= a.t && p <= b.t) {
      const span = b.t - a.t;
      const local = span === 0 ? 0 : (p - a.t) / span;
      return {
        x: a.x + (b.x - a.x) * local,
        y: a.y + (b.y - a.y) * local,
      };
    }
  }

  const last = FRAME_PATH[FRAME_PATH.length - 1];
  return { x: last.x, y: last.y };
}

function getScrollProgress(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const rangeLength = (viewportHeight + rect.height) / SCROLL_SPEED;

  if (rangeLength <= 0) return 0;

  return clamp(window.scrollY / rangeLength, 0, 1);
}

const DEPTH = {
  tilt: 10,
  lift: -28,
  scale: 1.04,
  translateZ: 32,
  floorOpacity: 0.83,
  floorScale: 1,
} as const;

function getFrameDepth(scrollY: number, viewportHeight: number) {
  // 1 at page top → 0 after ~65% viewport scroll
  const focus = clamp(1 - scrollY / (viewportHeight * 0.65), 0, 1);

  return {
    focus,
    tiltX: focus * DEPTH.tilt,
    lift: focus * DEPTH.lift,
    scale: 1 + focus * (DEPTH.scale - 1),
    depth: focus * DEPTH.translateZ,
    floorOpacity: 0.08 + focus * (DEPTH.floorOpacity - 0.08),
    floorScale: 0.88 + focus * (DEPTH.floorScale - 0.88),
  };
}

export function ProductFrame({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const glow = glowRef.current;
    const floor = floorRef.current;
    if (!stage || !frame || !glow) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let rafId = 0;
    let pointerYaw = 0;
    let pointerPitch = 0;

    const resetPointerTilt = () => {
      pointerYaw = 0;
      pointerPitch = 0;
    };

    const updateFrame = () => {
      rafId = 0;

      const { x, y } = interpolateFramePath(getScrollProgress(frame));
      glow.style.setProperty("--glow-x", `${x}%`);
      glow.style.setProperty("--glow-y", `${y}%`);

      if (prefersReducedMotion) return;

      const frameDepth = getFrameDepth(window.scrollY, window.innerHeight);
      const { focus, tiltX, lift, scale, depth: translateZ, floorOpacity, floorScale } =
        frameDepth;

      const tilt = tiltX + pointerPitch * focus;
      const yaw = pointerYaw * focus;

      frame.style.transform = [
        `translateY(${lift}px)`,
        `translateZ(${translateZ}px)`,
        `scale(${scale})`,
        `rotateX(${tilt}deg)`,
        `rotateY(${yaw}deg)`,
      ].join(" ");

      frame.classList.toggle("is-flat", frameDepth.focus < 0.02);
      stage.classList.toggle("is-flat", frameDepth.focus < 0.02);

      if (floor) {
        floor.style.opacity = `${floorOpacity}`;
        floor.style.transform = `scale(${floorScale})`;
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = frame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      pointerYaw = x * -2.25;
      pointerPitch = y * 1.35;
      scheduleUpdate();
    };

    const onPointerLeave = () => {
      resetPointerTilt();
      scheduleUpdate();
    };

    updateFrame();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    if (!prefersReducedMotion && finePointer) {
      stage.addEventListener("pointermove", onPointerMove);
      stage.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={stageRef} className="frame-stage">
      <div ref={floorRef} className="frame-stage__floor" aria-hidden="true" />
      <div ref={frameRef} className="frame frame--depth">
        <div ref={glowRef} className="frame-glow" aria-hidden="true" />
        <div className="frame-rim" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
