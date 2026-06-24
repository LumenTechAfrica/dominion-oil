import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { contact, navItems, services, socialLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-[#002633] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-5 flex items-center">
            <span className="relative block h-20 w-56 rounded bg-white">
              <Image
                src="/logo-dominion.png"
                alt="Dominion Oil Field Services Limited logo"
                fill
                sizes="224px"
                className="object-contain"
              />
            </span>
          </div>
          <p className="text-sm leading-7 text-steel">
            Integrated Oilfield, Energy Support & Corporate Services for Nigeria&lsquo;s Energy Sector.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social}
                href="#"
                className="rounded border border-white/15 px-3 py-2 text-xs font-bold text-steel transition hover:border-[#E8393E] hover:text-[#E8393E]"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8393E]">Company</h2>
          <ul className="mt-5 grid gap-3 text-sm text-steel">
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8393E]">Core Services</h2>
          <ul className="mt-5 grid gap-3 text-sm text-steel">
            {services.slice(0, 6).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8393E]">Contact</h2>
          <ul className="mt-5 grid gap-4 text-sm text-steel">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 shrink-0 text-[#E8393E]" size={18} />
              <span>{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 shrink-0 text-[#E8393E]" size={18} />
              <a href={`mailto:${contact.email}`} className="transition hover:text-white">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((phone) => (
              <li key={phone} className="flex gap-3">
                <Phone aria-hidden="true" className="mt-1 shrink-0 text-[#E8393E]" size={18} />
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="transition hover:text-white">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-steel">
        Copyright {new Date().getFullYear()} Created By LumenTech Africa.
      </div>
    </footer>
  );
}
