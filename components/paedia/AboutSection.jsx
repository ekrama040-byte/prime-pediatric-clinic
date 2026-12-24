import React from "react";

const FEATURES = [
  {
    icon: "/features/feature-icon-01.svg",
    title: "Spotless, calm clinic environment",
  },
  {
    icon: "/features/feature-icon-02.svg",
    title: "Same-day care available",
  },
  {
    icon: "/features/feature-icon-03.svg",
    title: "Unhurried, thorough exams",
  },
  {
    icon: "/features/feature-icon-01.svg",
    title: "Clear and practical parent guidance",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Eyebrow + tall rounded image */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              <img src="/about/icon-07.svg" alt="" className="h-4 w-4" />
              <span>Why choose us</span>
            </div>
            <div className="h-full min-h-[300px] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src="/about/hero-image-04.jpg"
                alt="Pediatric consultation at Prime Pediatric Clinic"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right column: Headline + CTA + 4 borderless icons */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div className="max-w-xl">
                <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
                  Care that puts children first
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  At Prime Pediatric Clinic in Summit, Addis Ababa, we focus on calm,
                  personalized pediatric care that reduces stress for families. Dr. Kale-Ab
                  Tesfaye takes time to understand your child&apos;s needs, explain treatment
                  clearly, and maintain an exceptionally clean environment where every visit
                  feels safe.
                </p>
              </div>

              <a
                href="#team"
                className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#1D63DC]"
              >
                About our clinic
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-slate-100 pt-8 sm:grid-cols-4">
              {FEATURES.map((item) => (
                <div key={item.title} className="flex flex-col items-start gap-3.5">
                  <img src={item.icon} alt="" className="h-9 w-9 object-contain" />
                  <p className="text-sm font-medium leading-snug text-[#0F2942]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
