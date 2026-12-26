'use client';

import { useState } from 'react';
import Button from "@/components/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mzezbere', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('There was a problem sending your message. Please try again or email us directly.');
      }
    } catch {
      alert('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyles =
    "w-full rounded-lg border border-white/10 bg-[#090909] px-4 py-3.5 text-sm text-[#f5f1e8] placeholder:text-white/25 outline-none transition-colors focus:border-[#d4af37]/70";

  const labelStyles =
    "mb-2 block text-xs font-medium uppercase tracking-wider text-white/65";

  return (
    <main className="mx-auto max-w-7xl space-y-16 px-6 py-20 sm:py-24 lg:px-10">
      {/* Page Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="mb-7 inline-flex rounded-full border border-[#d4af37]/25 bg-[#d4af37]/5 px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#d4af37]">
          GET IN TOUCH
        </span>

        <h1 className="text-4xl font-medium tracking-tight text-[#f5f1e8] sm:text-5xl lg:text-6xl">
          Let&apos;s Talk About{" "}
          <span className="text-[#d4af37]">Your Project.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
          Have a project in mind, a question about our services, or want
          to discuss your digital growth? We&apos;d love to hear from you.
        </p>
      </section>

      {/* Contact Information and Form */}
      <section className="grid items-start gap-6 md:grid-cols-3">
        {/* Contact Information */}
        <aside className="rounded-2xl border border-[#d4af37]/15 bg-[#111111] p-8 sm:p-9">
          <span className="section-label">CONTACT DETAILS</span>

          <div className="mt-9 space-y-9">
            <div>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#d4af37]">
                Direct Email
              </h2>

              <a
                href="mailto:hello@niormedia.online"
                className="text-sm text-[#f5f1e8] transition-colors hover:text-[#d4af37]"
              >
                hello@niormedia.online
              </a>
            </div>

            <div>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#d4af37]">
                Operations
              </h2>

              <p className="text-sm leading-7 text-white/55">
                Remote digital operations partnering with businesses
                across the US, Canada, and the UK.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#d4af37]">
                Response Time
              </h2>

              <p className="text-sm leading-7 text-white/55">
                We typically respond within 24 hours on business days.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs leading-6 text-white/35">
              Tell us what you&apos;re working on. We&apos;ll be happy to
              discuss how we can help.
            </p>
          </div>
        </aside>

        {/* Contact Form */}
        <div className="rounded-2xl border border-[#d4af37]/15 bg-[#111111]/80 p-7 sm:p-10 md:col-span-2">
          {submitted ? (
            <div className="space-y-6 py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-3xl text-[#d4af37]">
                ✓
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-medium text-[#f5f1e8] sm:text-3xl">
                  Message Sent Successfully!
                </h2>

                <p className="mx-auto max-w-md text-sm leading-7 text-white/55">
                  Thank you for contacting Nior Media. We have received
                  your message and will get back to you shortly.
                </p>
              </div>

              <div className="pt-4">
                <Button href="/" variant="primary">
                  Return Home
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-9">
                <span className="section-label">SEND AN ENQUIRY</span>

                <h2 className="mt-4 text-2xl font-medium text-[#f5f1e8] sm:text-3xl">
                  Tell Us About Your Project
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  Fill in the details below and we&apos;ll be in touch.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelStyles}>
                      Your Name *
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. David Miller"
                      className={inputStyles}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelStyles}>
                      Email Address *
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="david@business.com"
                      className={inputStyles}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={labelStyles}>
                    Subject / Service Inquiry *
                  </label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="e.g. Website Design & Development Inquiry"
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="message" className={labelStyles}>
                    Message *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Tell us about your project, timeline, and goals..."
                    className={`${inputStyles} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full cursor-pointer rounded-lg bg-[#d4af37] px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-[#f2d99a] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Sending Message...' : 'Send Message'}
                </button>

                <p className="text-center text-xs text-white/30">
                  Your enquiry will be sent directly to our team.
                </p>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
