"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarPlus, Phone, Star } from "lucide-react";

// Set this to the exact number of frames you exported into /public/frames/
const TOTAL_FRAMES = 120;
const getFrameUrl = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

const HERO_PHRASES = [
  {
    eyebrow: "Summit Area • Near One Planet School",
    headline: "Private, Unhurried Pediatric Excellence",
    subtext:
      "Welcome to Prime Pediatric Clinic—led by Dr. Kale-Ab Tesfaye, offering calm, thorough care for newborns, toddlers, and growing children.",
  },
  {
    eyebrow: "Spotless, Hygiene-First Sanctuary",
    headline: "A Calm Welcome From the Very First Step",
    subtext:
      "Walk across our quiet sunlit courtyard into one of Addis Ababa’s cleanest, most reassuring pediatric environments.",
  },
  {
    eyebrow: "Dr. Kale-Ab Tesfaye • Mon–Sat 8AM–6PM",
    headline: "Step Inside Reliable Hands",
    subtext:
      "Thoughtful consultations, careful clinical exams, and clear home-care plans trusted by Addis Ababa families.",
  },
];

export default function LuxuryClinic3DHero() {
  const runwayRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const imagesRef = useRef([]);

  const [scrollPct, setScrollPct] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [loadedPct, setLoadedPct] = useState(0);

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

    // Preload all frames cleanly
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
      targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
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

      // Smooth damped camera momentum
      currentProgress += (targetProgress - currentProgress) * 0.1;
      curMouseX += (mouseX - curMouseX) * 0.06;
      curMouseY += (mouseY - curMouseY) * 0.06;

      // Subtle 3D perspective tilt on the viewport as you move the mouse
      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1200px) rotateX(${(-curMouseY * 1.4).toFixed(
          2
        )}deg) rotateY(${(curMouseX * 1.8).toFixed(2)}deg) scale(1.04)`;
      }

      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.round(currentProgress * (TOTAL_FRAMES - 1))
      );

      if (frameIdx !== lastDrawnIdx) {
        lastDrawnIdx = frameIdx;
        drawFrame(frameIdx);
      }

      setScrollPct(Math.round(currentProgress * 100));
      setPhraseIdx(currentProgress < 0.34 ? 0 : currentProgress < 0.72 ? 1 : 2);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const currentPhrase = HERO_PHRASES[phraseIdx];

  return (
    <>
      {/* Ultra-thin scroll progress bar pinned to the very top edge */}
<div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-black/10">
  <div
    className="h-full bg-gradient-to-r from-[#1A73B8] to-[#C8A45D] transition-[width] duration-75"
    style={{ width: `${Math.round(progress * 100)}%` }}
  />
</div>

{/* Slim Floating Frosted-Glass Navbar */}
<header className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-5xl">
  <div className="flex items-center justify-between px-4 sm:px-5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/70 shadow-[0_8px_30px_rgba(14,42,71,0.12)]">
    {/* Brand */}
    <a href="#" className="flex items-center gap-2.5 group">
      <div className="w-8 h-8 rounded-full bg-[#0E2A47] text-white flex items-center justify-center text-xs font-semibold tracking-wider ring-2 ring-[#1A73B8]/30">
        PP
      </div>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-[#0E2A47] tracking-tight">
          Prime Pediatric Clinic
        </p>
        <p className="text-[10px] font-medium tracking-[0.14em] text-[#1A73B8] uppercase">
          Dr. Kale-Ab Tesfaye
        </p>
      </div>
    </a>

    {/* Links */}
    <nav className="hidden md:flex items-center gap-6 text-[11px] font-semibold tracking-[0.14em] text-[#0E2A47]/80 uppercase">
      <a href="#entrance" className="hover:text-[#1A73B8] transition-colors">
        Entrance
      </a>
      <a href="#services" className="hover:text-[#1A73B8] transition-colors">
        Services
      </a>
      <a
        href="tel:+251985434397"
        className="text-[#0E2A47] hover:text-[#1A73B8] transition-colors"
      >
        +251 98 543 4397
      </a>
    </nav>

    {/* CTA */}
    <a
      href="#appointment"
      className="px-4 py-1.5 rounded-full bg-[#0E2A47] hover:bg-[#1A73B8] text-white text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors shadow-sm"
    >
      Book Visit ↗
    </a>
  </div>
</header>


      {/* Tall Scroll Runway: 500vh gives plenty of smooth travel for 120+ frames */}
      <section id="hero-runway" ref={runwayRef} className="relative h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <div ref={stageRef} className="absolute inset-0 w-full h-full will-change-transform">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          <div className="relative z-10 h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 pointer-events-none">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-xs text-white">
                <Star className="w-3.5 h-3.5 fill-[#E5CA92] text-[#E5CA92]" />
                <span className="font-semibold">4.8 / 5</span>
                <span className="text-white/50">•</span>
                <span>Summit, Addis Ababa</span>
              </div>
              {loadedPct < 100 && (
                <div className="px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-[11px] text-[#E5CA92] font-mono">
                  Loading walkthrough {loadedPct}%
                </div>
              )}
            </div>

            <div key={phraseIdx} className="max-w-2xl space-y-5 my-auto pointer-events-auto">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/15">
                <span className="inline-block w-5 h-px bg-[#E5CA92]" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E5CA92] font-semibold">
                  {currentPhrase.eyebrow}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.04] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                {currentPhrase.headline}
              </h1>
              <p className="text-sm sm:text-lg text-white max-w-xl leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
                {currentPhrase.subtext}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C8A45D] hover:bg-[#E5CA92] text-[#071C19] text-xs uppercase tracking-[0.16em] font-bold shadow-xl transition"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>Request Appointment</span>
                </a>
                <a
                  href="tel:+251985434397"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/25 text-white text-xs sm:text-sm font-medium backdrop-blur-md transition"
                >
                  <Phone className="w-4 h-4 text-[#E5CA92]" />
                  <span>+251 98 543 4397</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-end pt-4 border-t border-white/20">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-sm text-xs text-[#E5CA92]">
                <span className="text-[11px] uppercase tracking-[0.18em]">Scroll to walk inside</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
