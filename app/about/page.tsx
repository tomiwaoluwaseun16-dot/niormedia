import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";

export default function AboutPage() {
  const values = [
    {
      title: "Practical Execution",
      description:
        "We focus on what actually works. No bloated tech stacks, unnecessary complexity, or vanity metrics—just robust digital systems designed to support business growth.",
    },
    {
      title: "Transparent Communication",
      description:
        "No corporate jargon or confusion. You get clear updates, straightforward timelines, and direct communication throughout every project.",
    },
    {
      title: "Conversion-First Mindset",
      description:
        "Every website, landing page, and advertising campaign is intentionally structured to guide visitors towards taking meaningful action.",
    },
    {
      title: "Reliable Remote Partnership",
      description:
        "We collaborate remotely with businesses across different markets, delivering dependable digital solutions tailored to their needs.",
    },
  ];

  return (
    <main className="space-y-24 overflow-hidden py-20 sm:py-24">
      {/* Introduction */}
      <section className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/5 px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#d4af37]">
          ABOUT NIOR MEDIA
        </span>

        <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight text-[#f5f1e8] sm:text-5xl lg:text-6xl">
          Building Digital Systems That{" "}
          <span className="text-[#d4af37]">
            Drive Real Growth.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
          Nior Media is a digital services company helping businesses
          establish credibility, attract qualified traffic, and create
          better ways to connect with customers.
        </p>
      </section>

      {/* Mission and Approach */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/15 bg-[#111111] p-8 sm:p-12 lg:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#d4af37]/5 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="section-label">OUR PURPOSE</span>
              <h2 className="mt-5 text-3xl font-medium leading-tight text-[#f5f1e8] sm:text-4xl">
                Our Mission & Approach
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-8 text-white/60 sm:text-base">
              <p>
                In today&apos;s digital economy, having a basic online
                presence isn&apos;t enough. Businesses need structured
                digital experiences that attract attention, build trust,
                and encourage customers to take action.
              </p>

              <p>
                At Nior Media, we bring together website development,
                digital advertising, and lead generation. Whether you need
                a responsive website, targeted advertising campaigns, or
                a streamlined lead generation funnel, our focus remains on
                practical execution and meaningful business outcomes.
              </p>

              <p>
                We operate as a remote digital partner, collaborating with
                businesses to deliver reliable solutions without the
                overhead of traditional agencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          title="What We Stand For"
          subtitle="The principles that guide how we approach every project and partnership."
          centered
        />

        <div className="grid gap-5 md:grid-cols-2">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="premium-card rounded-2xl p-8 sm:p-10"
            >
              <span className="mb-6 block font-mono text-sm tracking-widest text-[#d4af37]">
                0{index + 1}
              </span>

              <h3 className="mb-4 text-xl font-medium text-[#f5f1e8] sm:text-2xl">
                {value.title}
              </h3>

              <p className="text-sm leading-7 text-white/55 sm:text-base">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="rounded-2xl border border-[#d4af37]/20 bg-gradient-to-br from-[#17140b] via-[#111111] to-[#0b0b0b] px-7 py-14 text-center sm:px-12 sm:py-16">
          <span className="section-label">LET&apos;S WORK TOGETHER</span>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-medium leading-tight text-[#f5f1e8] sm:text-4xl">
            Let&apos;s Build Something Great Together.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
            Have a project in mind? Let&apos;s discuss your goals and
            explore how the right digital solutions can move your
            business forward.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="primary">
              Discuss Your Project
            </Button>

            <Button href="https://portfolio.niormedia.online" variant="outline">
              Explore Our Work
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
