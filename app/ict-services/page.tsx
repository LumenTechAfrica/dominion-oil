import { Network, ShieldCheck, Workflow, BarChart3, Headset, Server } from "lucide-react";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { futureFeatures } from "@/lib/content";

const ictAreas = [
  {
    title: "ICT Infrastructure Support",
    description: "Systems, connectivity, user support, and infrastructure assistance for daily business operations.",
    icon: Server
  },
  {
    title: "Digital Workflow Planning",
    description: "Practical workflow design for approvals, records, requests, reporting, and service coordination.",
    icon: Workflow
  },
  {
    title: "Cyber-Aware Operations",
    description: "Secure-by-design recommendations for better access control, documentation, and operational resilience.",
    icon: ShieldCheck
  },
  {
    title: "Client Support Systems",
    description: "Tools and processes that improve customer communication, service tracking, and response quality.",
    icon: Headset
  },
  {
    title: "Operational Dashboards",
    description: "Reporting concepts that help executives and managers see performance, risks, and pending actions.",
    icon: BarChart3
  },
  {
    title: "Business Systems Advisory",
    description: "Technology guidance for teams modernizing procurement, employee management, and HSE reporting.",
    icon: Network
  }
];

export const metadata = {
  title: "ICT Services",
  description: "ICT services, digital workflow support, business systems advisory, and future-ready operational technology planning."
};

export default function IctServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="ICT Services"
        title="Technology support for secure, efficient corporate operations."
        description="Dominion supports clients with ICT assistance, workflow planning, infrastructure support, digital reporting, and business systems advisory."
        image="/slide0.jpg"
      />
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Digital Capability"
            title="ICT services aligned with operational reliability and service growth."
            description="Dominion's ICT support helps teams organize internal systems, improve response quality, and prepare for future client-facing digital services."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ictAreas.map((area) => (
              <article key={area.title} className="rounded border border-slate-200 bg-mist p-6">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded bg-ink text-gilt">
                  <area.icon aria-hidden="true" size={23} />
                </span>
                <h2 className="text-xl font-bold text-ink">{area.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Business Transformation"
            title="Future-Ready Digital Operations"
            description="Suggested digital products that can expand Dominion's client experience, internal coordination, compliance tracking, and executive visibility."
            light
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {futureFeatures.map((feature) => (
              <div key={feature} className="rounded border border-white/10 bg-white/5 p-5 font-bold text-steel">
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
