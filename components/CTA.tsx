import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded bg-ink p-8 text-white shadow-corporate md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-gilt">Engage Dominion</p>
          <h2 className="text-3xl font-bold md:text-4xl">Need dependable energy-sector support?</h2>
          <p className="mt-4 max-w-3xl leading-8 text-steel">
            Speak with our team about petroleum product supply, HSE, employee management, ICT, procurement,
            logistics, and corporate support requirements.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded bg-ember px-5 py-3 font-bold text-white transition hover:bg-red-700"
          >
            Request a Consultation
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <a
            href="mailto:office@dominionoilfields.com"
            className="inline-flex items-center justify-center gap-2 rounded border border-white/20 px-5 py-3 font-bold text-white transition hover:border-gilt hover:text-gilt"
          >
            <Mail aria-hidden="true" size={18} />
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
