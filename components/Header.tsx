"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "https://portfolio.niormedia.online", external: true },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#d4af37]/15 bg-[#090909]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        <Link
          href="/"
          aria-label="Nior Media home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <Image
            src="/images/nior-monogram-final.png"
            alt="Nior Media gold N logo"
            width={64}
            height={64}
            priority
            className="h-12 w-12 object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = !link.external && pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`text-sm transition-colors hover:text-[#d4af37] ${
                  active ? "text-[#d4af37]" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="gold-button text-sm"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-lg border border-[#d4af37]/30 px-4 py-2 text-sm text-[#f2d99a] lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full min-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#d4af37]/15 bg-[#090909] px-6 py-8 shadow-2xl lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navLinks.map((link) => {
              const active = !link.external && pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm ${
                    active ? "text-[#d4af37]" : "text-white/75"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="gold-button mt-2 w-full text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
