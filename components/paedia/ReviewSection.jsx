"use client";

import React, { useRef, useState } from "react";

export default function ReviewSection() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <section id="reviews" className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading + Avatar Stack + CTA */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
                Comfort and calm while you wait
              </h2>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img
                    src="/hero/avatar-01.webp"
                    alt="Parent"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/hero/avatar-02.webp"
                    alt="Parent"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/hero/avatar-03.webp"
                    alt="Parent"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F2942]">
                    4.8 / 5 from 43 Google reviews
                  </p>
                  <p className="text-xs text-slate-500">
                    Trusted by families in Summit, Addis Ababa
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex w-fit items-center justify-center rounded-full bg-[#0B1F3A] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#1D63DC]"
            >
              Book a visit
            </a>
          </div>

          {/* Right column: Ambient Clinic Video + Featured Review */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.25rem] bg-slate-900">
              <img
                src="/review/decoration-03.svg"
                alt=""
                className="pointer-events-none absolute -top-6 left-0 z-10 w-full"
              />
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                poster="/review/background-video-poster-00001.jpg"
                className="h-64 w-full object-cover sm:h-72"
              >
                <source src="/review/background-video-transcode.mp4" type="video/mp4" />
                <source src="/review/background-video-transcode.webm" type="video/webm" />
              </video>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={paused ? "Play video" : "Pause video"}
                className="absolute right-4 bottom-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#1D63DC] text-white shadow-md transition hover:bg-[#1652BA]"
              >
                <img
                  src={paused ? "/review/icon-10.svg" : "/review/icon-11.svg"}
                  alt=""
                  className="h-4 w-4 invert"
                />
              </button>
            </div>

            <div className="space-y-5">
              <p className="text-lg leading-relaxed text-slate-700">
                &ldquo;Dr. Kale-Ab is polite, patient, kind, and knowledgeable. He did a
                thorough checkup for my son and explained how to care for him at home clearly.
                The practice is also the cleanest I&apos;ve seen in Addis.&rdquo;
              </p>
              <div className="flex items-center gap-3.5">
                <img
                  src="/review/avatar-04.webp"
                  alt="Verified Parent"
                  className="h-13 w-13 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-base font-semibold text-[#0F2942]">
                    Verified Addis Ababa Parent
                  </h3>
                  <p className="text-xs text-slate-500">
                    Google Review · Prime Pediatric Clinic
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
