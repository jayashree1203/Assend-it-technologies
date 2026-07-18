import type { Metadata } from "next";
import { PageHero, CTASection } from "@/components/Shared";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with Assend IT Technologies on business or student projects.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers to what people usually ask first."
        description="If your question isn't here, reach out directly and we'll get back to you within 48 hours."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-24 lg:px-10">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
