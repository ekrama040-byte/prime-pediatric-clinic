import React from "react";
import AboutSection from "./AboutSection";
import ServiceSection from "./ServiceSection";
import TeamSection from "./TeamSection";
import EventsSection from "./EventsSection";
import ReviewSection from "./ReviewSection";
import StatsSection from "./StatsSection";
import CaseStudySection from "./CaseStudySection";
import CtaSection from "./CtaSection";
import Footer from "./Footer";

export default function PaediaLowerSections() {
  return (
    <main className="bg-white">
      <AboutSection />
      <ServiceSection />
      <TeamSection />
      <EventsSection />
      <ReviewSection />
      <StatsSection />
      <CaseStudySection />
      <CtaSection />
      <Footer />
    </main>
  );
}
