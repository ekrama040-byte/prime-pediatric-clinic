import LuxuryClinic3DHero from "@/components/LuxuryClinic3DHero";

export default function HomePage() {
  return (
    <main>
      <LuxuryClinic3DHero />
      <section id="services" className="min-h-screen bg-[#F8F5EE] text-[#071C19] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-semibold">
            Pediatric Services
          </h2>
        </div>
      </section>
    </main>
  );
}
