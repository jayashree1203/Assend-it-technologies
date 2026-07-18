import type { Metadata } from "next";
import { Mail, Instagram, MapPin } from "lucide-react";
import { PageHero } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Assend IT Technologies for project inquiries, student project support, or careers.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're building."
        description="Whether it's a business project, a final year submission, or an IEEE paper — send us the details and we'll get back within 48 hours."
      />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.2fr] lg:px-10">
          <Reveal>
            <div>
              <Eyebrow>Reach us directly</Eyebrow>
              <h2 className="mt-4 font-display text-2xl text-ink">Contact details</h2>
              <div className="mt-6 space-y-5">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm text-ink/80 hover:text-signal">
                  <Mail size={18} className="text-signal" /> {site.email}
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ink/80 hover:text-signal"
                >
                  <Instagram size={18} className="text-signal" /> {site.instagram}
                </a>
                <div className="flex items-center gap-3 text-sm text-ink/80">
                  <MapPin size={18} className="text-signal" /> {site.location} · Remote-first
                </div>
              </div>
              <div className="mt-10 rounded-2xl border border-line bg-white p-6">
                <p className="font-mono text-xs uppercase tracking-wide text-signal">Response time</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  We reply to every inquiry within 48 hours on business days.
                  For student project queries, mention your college and
                  expected submission date to help us plan timelines.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-white p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
