import type { Metadata } from "next";
import { PageHero, ServiceCard, ProcessSteps, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web and mobile app development, cloud & DevOps, AI/data engineering, UI/UX design, and technical consulting from Assend IT Technologies.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology services that scale from first prototype to production."
        description="Whichever stage you're at — validating an idea, scaling an existing product, or modernizing infrastructure — we bring a focused engineering team to the problem."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.id} title={s.title} summary={s.summary} points={s.points} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>Engagement process</Eyebrow>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ink">
              How a project moves from conversation to launch
            </h2>
          </Reveal>
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
