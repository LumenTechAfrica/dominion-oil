import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/CTA";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import {
  futureFeatures,
  projectHighlights,
  services,
  trustMetrics,
  values,
  whyChoose
} from "@/lib/content";

const heroImage = "/hero-dominion.png";
const refineryImage =
  "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1800&q=80";
const operationsImage = "/hse-commitment.png";

export default function Home() {
  return (
    <PageShell>
      <section className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-ink text-white">
        <Image
          src={heroImage}
          alt="Dominion oilfield services team and petroleum support equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.68]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ember/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
        <div className="premium-grid absolute inset-0" />
        <div className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-4xl section-reveal">
            <div className="mb-6 inline-flex items-center gap-3 rounded border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-gilt backdrop-blur">
              Dominion Oil Field Services Limited
            </div>
            <h1 className="text-4xl font-black leading-tight md:text-7xl">
              Integrated Oilfield & Energy Support Services
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-steel md:text-xl">
              Supporting Nigeria&apos;s energy sector with AGO importation, HSE solutions, employee management,
              ICT services, and petroleum support operations.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded bg-ember px-6 py-4 font-bold text-white shadow-xl shadow-ember/25 transition hover:bg-red-700"
              >
                Request a Consultation
                <ArrowRight aria-hidden="true" size={19} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded border border-white/25 px-6 py-4 font-bold text-white transition hover:border-gilt hover:text-gilt"
              >
                Contact Our Team
              </Link>
            </div>
            <div className="mt-10 grid max-w-3xl gap-3 text-sm font-bold text-white/90 sm:grid-cols-3">
              <div className="rounded border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">Petroleum Support</div>
              <div className="rounded border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">HSE & Workforce</div>
              <div className="rounded border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">ICT & Logistics</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {trustMetrics.map((metric) => (
            <div key={metric.label} className="flex items-center gap-4 rounded border border-slate-200 bg-mist p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded bg-ink text-gilt">
                <metric.icon aria-hidden="true" size={22} />
              </span>
              <p className="font-bold text-ink">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative min-h-[430px] overflow-hidden rounded bg-ink shadow-corporate">
            <Image src={refineryImage} alt="Energy processing facility" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-80" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-7">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gilt">Nigeria-Based Operations</p>
              <p className="mt-2 text-2xl font-bold text-white">Built for field, corporate, and procurement teams.</p>
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="About Dominion"
              title="A modern service partner for energy-sector operations."
              description="Dominion Oil Field Services Limited supports companies that need disciplined petroleum supply, HSE, manpower, ICT, procurement, logistics, and corporate services from a responsive Nigeria-based partner."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="rounded border border-slate-200 bg-white p-5">
                  <value.icon aria-hidden="true" className="mb-4 text-ember" size={26} />
                  <h3 className="font-bold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Products & Services"
            title="Integrated support across petroleum, operations, safety, manpower, ICT, and logistics."
            description="Dominion helps clients reduce operational friction by coordinating critical support services through a professional, accountable service model."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 9).map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="HSE Commitment"
              title="Safety, compliance, and environmental responsibility remain central to delivery."
              description="Dominion supports safer operations through HSE advisory, safety equipment supply, permit support, reporting discipline, and practical risk awareness for field and corporate environments."
              light
            />
            <div className="mt-8 grid gap-4">
              {["Risk-conscious service planning", "Safety equipment procurement support", "Permit and documentation coordination"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-steel">
                  <CheckCircle2 aria-hidden="true" className="text-gilt" size={21} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded bg-midnight">
            <Image src={operationsImage} alt="HSE team conducting a safety inspection at an energy support site" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-80" />
          </div>
        </div>
      </section>

      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article className="rounded border border-slate-200 bg-white p-8 shadow-sm">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-ember">Employee Management</p>
            <h2 className="text-3xl font-bold text-ink">Workforce administration that supports operational continuity.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Dominion assists organizations with employee coordination, work permit support, documentation,
              administration, and structured reporting for teams working across corporate and energy-sector environments.
            </p>
          </article>
          <article className="rounded border border-slate-200 bg-white p-8 shadow-sm">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-ember">ICT Services</p>
            <h2 className="text-3xl font-bold text-ink">Digital support for stronger corporate operations.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              The company supports ICT infrastructure, digital workflow planning, operational systems assistance,
              and technology advisory for clients modernizing internal and client-facing service delivery.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Why Choose Dominion"
            title="A credible operating partner for serious procurement and project teams."
            description="Dominion brings together practical field awareness, corporate support discipline, and a broad service scope for energy-sector clients."
          />
          <div className="grid gap-4">
            {whyChoose.map((item) => (
              <div key={item} className="flex gap-4 rounded border border-slate-200 bg-mist p-5">
                <CheckCircle2 aria-hidden="true" className="mt-1 shrink-0 text-ember" size={22} />
                <p className="leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-midnight px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Projects & Experience"
            title="Support experience across petroleum, HSE, manpower, ICT, procurement, and logistics."
            description="Dominion's experience profile reflects the mix of services modern energy-sector clients need to keep operations coordinated and accountable."
            light
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projectHighlights.map((highlight) => (
              <div key={highlight} className="rounded border border-white/10 bg-white/5 p-6">
                <CheckCircle2 aria-hidden="true" className="mb-4 text-gilt" size={24} />
                <p className="leading-7 text-steel">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Business Transformation"
            title="Future-Ready Digital Operations"
            description="Dominion can evolve its service model through digital portals, approval workflows, dashboards, and AI-assisted support designed for energy-sector stakeholders."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {futureFeatures.map((feature) => (
              <div key={feature} className="rounded border border-slate-200 bg-white p-5 font-bold text-ink shadow-sm">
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
