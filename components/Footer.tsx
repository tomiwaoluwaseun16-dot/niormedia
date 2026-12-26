import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "https://portfolio.niormedia.online", external: true },
  { label: "Our Process", href: "/process" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Free Ad Audit", href: "/free-ad-audit" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#d4af37]/20 bg-[#090909]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="text-2xl font-semibold tracking-tight">
              <span className="text-[#d4af37]">NIOR</span>
              <span className="text-[#f5f1e8]">MEDIA</span>
              <span className="ml-1 text-[#d4af37]">.</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Turn Attention Into Customers. We create digital experiences,
              growth systems and creative media that help businesses move
              forward.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#f2d99a]">
              Explore
            </h3>

            <nav className="grid grid-cols-2 gap-x-6 gap-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined}
                  className="text-sm text-white/55 hover:text-[#d4af37]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#f2d99a]">
              Start a Conversation
            </h3>

            <p className="mb-4 text-sm leading-7 text-white/55">
              Have a project in mind? Tell us what you are building and how we
              can help.
            </p>

            <a
              href="mailto:hello@niormedia.online"
              className="text-sm font-semibold text-[#d4af37] hover:text-[#f2d99a]"
            >
              hello@niormedia.online
            </a>

            <div className="mt-6">
              <Link href="/contact" className="outline-button text-sm">
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Nior Media. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#d4af37]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#d4af37]">
              Terms of Service
            </Link>
          </div>

          <p>Built to move businesses forward.</p>
        </div>
      </div>
    </footer>
  );
}
