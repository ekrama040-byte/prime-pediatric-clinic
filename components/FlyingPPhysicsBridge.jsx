"use client";

import { useEffect, useRef } from "react";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const ROPE_COUNT = 14;

// Normalized resting S-curve for the stethoscope rope matching /prime-p-logo.png
// Coordinates are relative to center (0, 0) in units of `size` (-0.5 .. +0.5)
const REST_CURVE = Array.from({ length: ROPE_COUNT }, (_, i) => {
  const t = i / (ROPE_COUNT - 1);
  if (t < 0.45) {
    const u = t / 0.45;
    return {
      x: -0.09 + u * 0.13,
      y: 0.08 + u * 0.31,
    };
  }
  const u = (t - 0.45) / 0.55;
  const angle = Math.PI - u * Math.PI * 1.15;
  return {
    x: 0.19 + Math.cos(angle) * 0.15,
    y: 0.28 + Math.sin(angle) * 0.14 - u * 0.03,
  };
});

export default function FlyingPPhysicsBridge() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Load the REAL Prime Pediatric P cutout (used for the authentic photorealistic P head)
    const pImg = new Image();
    pImg.src = "/prime-p-logo.png";

    const body = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.43,
      size: window.innerHeight * 0.5,
      vx: 0,
      vy: 0,
      vSize: 0,
      rot: 0,
      active: false,
    };

    const rope = Array.from({ length: ROPE_COUNT }, () => ({
      x: 0,
      y: 0,
      oldX: 0,
      oldY: 0,
    }));

    const resetRopeToRest = (cx, cy, size) => {
      for (let i = 0; i < ROPE_COUNT; i++) {
        const rx = cx + REST_CURVE[i].x * size;
        const ry = cy + REST_CURVE[i].y * size;
        rope[i].x = rx;
        rope[i].y = ry;
        rope[i].oldX = rx;
        rope[i].oldY = ry;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Draw ONLY the REAL photorealistic P head from /prime-p-logo.png (clipping out the frozen rope quadrant)
    const drawRealPHead = (cx, cy, size, rotRad) => {
      if (!pImg.complete || pImg.naturalWidth === 0) return;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotRad);

      const half = size / 2;

      // Clip polygon: keeps 100% of the real P head & left stem, excludes only the bottom-right static rope
      ctx.beginPath();
      ctx.moveTo(-half, -half);
      ctx.lineTo(half, -half);
      ctx.lineTo(half, half * 0.14); // just below the P bowl on the right
      ctx.lineTo(-half * 0.22, half * 0.14); // step inward to the P stem
      ctx.lineTo(-half * 0.22, half); // down along the right edge of the P stem
      ctx.lineTo(-half, half);
      ctx.closePath();
      ctx.clip();

      ctx.shadowColor = "rgba(0, 102, 178, 0.32)";
      ctx.shadowBlur = Math.max(4, size * 0.05);
      ctx.drawImage(pImg, -half, -half, size, size);

      ctx.restore();
    };

    // Draw the live Verlet physics stethoscope rope matched to the exact real P blue
    const drawPhysicsRope = (size) => {
      ctx.save();

      const tubeWidth = Math.max(2.4, size * 0.044);
      const tipRadius = Math.max(4.2, size * 0.088);

      ctx.shadowColor = "rgba(0, 92, 160, 0.32)";
      ctx.shadowBlur = Math.max(4, size * 0.045);
      ctx.shadowOffsetY = Math.max(1.5, size * 0.018);

      ctx.beginPath();
      ctx.moveTo(rope[0].x, rope[0].y);
      for (let i = 1; i < ROPE_COUNT - 1; i++) {
        const midX = (rope[i].x + rope[i + 1].x) * 0.5;
        const midY = (rope[i].y + rope[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(rope[i].x, rope[i].y, midX, midY);
      }
      ctx.lineTo(rope[ROPE_COUNT - 1].x, rope[ROPE_COUNT - 1].y);

      ctx.strokeStyle = "#0B69A8";
      ctx.lineWidth = tubeWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      // Glossy 3D highlight along the rope matching the real sign sheen
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
      ctx.lineWidth = Math.max(1, tubeWidth * 0.26);
      ctx.stroke();

      // Weighted round stethoscope chestpiece at the rope tip
      const tip = rope[ROPE_COUNT - 1];

      ctx.beginPath();
      ctx.arc(tip.x, tip.y, tipRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#0B69A8";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tip.x, tip.y, tipRadius * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = "#EFF6FB";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tip.x, tip.y, tipRadius * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = "#0B69A8";
      ctx.fill();

      ctx.restore();
    };

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.028, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const originEl = document.getElementById("hero-p-origin");
      const eraserEl = document.getElementById("hero-p-eraser");
      const dockEl = document.getElementById("services-p-dock");
      if (!originEl || !dockEl) return;

      const originRect = originEl.getBoundingClientRect();
      const dockRect = dockEl.getBoundingClientRect();

      // Trigger ONLY once Services actually begins rising into the viewport -> zero double-P on the hero wall!
      const rawFlight = clamp01(
        (window.innerHeight - dockRect.top) / Math.max(1, window.innerHeight * 0.78)
      );

      if (rawFlight <= 0.005) {
        if (eraserEl) eraserEl.style.opacity = "0";
        body.active = false;
        return;
      }

      // Immediately erase the printed P on the hero wall as our real physics P lifts off
      if (eraserEl) eraserEl.style.opacity = "1";

      const originX = originRect.left + originRect.width / 2;
      const originY = originRect.top + originRect.height / 2;
      const originSize = originRect.width;

      const dockX = dockRect.left + dockRect.width / 2;
      const dockY = dockRect.top + dockRect.height / 2;
      const dockSize = dockRect.width * 0.84;

      const flightT = easeInOutCubic(rawFlight);
      const isSeated = rawFlight > 0.96;

      // Smooth shrinking flight path from Hero center -> Services top-left dock
      const arcLift = Math.sin(flightT * Math.PI) * -36;
      const targetX = originX + (dockX - originX) * flightT;
      const targetY = originY + (dockY - originY) * flightT + arcLift;
      const targetSize = originSize + (dockSize - originSize) * flightT;

      if (!body.active) {
        body.x = originX;
        body.y = originY;
        body.size = originSize;
        body.vx = 0;
        body.vy = 0;
        body.vSize = 0;
        body.rot = 0;
        resetRopeToRest(originX, originY, originSize);
        body.active = true;
      }

      // 1) Spring-damper physics for the shrinking real P
      const stiffness = isSeated ? 440 : 165;
      const damping = isSeated ? 36 : 19;

      body.vx += ((targetX - body.x) * stiffness - body.vx * damping) * dt;
      body.vy += ((targetY - body.y) * stiffness - body.vy * damping) * dt;
      body.vSize += ((targetSize - body.size) * stiffness - body.vSize * damping) * dt;

      body.x += body.vx * dt;
      body.y += body.vy * dt;
      body.size += body.vSize * dt;

      const targetRot = isSeated
        ? 0
        : Math.max(-0.18, Math.min(0.18, body.vx * 0.00018));
      body.rot += (targetRot - body.rot) * 0.14;

      // 2) Verlet physics update for the dangling stethoscope rope
      const cosR = Math.cos(body.rot);
      const sinR = Math.sin(body.rot);
      const localToWorld = (lx, ly) => ({
        x: body.x + (lx * cosR - ly * sinR) * body.size,
        y: body.y + (lx * sinR + ly * cosR) * body.size,
      });

      const speed = Math.hypot(body.vx, body.vy);
      const inFlight = clamp01(Math.sin(rawFlight * Math.PI) + Math.min(0.8, speed / 900));

      const anchor = localToWorld(REST_CURVE[0].x, REST_CURVE[0].y);
      rope[0].x = anchor.x;
      rope[0].y = anchor.y;
      rope[0].oldX = anchor.x;
      rope[0].oldY = anchor.y;

      const drag = isSeated ? 0.84 : 0.94;
      const gravity = (isSeated ? 160 : 920) * (body.size / 180);
      const restPull = isSeated ? 0.26 : 0.03 * (1 - inFlight * 0.85);

      for (let i = 1; i < ROPE_COUNT; i++) {
        const n = rope[i];
        const vx = (n.x - n.oldX) * drag;
        const vy = (n.y - n.oldY) * drag;
        n.oldX = n.x;
        n.oldY = n.y;

        const waveForce =
          Math.sin(now * 0.012 - i * 0.55) * 165 * inFlight * (body.size / 220);

        n.x += vx + waveForce * dt * dt;
        n.y += vy + gravity * dt * dt;

        const restPos = localToWorld(REST_CURVE[i].x, REST_CURVE[i].y);
        n.x += (restPos.x - n.x) * restPull;
        n.y += (restPos.y - n.y) * restPull;
      }

      const segLen = body.size * 0.058;
      for (let iter = 0; iter < 8; iter++) {
        rope[0].x = anchor.x;
        rope[0].y = anchor.y;

        for (let i = 0; i < ROPE_COUNT - 1; i++) {
          const a = rope[i];
          const b = rope[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = (dist - segLen) / dist;

          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }

      // Draw live physics rope + authentic real P head on top
      drawPhysicsRope(body.size);
      drawRealPHead(body.x, body.y, body.size, body.rot);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
}
