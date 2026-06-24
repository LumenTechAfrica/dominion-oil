import { CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";

const capabilities = [
  "HSE advisory and safety process support",
  "Safety equipment and PPE supply coordination",
  "Incident prevention and reporting readiness",
  "Permit and compliance documentation support",
  "Field safety awareness and operational controls",
  "Environmental responsibility across service delivery"
];

export const metadata = {
  title: "HSE",
  description: "Dominion's HSE services support safer, better documented energy-sector and corporate operations."
};

export default function HsePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Health, Safety & Environment"
        title="HSE-focused support for responsible operations."
        description="Dominion helps clients strengthen safety, compliance, documentation, and risk awareness across field-facing and corporate environments."
        image="/slide0.jpg"
      />
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeader
            eyebrow="Our Commitment"
            title="Safety is treated as a business-critical operating discipline."
            description="Dominion's HSE support helps organizations protect people, assets, the environment, and operational continuity through practical procedures and dependable coordination."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <div key={capability} className="flex gap-4 rounded border border-slate-200 bg-mist p-5">
                <CheckCircle2 aria-hidden="true" className="mt-1 shrink-0 text-ember" size={22} />
                <p className="leading-7 text-slate-700">{capability}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
