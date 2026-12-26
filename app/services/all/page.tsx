import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    description: "Professional business websites designed to build credibility and attract customers.",
    image: "/images/web-development.png",
  },
  {
    number: "02",
    title: "E-commerce Development",
    description: "Online stores with product catalogues, shopping carts and checkout experiences.",
    image: "/images/ecommerce-showcase.png",
  },
  {
    number: "03",
    title: "Custom Web Applications",
    description: "Purpose-built digital platforms, dashboards and business applications.",
    image: "/images/web-development.png",
  },
  {
    number: "04",
    title: "Landing Page Design",
    description: "Focused landing pages designed around your offers, campaigns and business goals.",
    image: "/images/lead-generation.png",
  },
  {
    number: "05",
    title: "Meta Ads Management",
    description: "Facebook and Instagram advertising strategy, campaign setup and optimisation.",
    image: "/images/digital-marketing.png",
  },
  {
    number: "06",
    title: "Lead Generation",
    description: "Lead capture pages, enquiry forms and workflows to organise potential customers.",
    image: "/images/lead-generation.png",
  },
  {
    number: "07",
    title: "SEO & Google Business Optimisation",
    description: "Search visibility improvements to help customers discover your business online.",
    image: "/images/digital-marketing.png",
  },
  {
    number: "08",
    title: "Creative Media & Video Production",
    description: "Promotional videos, brand storytelling and engaging digital content.",
    image: "/images/video-production.png",
  },
];

export default function AllServicesPage() {
  return (
    <div className="overflow-hidden">
      <section className="border-b border-[#d4af37]/15 bg-[#0d0d0d] px-6 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl">
          <span className="section-label">Our Capabilities</span>

          <h1 className="mt-6 text-5xl font-medium leading-tight text-[#f5f1e8] sm:text-6xl">
            Explore our
            <span className="block italic text-[#d4af37]">services.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Explore the digital services we offer to help your business
            build its presence, reach customers and grow.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group overflow-hidden rounded-2xl border border-[#d4af37]/15 bg-[#111111] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/45"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#151515]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <span className="absolute bottom-4 left-5 text-sm font-semibold tracking-[0.2em] text-[#f2d99a]">
                  {service.number}
                </span>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-medium text-[#f5f1e8]">
                  {service.title}
                </h2>

                <p className="mt-3 min-h-[52px] text-sm leading-6 text-white/50">
                  {service.description}
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-[#d4af37] hover:text-[#f2d99a]"
                >
                  Discuss This Service <span className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl border border-[#d4af37]/20 bg-[#111111] px-7 py-14 text-center sm:px-12">
          <span className="section-label">Have a Project in Mind?</span>

          <h2 className="mt-5 text-4xl font-medium sm:text-5xl">
            Let&apos;s build something meaningful.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
            Tell us what you want to achieve and let&apos;s explore how we can help.
          </p>

          <Link href="/contact" className="gold-button mt-8">
            Discuss Your Project <span className="ml-3">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
