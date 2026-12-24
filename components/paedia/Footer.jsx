import React from "react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1F3A] pt-24 pb-12 text-white">
      <img
        src="/hero/decoration-01.svg"
        alt=""
        className="pointer-events-none absolute -top-3 left-0 w-full"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand & Hours */}
          <div className="space-y-8 md:col-span-5">
            <div>
              <p className="font-serif text-2xl font-semibold tracking-tight text-white">
                Prime Pediatric Clinic
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Dr. Kale-Ab Tesfaye · Summit, Addis Ababa
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="inline-flex items-center gap-2 font-semibold text-white">
                <img src="/cta/icon-16.png" alt="" className="h-5 w-5" />
                <span>Clinic Hours</span>
              </div>
              <ul className="space-y-1.5 text-slate-300">
                <li>Mon – Sat: 8:00 AM – 6:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                Clinic
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li><a href="#about" className="hover:text-white">Why Prime</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#team" className="hover:text-white">Our Team</a></li>
                <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li><a href="#services" className="hover:text-white">Well-Child Checkups</a></li>
                <li><a href="#services" className="hover:text-white">Immunizations</a></li>
                <li><a href="#services" className="hover:text-white">Newborn Care</a></li>
                <li><a href="#services" className="hover:text-white">Sick Visits</a></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="tel:+251985434397" className="font-medium text-white hover:underline">
                    098 543 4397
                  </a>
                </li>
                <li>Summit, Addis Ababa, Ethiopia</li>
                <li>
                  <a
                    href="https://maps.google.com/?q=9.0059732,38.8486336"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-200 underline hover:text-white"
                  >
                    Open in Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-dashed border-white/25 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
        <p>© 2026 Prime Pediatric Clinic (Dr. Kale-Ab Tesfaye). All rights reserved.</p>

          <p>Summit, Addis Ababa, Ethiopia</p>
        </div>
      </div>
    </footer>
  );
}
