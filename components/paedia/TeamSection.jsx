import React from "react";

const TEAM = [
  {
    name: "Dr. Kale-Ab Tesfaye",
    role: "Lead Pediatrician — Newborn care, thorough clinical diagnosis & developmental milestones.",
    image: "/meet-the-caring/team-image-03.webp",
    // Stock photo without a face: replace with a real photo of the doctor, then remove `alt`.
    alt: "Doctor in a white coat with a stethoscope",
  },
  {
    name: "Pediatric Nursing Care",
    role: "Compassionate, gentle nursing support for infants, toddlers, and growing children.",
    image: "/meet-the-caring/team-image-01.webp",
  },
  {
    name: "Immunization & Growth",
    role: "Dedicated vaccination schedules, growth tracking, and clear parent aftercare.",
    image: "/meet-the-caring/team-image-02.webp",
  },
  {
    name: "Patient Care & Reception",
    role: "Warm, disciplined clinic staff in Summit helping families book routine and same-day visits.",
    image: "/meet-the-caring/team-image-04.webp",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-[#0B1F3A] py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center gap-3 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            <img src="/about/icon-07.svg" alt="" className="h-4 w-4 brightness-200" />
            <span>Dedicated experts, compassionate care</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Meet the caring team behind Prime Pediatric
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <div key={member.name} className="group flex flex-col">
              <div className="relative mb-4 h-72 overflow-hidden rounded-[1.25rem] bg-slate-100">
                <img
                  src={member.image}
                  alt={member.alt ?? member.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-xl font-medium text-white">
                {member.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {member.role}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#1D63DC] px-8 py-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#2B73EE]"
          >
            Book a visit with our team
          </a>
        </div>
      </div>
    </section>
  );
}
