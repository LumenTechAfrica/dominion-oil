import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/content";

export const metadata = {
  title: "Products & Services",
  description: "Explore Dominion's AGO importation, petroleum supply, oilfield support, HSE, manpower, ICT, procurement, and logistics services."
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products & Services"
        title="Integrated energy support services for demanding clients."
        description="From AGO importation and petroleum product supply to HSE, workforce administration, ICT, procurement, and logistics support."
        image="/slide0.jpg"
      />
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Service Portfolio"
            title="A broad support platform for energy and corporate operations."
            description="Dominion's services are designed for organizations that need responsive execution, strong documentation, and reliable coordination across technical and business functions."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
