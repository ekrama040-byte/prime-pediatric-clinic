"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Star, Stethoscope } from "lucide-react";

// Match this to your frame count in /public/frames/
const TOTAL_FRAMES = 120;
const getFrameUrl = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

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

export default function LuxuryClinic3DHero() {
  const runwayRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const imagesRef = useRef([]);

  const [progress, setProgress] = useState(0);
  const [loadedPct, setLoadedPct] = useState(0);
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnIdx = -1;
    let mouseX = 0;
    let mouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let loaded = 0;

    const drawFrame = (idx) => {
      const img = imagesRef.current[idx];
      if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;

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

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - drawW) / 2, (ch - drawH) / 2, drawW, drawH);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(Math.max(0, lastDrawnIdx));
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = () => {
        loaded++;
        setLoadedPct(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (i === 0) {
          lastDrawnIdx = 0;
          drawFrame(0);
        }
      };
      img.src = getFrameUrl(i);
      imagesRef.current[i] = img;
    }

    const onScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      targetProgress = clamp01(-rect.top / scrollable);
    };

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    let rafId;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      currentProgress += (targetProgress - currentProgress) * 0.1;
      curMouseX += (mouseX - curMouseX) * 0.06;
      curMouseY += (mouseY - curMouseY) * 0.06;

      // 0.00 -> 0.80 plays all 120 walkthrough frames
      const videoT = clamp01(currentProgress / 0.8);

      // 0.80 -> 1.00 smoothly zooms straight into the glowing blue P on the wall
      const zoomT = easeInCubic(clamp01((currentProgress - 0.8) / 0.2));
      const tiltStrength = 1 - clamp01((currentProgress - 0.74) / 0.08);
      const scale = 1 + 0.04 * tiltStrength + zoomT * 3.2;

      if (stageRef.current) {
        stageRef.current.style.transformOrigin = "50% 43%";
        stageRef.current.style.transform = `perspective(1200px) rotateX(${(
          -curMouseY *
          1.4 *
          tiltStrength
        ).toFixed(2)}deg) rotateY(${(curMouseX * 1.8 * tiltStrength).toFixed(
          2
        )}deg) scale(${scale.toFixed(3)})`;
      }

      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.round(videoT * (TOTAL_FRAMES - 1))
      );

      if (frameIdx !== lastDrawnIdx) {
        lastDrawnIdx = frameIdx;
        drawFrame(frameIdx);
      }

      setProgress(currentProgress);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const videoT = clamp01(progress / 0.8);
  const phraseIdx = videoT < 0.34 ? 0 : videoT < 0.72 ? 1 : 2;
  const currentPhrase = HERO_PHRASES[phraseIdx];
  const isRightAligned = phraseIdx === 0;

  // Smooth fade-out of hero text + luminous ice-blue wash into lower sections
  const heroUiOpacity = 1 - clamp01((progress - 0.78) / 0.1);
  const washOpacity = easeInCubic(clamp01((progress - 0.84) / 0.16));

  // Adaptive readability gradient:
  // Step 01: protects right-aligned text over twilight sky while leaving left signboard clear
  // Step 02: balanced left readability inside courtyard/reception
  // Step 03: stronger left scrim over bright white reception wall behind the blue P
  const edgeGradientClass =
    phraseIdx === 0
      ? "bg-gradient-to-l from-slate-950/60 via-slate-950/15 to-transparent"
      : phraseIdx === 2
      ? "bg-gradient-to-r from-slate-950/65 via-slate-950/25 to-transparent"
      : "bg-gradient-to-r from-black/45 via-black/10 to-black/15";

  return (
    <section
      id="hero-runway"
      ref={runwayRef}
      className="relative h-[560vh] bg-[#EDF3F8]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* 3D Clinic Walkthrough Canvas (Zooms smoothly into the P at the end) */}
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
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent pointer-events-none"
          style={{ opacity: heroUiOpacity }}
        />

        {/* Floating Transparent Navbar */}
        <header
          className="absolute top-0 left-0 right-0 z-30 px-5 sm:px-8 lg:px-12 py-5 transition-opacity"
          style={{
            opacity: heroUiOpacity,
            pointerEvents: heroUiOpacity > 0.1 ? "auto" : "none",
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <a
              href="#hero-runway"
              className="inline-flex items-center gap-2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            >
              <Stethoscope className="w-5 h-5 text-white" />
              <span className="text-lg font-semibold tracking-tight">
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

            <a
              href="tel:+251985434397"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-white/90 text-slate-900 text-xs font-semibold tracking-tight shadow-md transition"
            >
              Book a Call
            </a>
          </div>
        </header>

        {/* Hero Foreground */}
        <div
          className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-6 flex flex-col justify-between"
          style={{
            opacity: heroUiOpacity,
            pointerEvents: heroUiOpacity > 0.1 ? "auto" : "none",
          }}
        >
          <div className="flex justify-end min-h-[24px]">
            {loadedPct < 100 && (
              <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[11px] text-white/90">
                Loading {loadedPct}%
              </span>
            )}
          </div>

          <div
            key={phraseIdx}
            className={`max-w-xl space-y-5 my-auto flex flex-col transition-all duration-300 ${
              isRightAligned
                ? "ml-auto items-end text-right"
                : "items-start text-left"
            }`}
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-medium text-white leading-[1.06] tracking-[-0.03em] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
              <span className="block">{currentPhrase.line1}</span>
              <span
                className={`block ${isRightAligned ? "" : "pl-8 sm:pl-14"}`}
              >
                {currentPhrase.line2}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-white/95 max-w-sm leading-relaxed font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {currentPhrase.subtext}
            </p>

            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-3.5 pl-5 pr-1.5 py-1.5 rounded-full bg-white hover:bg-white/95 text-slate-900 text-xs sm:text-sm font-medium shadow-lg transition group"
              >
                <span>Book an Appointment</span>
                <span className="w-8 h-8 rounded-full bg-[#1CA3D8] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
            <a
              href="#reviews"
              className="w-56 rounded-2xl bg-black/30 hover:bg-black/40 backdrop-blur-xl border border-white/20 p-2.5 text-white transition group"
            >
              <div className="relative h-20 w-full rounded-xl overflow-hidden mb-2.5 bg-white/10">
                <img
                  src="/frames/ezgif-frame-001.jpg"
                  alt="Prime Pediatric Clinic entrance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-[11px] leading-snug text-white/90 mb-2">
                Summit, Addis Ababa • Mon–Sat 8AM–6PM
              </p>
              <div className="flex items-center justify-between text-[11px] text-white/85">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  4.8 <span className="text-white/60">(43 Reviews)</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>

            <div className="flex flex-wrap sm:justify-end gap-2 max-w-md">
              {SERVICE_PILLS.map((service, idx) => (
                <a
                  key={service}
                  href="#services"
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    idx === 0
                      ? "bg-white text-slate-900 shadow-md"
                      : "bg-black/30 hover:bg-black/45 text-white backdrop-blur-md border border-white/20"
                  }`}
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="w-full h-[1.5px] bg-white/25 overflow-hidden rounded-full">
              <div
                className="h-full bg-white transition-[width] duration-75"
                style={{ width: `${Math.max(8, Math.round(videoT * 100))}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/85">
              <span>Your Child, Reliable Hands</span>
              <div className="hidden sm:flex items-center gap-3 text-white/75">
                <span>Step</span>
                <span className="font-semibold text-white">
                  0{phraseIdx + 1} / 0{HERO_PHRASES.length}
                </span>
              </div>
              <span>Scroll for More</span>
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