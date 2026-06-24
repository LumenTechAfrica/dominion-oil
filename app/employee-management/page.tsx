import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";

const supportAreas = [
  "Employee documentation and personnel records",
  "Work permit support and compliance coordination",
  "Workforce administration for client operations",
  "Performance and attendance reporting support",
  "Onboarding coordination and field assignment readiness",
  "Client-aligned communication and reporting routines"
];

export const metadata = {
  title: "Employee Management",
  description: "Employee management, workforce documentation, work permit support, and corporate manpower administration services."
};

export default function EmployeeManagementPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Employee Management"
        title="Structured manpower support for corporate and field operations."
        description="Dominion helps organizations coordinate employee administration, documentation, work permit support, and workforce reporting."
        image="/slide0.jpg"
      />
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Manpower Administration"
            title="A more organized way to support people-intensive operations."
            description="Dominion's employee management services are designed for clients that need dependable coordination between HR, operations, project teams, and compliance stakeholders."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {supportAreas.map((area) => (
              <div key={area} className="rounded border border-slate-200 bg-white p-6 font-bold leading-7 text-ink">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
