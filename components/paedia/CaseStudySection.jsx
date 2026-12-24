import React from "react";

const STORIES = [
  {
    title: "Careful stethoscope diagnostics that catch what others miss",
    image: "/case-study/case-study-01.webp",
    metric1: "1-on-1",
    label1: "Unhurried physical exam",
    metric2: "100%",
    label2: "Clear follow-up explanation",
  },
  {
    title: "Spotless, calm clinic visits for newborns, toddlers, and siblings",
    image: "/case-study/case-study-02.webp",
    metric1: "4.8/5",
    label1: "Rated by Summit families",
    metric2: "6 Days",
    label2: "Weekly clinic availability",
  },
];

export default function CaseStudySection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              <img src="/about/icon-07.svg" alt="" className="h-4 w-4" />
              <span>Patient care highlights</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
              Real stories, real care
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit items-center justify-center rounded-full bg-[#0B1F3A] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#1D63DC]"
          >
            Schedule a visit
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {STORIES.map((story) => (
            <article
              key={story.title}
              className="group overflow-hidden rounded-[1.25rem] bg-[#F5F7FA] transition hover:shadow-md"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold leading-snug text-[#0F2942]">
                  {story.title}
                </h3>
                <div className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-6">
                  <div>
                    <p className="font-serif text-3xl font-semibold text-[#1D63DC]">
                      {story.metric1}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{story.label1}</p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-semibold text-[#1D63DC]">
                      {story.metric2}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{story.label2}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
