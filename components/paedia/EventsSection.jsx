import React from "react";

const EVENTS = [
  {
    title: "Newborn Care & Feeding Basics",
    description:
      "Practical guidance for new parents on newborn wellness, feeding routines, and early milestones.",
    image: "/shared/event-01.webp",
    icon: "/shared/eicon-03.svg",
  },
  {
    title: "Nutrition & Healthy Growth",
    description:
      "Evidence-based habits to support balanced childhood nutrition and steady physical development.",
    image: "/shared/event-02.webp",
    icon: "/shared/eicon-02.svg",
  },
  {
    title: "Safe & Happy Kids Guidance",
    description:
      "Essential home-care tips for handling fevers, seasonal coughs, and routine childhood vaccinations.",
    image: "/shared/event-03.webp",
    icon: "/shared/eicon-04.svg",
  },
];

export default function EventsSection() {
  return (
    <section className="bg-white pt-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#0F2942] sm:text-4xl lg:text-5xl">
            Stay active, stay healthy!
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-[1.25rem] border border-slate-200/80 bg-[#F8FAFC] transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
                  <img src={event.icon} alt="" className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-[#0F2942]">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {event.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
