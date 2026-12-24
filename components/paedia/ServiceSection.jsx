"use client";

import React, { useState } from "react";

const SERVICES = [
  {
    title: "Newborn & Well-Child Care",
    description:
      "Keep track of your child's growth and milestones with calm, thorough wellness visits.",
    image: "/service/service-image-01.webp",
    pills: ["Growth tracking", "Feeding guidance", "Physical exam"],
  },
  {
    title: "Immunizations",
    description:
      "Protect your child from preventable diseases with gentle, up-to-date vaccinations.",
    image: "/service/service-image-02.webp",
    pills: ["Vaccine schedule", "Catch-up doses", "Routine shots"],
  },
  {
    title: "Developmental Screenings",
    description:
      "Assess and monitor key developmental milestones to ensure your child thrives.",
    image: "/service/service-image-03.webp",
    pills: ["Cognitive check", "Speech & language", "Motor skills"],
  },
  {
    title: "Sick Visits & Diagnostics",
    description:
      "Unhurried stethoscope and clinical exams when your child has a fever, cough, or sudden discomfort.",
    image: "/service/service-image-01.webp",
    pills: ["Same-day visits", "Thorough diagnosis", "Home-care plan"],
  },
  {
    title: "Growth & Nutrition",
    description:
      "Age-specific nutrition guidance and healthy weight tracking from infancy through adolescence.",
    image: "/service/service-image-03.webp",
    pills: ["Nutrition plans", "Percentile tracking", "Parent Q&A"],
  },
];

export default function ServiceSection() {
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? SERVICES : SERVICES.slice(0, 3);

  return (
    <section id="services" className="overflow-hidden bg-white pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
            Treatment &amp; procedures
          </h2>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="border-b border-dotted border-[#0F2942] pb-0.5 text-sm font-medium text-[#0F2942] transition hover:border-[#1D63DC] hover:text-[#1D63DC]"
          >
            {showAll ? "Show featured services" : "Explore all services"}
          </button>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <a
              key={service.title}
              href="#contact"
              className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-[#F5F7FA] transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <img
                  src="/service/decoration-02.svg"
                  alt=""
                  className="pointer-events-none absolute -top-5 -left-[5%] w-[110%]"
                />
                <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1D63DC] text-white opacity-0 shadow-md transition group-hover:opacity-100">
                  <img src="/service/icon-08.svg" alt="" className="h-3 w-3.5 invert" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F2942]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
