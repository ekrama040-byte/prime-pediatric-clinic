"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Star,
  Stethoscope,
  X,
} from "lucide-react";

// Match this to your WebP frame count in /public/frames/
const TOTAL_FRAMES = 120;
const getFrameUrl = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.webp`;

const HERO_PHRASES = [
  {
    line1: "Family-Friendly",
    line2: "Pediatric Care",
    subtext:
      "Calm, thorough care for newborns, toddlers, and growing children—led by Dr. Kale-Ab Tesfaye in Summit, Addis Ababa.",
  },
  {
    line1: "A Calm Welcome",
    line2: "From Step One",
    subtext:
      "Walk across our quiet sunlit courtyard into one of Addis Ababa’s cleanest, most reassuring pediatric environments.",
  },
  {
    line1: "Trusted Care In",
    line2: "Reliable Hands",
    subtext:
      "Unhurried consultations, careful clinical exams, and clear home-care guidance trusted by families across Addis Ababa.",
  },
];

// 3 steps × 4 sub-segments = 12 total chapter breaks
const CHAPTER_SEGMENTS = [
  { start: 0, end: 0.34 },
  { start: 0.34, end: 0.72 },
  { start: 0.72, end: 1 },
].map(({ start, end }) => {
  const step = (end - start) / 4;
  return Array.from({ length: 4 }, (_, i) => ({
    start: start + i * step,
    end: start + (i + 1) * step,
  }));
});

const SERVICE_PILLS = [
  "Well-Child Checkup",
  "Immunizations",
  "Newborn Care",
  "Sick Visits",
  "Growth & Nutrition",
];

const NAV_LINKS = [
  { label: "Home", href: "#hero-runway" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInCubic = (t) => t * t * t;

// Load frame 0 first, then sparse keyframes (every 6th), then remaining frames
const buildLoadOrder = (total) => {
  const order = [];
  const seen = new Set();
  for (let i = 0; i < total; i += 6) {
    order.push(i);
    seen.add(i);
  }
  for (let i = 0; i < total; i++) {
    if (!seen.has(i)) order.push(i);
  }
  return order;
};

export default function LuxuryClinic3DHero() {
  const runwayRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES));

  const [progress, setProgress] = useState(0);
  const [loadedPct, setLoadedPct] = useState(0);
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    let cancelled = false;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastReportedProgress = -1;
    let desiredFrameIdx = 0;
    let lastDrawnIdx = -1;
    let mouseX = 0;
    let mouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let lastTransform = "";
    let loaded = 0;
    let lastReportedPct = 0;

    const isReady = (img) => img && img.complete && img.naturalWidth > 0;

    // Pick exact frame if loaded, otherwise nearest loaded frame so scroll never stalls
    const findBestLoadedIdx = (targetIdx) => {
      if (isReady(imagesRef.current[targetIdx])) return targetIdx;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const back = targetIdx - offset;
        if (back >= 0 && isReady(imagesRef.current[back])) return back;
        const fwd = targetIdx + offset;
        if (fwd < TOTAL_FRAMES && isReady(imagesRef.current[fwd])) return fwd;
      }
      return -1;
    };

    const drawFrame = (targetIdx, force = false) => {
      const idx = findBestLoadedIdx(targetIdx);
      if (idx === -1 || (!force && idx === lastDrawnIdx)) return;

      const img = imagesRef.current[idx];
      const cw = canvas.width;
      const ch = canvas.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;

      let drawW, drawH;
      if (canvasRatio > imgRatio) {
        drawW = cw;
        drawH = cw / imgRatio;
      } else {
        drawH = ch;
        drawW = ch * imgRatio;
      }

      ctx.drawImage(img, (cw - drawW) / 2, (ch - drawH) / 2, drawW, drawH);
      lastDrawnIdx = idx;
    };

    const resize = () => {
      const maxDpr = window.innerWidth < 768 ? 1 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const vh = window.visualViewport?.height || window.innerHeight;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(vh * dpr);
      drawFrame(desiredFrameIdx, true);
    };

    // Progressive batched loader (max 6 concurrent requests after frame 0)
    const queue = buildLoadOrder(TOTAL_FRAMES);
    let queuePos = 0;

    const loadSingleFrame = (idx, priority = "auto") =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.decoding = "async";
        if ("fetchPriority" in img) img.fetchPriority = priority;

        const finish = (ok) => {
          if (cancelled) return resolve();
          loaded++;
          const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
          if (pct === 100 || pct - lastReportedPct >= 5) {
            lastReportedPct = pct;
            setLoadedPct(pct);
          }
          if (ok && (idx === 0 || idx === desiredFrameIdx)) {
            drawFrame(desiredFrameIdx, true);
          }
          resolve();
        };

        img.onload = () => finish(true);
        img.onerror = () => finish(false);
        img.src = getFrameUrl(idx);
        imagesRef.current[idx] = img;
      });

    const startBatchedLoad = async () => {
      // Paint frame 0 immediately before starting background batches
      const firstIdx = queue[queuePos++];
      await loadSingleFrame(firstIdx, "high");
      if (cancelled) return;

      const CONCURRENCY = 6;
      const worker = async () => {
        while (!cancelled && queuePos < queue.length) {
          const nextIdx = queue[queuePos++];
          await loadSingleFrame(nextIdx, "low");
        }
      };
      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    };

    const onScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const vh = window.visualViewport?.height || window.innerHeight;
      const scrollable = Math.max(1, runway.offsetHeight - vh);
      targetProgress = clamp01(-rect.top / scrollable);
    };

    const onMouseMove = (e) => {
      if (!hasFinePointer) return;
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    onScroll();
    startBatchedLoad();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let rafId;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      const dProgress = targetProgress - currentProgress;
      currentProgress =
        Math.abs(dProgress) < 0.0004
          ? targetProgress
          : currentProgress + dProgress * 0.12;

      const dMouseX = mouseX - curMouseX;
      const dMouseY = mouseY - curMouseY;
      curMouseX =
        Math.abs(dMouseX) < 0.001 ? mouseX : curMouseX + dMouseX * 0.06;
      curMouseY =
        Math.abs(dMouseY) < 0.001 ? mouseY : curMouseY + dMouseY * 0.06;

      // 0.00 -> 0.80 plays all walkthrough frames
      const videoT = clamp01(currentProgress / 0.8);

      // 0.80 -> 1.00 smoothly zooms into the glowing blue P on the wall
      const zoomT = easeInCubic(clamp01((currentProgress - 0.8) / 0.2));
      const tiltStrength = hasFinePointer
        ? 1 - clamp01((currentProgress - 0.74) / 0.08)
        : 0;
      const scale = 1 + 0.04 * tiltStrength + zoomT * 3.2;

      if (stageRef.current) {
        const nextTransform = hasFinePointer
          ? `perspective(1200px) rotateX(${(
              -curMouseY *
              1.4 *
              tiltStrength
            ).toFixed(2)}deg) rotateY(${(
              curMouseX *
              1.8 *
              tiltStrength
            ).toFixed(2)}deg) scale(${scale.toFixed(3)})`
          : `scale(${scale.toFixed(3)})`;

        if (nextTransform !== lastTransform) {
          stageRef.current.style.transformOrigin = "50% 43%";
          stageRef.current.style.transform = nextTransform;
          lastTransform = nextTransform;
        }
      }

      desiredFrameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.round(videoT * (TOTAL_FRAMES - 1))
      );

      if (desiredFrameIdx !== lastDrawnIdx) {
        drawFrame(desiredFrameIdx);
      }

      // Only trigger React re-render when progress visibly changes
      if (
        Math.abs(currentProgress - lastReportedProgress) > 0.002 ||
        (currentProgress === targetProgress &&
          lastReportedProgress !== currentProgress)
      ) {
        lastReportedProgress = currentProgress;
        setProgress(currentProgress);
      }
    };

    animate();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const videoT = clamp01(progress / 0.8);
  const phraseIdx = videoT < 0.34 ? 0 : videoT < 0.72 ? 1 : 2;
  const currentPhrase = HERO_PHRASES[phraseIdx];
  const isRightAlignedDesktop = phraseIdx === 0;

  // Smooth fade-out of hero text + luminous ice-blue wash into lower sections
  const heroUiOpacity = 1 - clamp01((progress - 0.78) / 0.1);
  const washOpacity = easeInCubic(clamp01((progress - 0.84) / 0.16));

  // Adaptive readability gradient (vertical scrim on mobile, directional scrim on md+ desktop)
  const edgeGradientClass =
    phraseIdx === 0
      ? "bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-slate-950/75 md:bg-gradient-to-l md:from-slate-950/60 md:via-slate-950/15 md:to-transparent"
      : phraseIdx === 2
      ? "bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-slate-950/75 md:bg-gradient-to-r md:from-slate-950/65 md:via-slate-950/25 md:to-transparent"
      : "bg-gradient-to-b from-slate-950/50 via-black/15 to-slate-950/70 md:bg-gradient-to-r md:from-black/45 md:via-black/10 md:to-black/15";

  return (
    <section
      id="hero-runway"
      ref={runwayRef}
      className="relative h-[380vh] md:h-[560vh] bg-[#EDF3F8]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-black">
        {/* 3D Clinic Walkthrough Canvas */}
        <div
          ref={stageRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Adaptive Edge Readability Gradients */}
        <div
          className={`absolute inset-0 pointer-events-none transition-all duration-500 ${edgeGradientClass}`}
          style={{ opacity: heroUiOpacity }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/55 to-transparent pointer-events-none"
          style={{ opacity: heroUiOpacity }}
        />

        {/* Floating Transparent Navbar */}
        <header
          className="absolute top-0 left-0 right-0 z-30 px-4 sm:px-8 lg:px-12 py-4 sm:py-5 transition-opacity"
          style={{
            opacity: heroUiOpacity,
            pointerEvents: heroUiOpacity > 0.1 ? "auto" : "none",
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <a
              href="#hero-runway"
              className="inline-flex items-center gap-2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            >
              <Stethoscope className="w-5 h-5 text-white shrink-0" />
              <span className="text-base sm:text-lg font-semibold tracking-tight">
                Prime Pediatric
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-2">
              {NAV_LINKS.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveNav(item.label)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? "bg-white text-slate-900 shadow-sm"
                        : "bg-black/25 hover:bg-black/40 text-white backdrop-blur-md border border-white/20"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="tel:+251985434397"
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-white/90 text-slate-900 text-xs font-semibold tracking-tight shadow-md transition"
              >
                Book a Call
              </a>

              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Glass Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-3 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/15 p-3 shadow-xl">
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.label);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                      activeNav === item.label
                        ? "bg-white text-slate-900"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </header>

        {/* Hero Foreground */}
        <div
          className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-4 sm:pb-6 flex flex-col justify-between"
          style={{
            opacity: heroUiOpacity,
            pointerEvents: heroUiOpacity > 0.1 ? "auto" : "none",
          }}
        >
          <div className="flex justify-end min-h-[20px]">
            {loadedPct < 100 && (
              <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[11px] text-white/90">
                Loading {loadedPct}%
              </span>
            )}
          </div>

          {/* Left-aligned on mobile; right-aligned on md+ Step 01 to avoid clinic signboard */}
          <div
            key={phraseIdx}
            className={`max-w-xl space-y-3.5 sm:space-y-5 my-auto flex flex-col transition-all duration-300 items-start text-left ${
              isRightAlignedDesktop
                ? "md:ml-auto md:items-end md:text-right"
                : "md:items-start md:text-left"
            }`}
          >
            <h1 className="text-3xl sm:text-5xl lg:text-[64px] font-medium text-white leading-[1.08] tracking-[-0.03em] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
              <span className="block">{currentPhrase.line1}</span>
              <span
                className={`block ${
                  isRightAlignedDesktop ? "" : "md:pl-10 lg:pl-14"
                }`}
              >
                {currentPhrase.line2}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-white/95 max-w-xs sm:max-w-sm leading-relaxed font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {currentPhrase.subtext}
            </p>

            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 pl-4 sm:pl-5 pr-1.5 py-1.5 rounded-full bg-white hover:bg-white/95 text-slate-900 text-xs sm:text-sm font-medium shadow-lg transition group"
              >
                <span>Book an Appointment</span>
                <span className="w-8 h-8 rounded-full bg-[#1CA3D8] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Cards & Pills */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-3 sm:pb-4">
            <a
              href="#reviews"
              className="w-full sm:w-56 rounded-2xl bg-black/35 hover:bg-black/45 backdrop-blur-xl border border-white/20 px-3.5 py-2.5 sm:p-2.5 text-white transition group"
            >
              <div className="hidden sm:block relative h-20 w-full rounded-xl overflow-hidden mb-2.5 bg-white/10">
                <img
                  src={getFrameUrl(0)}
                  alt="Prime Pediatric Clinic entrance"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between gap-2 sm:block">
                <p className="text-[11px] leading-snug text-white/90 sm:mb-2 truncate">
                  Summit, Addis Ababa • Mon–Sat 8AM–6PM
                </p>
                <div className="flex items-center justify-between gap-2 text-[11px] text-white/85 shrink-0">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    4.8{" "}
                    <span className="hidden sm:inline text-white/60">
                      (43 Reviews)
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </a>

            <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible sm:justify-end gap-2 max-w-full sm:max-w-md pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SERVICE_PILLS.map((service, idx) => (
                <a
                  key={service}
                  href="#services"
                  className={`shrink-0 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium transition-all ${
                    idx === 0
                      ? "bg-white text-slate-900 shadow-md"
                      : "bg-black/35 hover:bg-black/50 text-white backdrop-blur-md border border-white/20"
                  }`}
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* 12-segment progress bar (4 breaks per step) */}
          <div className="space-y-2">
            <div className="flex w-full items-center gap-2.5">
              {CHAPTER_SEGMENTS.map((group, groupIdx) => (
                <div key={groupIdx} className="flex flex-1 items-center gap-1">
                  {group.map((seg, segIdx) => {
                    const segFill =
                      clamp01((videoT - seg.start) / (seg.end - seg.start)) *
                      100;
                    const widthPct =
                      groupIdx === 0 && segIdx === 0
                        ? Math.max(20, segFill)
                        : segFill;

                    return (
                      <div
                        key={segIdx}
                        className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25 transition-[height] duration-150 hover:h-[3.5px]"
                      >
                        <div
                          className="h-full bg-white transition-[width] duration-75"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/85">
              <span className="truncate">Your Child, Reliable Hands</span>
              <div className="flex items-center gap-1.5 sm:gap-3 text-white/75 shrink-0">
                <span className="hidden sm:inline">Step</span>
                <span className="font-semibold text-white">
                  0{phraseIdx + 1} / 0{HERO_PHRASES.length}
                </span>
              </div>
              <span className="shrink-0">Scroll</span>
            </div>
          </div>
        </div>

        {/* Seamless Luminous Wash matching lower sections */}
        <div
          className="absolute inset-0 z-40 pointer-events-none"
          style={{
            opacity: washOpacity,
            background:
              "radial-gradient(circle at 50% 43%, #F7FAFD 0%, #EDF3F8 65%, #E3EEF7 100%)",
          }}
        />
      </div>
    </section>
  );
}
