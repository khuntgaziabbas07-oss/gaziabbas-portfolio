"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const LINES = 46;
const STEPS = 84;
const PITCH = 0.42;
const ROLL = -0.36;
const RING_PITCH = 0.3;
const RING_ROLL = 0.5;
const RING_RADIUS = 1.42;
const LIGHT = normalise(0.62, 0.58, 0.53);

function normalise(x: number, y: number, z: number) {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length] as const;
}

/** Rotates a point towards the viewer, then within the picture plane. */
function rotate(x: number, y: number, z: number, pitch: number, roll: number) {
  const y1 = y * Math.cos(pitch) - z * Math.sin(pitch);
  const z1 = y * Math.sin(pitch) + z * Math.cos(pitch);
  return [
    x * Math.cos(roll) - y1 * Math.sin(roll),
    x * Math.sin(roll) + y1 * Math.cos(roll),
    z1,
  ] as const;
}

type RibbonPoint = [x: number, y: number, width: number];

/** Fills a line of varying thickness, like the swell of an engraved stroke. */
function fillRibbon(ctx: CanvasRenderingContext2D, points: RibbonPoint[], extra = 0) {
  if (points.length < 3) return;
  const normals = points.map((_, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
  });
  ctx.beginPath();
  points.forEach(([x, y, w], i) => {
    const half = w / 2 + extra;
    ctx.lineTo(x + normals[i][0] * half, y + normals[i][1] * half);
  });
  for (let i = points.length - 1; i >= 0; i--) {
    const [x, y, w] = points[i];
    const half = w / 2 + extra;
    ctx.lineTo(x - normals[i][0] * half, y - normals[i][1] * half);
  }
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  size: number,
  time: number,
  lean: { x: number; y: number },
) {
  const c = size / 2;
  const radius = size * 0.33;
  const pitch = PITCH + lean.y * 0.12;
  const roll = ROLL + lean.x * 0.08;
  const unit = size / 800;

  ctx.clearRect(0, 0, size, size);

  // Ring, split so that it passes behind and then in front of the planet.
  const ringFill = ctx.createLinearGradient(0, size, size, 0);
  ringFill.addColorStop(0, "#1673e6");
  ringFill.addColorStop(0.6, "#2a93ff");
  ringFill.addColorStop(1, "#b9ecff");

  const ringPoint = (angle: number) => {
    const [x, y, z] = rotate(
      Math.sin(angle) * RING_RADIUS,
      0,
      Math.cos(angle) * RING_RADIUS,
      RING_PITCH + lean.y * 0.06,
      RING_ROLL + lean.x * 0.05,
    );
    return { x: c + x * radius, y: c - y * radius, z };
  };
  const ringHalf = (from: number, front: boolean) => {
    const points: RibbonPoint[] = [];
    for (let i = 0; i <= 90; i++) {
      const angle = from + (i / 90) * Math.PI;
      const p = ringPoint(angle);
      const swell = front ? Math.pow(Math.cos(angle * 0.92 + 0.35), 2) * 13 : 0;
      points.push([p.x, p.y, (1.1 + swell) * unit]);
    }
    return points;
  };

  const starAngle = time * 0.16 + 1.9;
  const star = ringPoint(starAngle);
  const starInFront = star.z > 0;
  const paintStar = () => {
    ctx.fillStyle = "#e9f8ff";
    drawStar(ctx, star.x, star.y, 17 * unit);
  };

  ctx.globalAlpha = 0.55;
  ctx.fillStyle = ringFill;
  fillRibbon(ctx, ringHalf(Math.PI / 2, false));
  ctx.globalAlpha = 1;
  if (!starInFront) paintStar();

  // Body
  const body = ctx.createRadialGradient(
    c + radius * 0.5, c - radius * 0.5, 0,
    c, c, radius * 1.05,
  );
  body.addColorStop(0, "#0d1d30");
  body.addColorStop(1, "#06080b");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, radius, 0, Math.PI * 2);
  ctx.fill();

  // Engraved surface
  const ink = ctx.createLinearGradient(c - radius, c + radius, c + radius, c - radius);
  ink.addColorStop(0.08, "#ff8b42");
  ink.addColorStop(0.32, "#2f6fc4");
  ink.addColorStop(0.62, "#74d7ff");
  ink.addColorStop(1, "#f2fbff");
  ctx.fillStyle = ink;

  const spin = time * 0.09;
  for (let l = 1; l < LINES; l++) {
    const lat = -Math.PI / 2 + (l / LINES) * Math.PI;
    let points: RibbonPoint[] = [];
    for (let s = 0; s <= STEPS; s++) {
      const lon = -Math.PI + (s / STEPS) * Math.PI * 2;
      const u = lon + spin;
      const relief =
        Math.sin(3 * lat + 2 * u) * 0.5 +
        Math.sin(5 * lat - 3 * u + 1.7) * 0.3 +
        Math.cos(7 * lat + 5 * u) * 0.14;
      const bentLat = lat + relief * 0.045 * Math.cos(lat);
      const [x, y, z] = rotate(
        Math.cos(bentLat) * Math.sin(lon),
        Math.sin(bentLat),
        Math.cos(bentLat) * Math.cos(lon),
        pitch,
        roll,
      );
      if (z <= 0.015) {
        fillRibbon(ctx, points);
        points = [];
        continue;
      }
      const lit = x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2] + relief * 0.24;
      const rim = Math.pow(Math.max(0, -0.62 * x - 0.6 * y), 3) * (1 - z) * 2.6;
      const width = 0.3 + Math.pow(Math.max(0, lit), 1.35) * 6.2 + rim;
      points.push([c + x * radius, c - y * radius, width * unit]);
    }
    fillRibbon(ctx, points);
  }

  // The front of the ring cuts a clean gap through the engraving.
  const front = ringHalf(-Math.PI / 2, true);
  ctx.fillStyle = "#06080b";
  fillRibbon(ctx, front, 5 * unit);
  ctx.fillStyle = ringFill;
  fillRibbon(ctx, front);
  if (starInFront) paintStar();
}

/** Decorative canvas. Pauses off screen and holds still for reduced motion. */
export function EngravedPlanet({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let size = 0;
    let frame = 0;
    let visible = false;
    let last = 0;
    let time = 6;
    const target = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };

    const tick = (now: number) => {
      time += Math.min(0.05, (now - last) / 1000);
      last = now;
      lean.x += (target.x - lean.x) * 0.04;
      lean.y += (target.y - lean.y) * 0.04;
      drawScene(ctx, size, time, lean);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (!visible || reducedMotion) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawScene(ctx, size, time, lean);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    resize.observe(canvas);
    intersection.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
