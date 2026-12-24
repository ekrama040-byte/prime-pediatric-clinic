import React from "react";

export default function CtaSection() {
  return (
    <section id="contact" className="bg-white pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 rounded-[1.75rem] bg-[#F5F7FA] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="space-y-6 lg:col-span-8">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
              Schedule a visit with Dr. Kale-Ab Tesfaye
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:+251985434397"
                className="inline-flex items-center justify-center rounded-full bg-[#1D63DC] px-8 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1652BA]"
              >
                Call 098 543 4397
              </a>
              <a
                href="https://maps.google.com/?q=9.0059732,38.8486336"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-[#0F2942] transition hover:border-[#1D63DC] hover:text-[#1D63DC]"
              >
                Get Directions (Summit)
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-slate-700">
              <div className="inline-flex items-center gap-2">
                <img src="/hero/icon-06.svg" alt="" className="h-5 w-5" />
                <span>Rated 4.8/5 (43 Reviews)</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <img src="/cta/icon-16.png" alt="" className="h-5 w-5" />
                <span>Mon–Sat · 8:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <img
              src="/features/icon-14.svg"
              alt="Prime Pediatric Clinic care illustration"
              className="h-44 w-auto sm:h-56"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
