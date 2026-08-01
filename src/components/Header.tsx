"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import MenuPanel from "./MenuPanel";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Blog", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-30 bg-black">
      <div className="flex items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo/justin-carter.png"
            alt="Justin Carter Engineering"
            width={913}
            height={280}
            priority
            className="h-auto w-[220px] sm:w-[260px]"
          />
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-orange-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <Link
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-600 sm:inline-flex"
          >
            Contact Us
            <span aria-hidden>→</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 flex-col items-end justify-center gap-1.5"
          >
            <span className="h-0.5 w-6 bg-white transition-all" />
            <span className="h-0.5 w-4 bg-white transition-all" />
            <span className="h-0.5 w-6 bg-white transition-all" />
          </button>
        </div>
      </div>

      <MenuPanel
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navLinks={NAV_LINKS}
      />
    </header>
  );
}
