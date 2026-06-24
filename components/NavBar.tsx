"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, navItems } from "@/lib/content";

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-red-100 bg-white/95 text-ink shadow-xl shadow-ink/10 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="Dominion Oil Field Services home">
          <span className="relative block h-14 w-44 sm:w-52">
            <Image
              src="/logo-dominion.png"
              alt="Dominion Oil Field Services Limited logo"
              fill
              priority
              sizes="208px"
              className="object-contain object-left"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded px-3 py-2 text-sm font-semibold transition hover:bg-red-50 hover:text-ember ${pathname === item.href ? "bg-red-50 text-ember" : "text-slate-700"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${contact.phones[0].replace(/\s+/g, "")}`}
          className="hidden items-center gap-2 rounded bg-ember px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 xl:flex"
        >
          <Phone aria-hidden="true" size={17} />
          Call Office
        </a>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded border border-red-100 text-ink lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-red-100 bg-white px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded px-3 py-3 text-sm font-semibold ${pathname === item.href ? "bg-red-50 text-ember" : "text-slate-700"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
