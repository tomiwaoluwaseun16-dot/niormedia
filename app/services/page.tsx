import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative flex min-h-[70vh] items-center justify-center border-b border-[#d4af37]/15 bg-[#0d0d0d] px-6 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.09),transparent_60%)]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="section-label">What We Do</span>

          <h1 className="mt-7 text-5xl font-medium leading-[1.08] tracking-tight text-[#f5f1e8] sm:text-6xl lg:text-7xl">
            Digital services for
            <span className="block italic text-[#d4af37]">
              ambitious businesses.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
            From building your digital presence to attracting customers
            and creating compelling content, we bring the right digital
            capabilities together to help your business move forward.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="gold-button">
              Discuss Your Project <span className="ml-3">→</span>
            </Link>

            <Link href="/services/all" className="outline-button">
              View Our Services <span className="ml-3">→</span>
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4 text-[10px] font-semibold tracking-[0.2em] text-white/35">
            <span>WEB DEVELOPMENT</span>
            <span>DIGITAL GROWTH</span>
            <span>CREATIVE MEDIA</span>
          </div>
        </div>
      </section>
    </div>
  );
}
