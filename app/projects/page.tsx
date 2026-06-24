import { CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { projectHighlights } from "@/lib/content";

const sectors = [
  "Oil and gas companies",
  "Energy operators",
  "Industrial clients",
  "Procurement teams",
  "Government agencies",
  "Corporate organizations",
  "Engineering and project teams"
];

export const metadata = {
  title: "Projects & Experience",
  description: "Dominion's experience highlights across petroleum supply, oilfield support, HSE, manpower, ICT, procurement, and logistics."
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Projects & Experience"
        title="Experience aligned with the realities of Nigeria's energy sector."
        description="Dominion supports organizations with petroleum, HSE, ICT, manpower, procurement, logistics, and corporate service requirements."
        image="/slide0.jpg"
      />
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Experience Profile"
            title="Support coverage for operational, procurement, and corporate teams."
            description="Dominion's portfolio is suited for clients that need broad service capability, professional communication, and accountable support across business-critical operating needs."
          />
          <div className="grid gap-4">
            {projectHighlights.map((highlight) => (
              <div key={highlight} className="flex gap-4 rounded border border-slate-200 bg-mist p-5">
                <CheckCircle2 aria-hidden="true" className="mt-1 shrink-0 text-ember" size={22} />
                <p className="leading-7 text-slate-700">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Who We Serve"
            title="Designed for organizations where reliability, compliance, and speed matter."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <div key={sector} className="rounded border border-slate-200 bg-white p-5 font-bold text-ink shadow-sm">
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
