import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeader } from "@/components/SectionHeader";
import { contact } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Contact Dominion Oil Field Services Limited for AGO importation, petroleum supply, HSE, ICT, employee management, procurement, and logistics support."
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Speak with Dominion about your next service requirement."
        description="Send an enquiry for petroleum supply, HSE, employee management, ICT, procurement, logistics, and corporate support services."
        image="/slide0.jpg"
      />
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              eyebrow="Enquiries"
              title="Request a consultation or send project details."
              description="Our team can review your needs and respond with the right next steps for your organization."
            />
            <div className="mt-8 grid gap-4">
              <div className="flex gap-4 rounded border border-slate-200 bg-white p-5">
                <MapPin aria-hidden="true" className="mt-1 shrink-0 text-ember" size={23} />
                <div>
                  <h2 className="font-bold text-ink">Office Address</h2>
                  <p className="mt-1 leading-7 text-slate-600">{contact.address}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded border border-slate-200 bg-white p-5">
                <Mail aria-hidden="true" className="mt-1 shrink-0 text-ember" size={23} />
                <div>
                  <h2 className="font-bold text-ink">Email</h2>
                  <a href={`mailto:${contact.email}`} className="mt-1 block text-slate-600 hover:text-ember">
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4 rounded border border-slate-200 bg-white p-5">
                <Phone aria-hidden="true" className="mt-1 shrink-0 text-ember" size={23} />
                <div>
                  <h2 className="font-bold text-ink">Phone</h2>
                  {contact.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s+/g, "")}`} className="mt-1 block text-slate-600 hover:text-ember">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
