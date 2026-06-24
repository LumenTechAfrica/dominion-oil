import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { values } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description: "Learn about Dominion Oil Field Services Limited and its integrated support model for Nigeria's energy sector."
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Us"
        title="Built to support Nigeria's energy, industrial, and corporate operations."
        description="Dominion Oil Field Services Limited provides integrated oilfield, petroleum, HSE, manpower, ICT, procurement, logistics, and corporate support services."
        image="/slide0.jpg"
      />
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Corporate Profile"
            title="A dependable service company for complex operating environments."
            description="Dominion works with oil and gas companies, energy operators, procurement teams, government agencies, engineering teams, and corporate organizations that require reliable support across petroleum products, field services, workforce administration, ICT, HSE, and logistics."
          />
          <div className="grid gap-6 text-lg leading-9 text-slate-600">
            <p>
              The company is positioned to help clients coordinate critical service requirements with professionalism,
              practical operating knowledge, and strong attention to documentation and communication.
            </p>
            <p>
              Its integrated model allows clients to engage one partner across multiple support needs, reducing friction
              between procurement, operations, administration, technology, and compliance functions.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="What Defines Us"
            title="Professional standards for safety-led, service-driven delivery."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded border border-slate-200 bg-white p-6">
                <value.icon aria-hidden="true" className="mb-5 text-ember" size={30} />
                <h2 className="text-xl font-bold text-ink">{value.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
