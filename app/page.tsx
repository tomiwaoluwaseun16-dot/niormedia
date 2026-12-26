import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-start gap-12 px-6 py-12 lg:grid-cols-2 lg:px-10 lg:py-14">
        <div className="relative z-10">

          <h1 className="mt-0 max-w-2xl text-5xl font-medium leading-[1.08] tracking-tight text-[#f5f1e8] sm:text-6xl lg:text-7xl">
            Digital experiences
            <span className="mt-2 block italic text-[#d4af37]">
              that move businesses forward.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
            We combine thoughtful web development, strategic digital
            marketing and creative media to help ambitious brands build
            their presence, reach the right audience and create meaningful
            opportunities.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="gold-button">
              Get in Touch <span className="ml-3">→</span>
            </Link>

            <Link href="/work" className="outline-button">
              Explore Our Work
            </Link>
          </div>

          <div className="mt-14 border-t border-white/10 pt-6">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-white/35">
              WHAT WE DO
            </p>

            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-xs tracking-wide text-white/60">
              <span>WEB DEVELOPMENT</span>
              <span>DIGITAL GROWTH</span>
              <span>CREATIVE MEDIA</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
          <div className="absolute -inset-8 rounded-full bg-[#d4af37]/10 blur-[90px]" />

          <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/20 bg-[#151515] shadow-2xl">
            <Image
              src="/images/homepage-hero.png"
              alt="Nior Media creative digital studio showcase"
              width={1536}
              height={1024}
              priority
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="absolute -bottom-5 left-4 rounded-xl border border-[#d4af37]/25 bg-[#111111] px-5 py-4 shadow-2xl sm:-left-5">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#d4af37]">
              OUR PHILOSOPHY
            </p>
            <p className="mt-1 text-sm text-white/80">
              Strategy meets creativity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
