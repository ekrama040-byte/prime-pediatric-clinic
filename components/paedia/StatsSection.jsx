import React from "react";

const STATS = [
  { value: "4.8/5", label: "Google patient rating" },
  { value: "43+", label: "Verified parent reviews" },
  { value: "Mon–Sat", label: "8:00 AM – 6:00 PM hours" },
  { value: "0–18", label: "Newborn to teen care" },
];

export default function StatsSection() {
  return (
    <section className="bg-white py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-8 border-y border-dotted border-slate-300 py-10 md:grid-cols-4 md:gap-0 md:divide-x md:divide-dotted md:divide-slate-300">
          {STATS.map((stat) => (
            <div key={stat.label} className="md:px-8 first:md:pl-0 last:md:pr-0">
              <p className="font-serif text-4xl font-semibold text-[#0F2942] lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
