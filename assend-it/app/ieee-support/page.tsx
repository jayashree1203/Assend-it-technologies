import type { Metadata } from "next";
import { PageHero, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "IEEE Support",
  description:
    "End-to-end IEEE paper support for students — literature survey, methodology, IEEE-format drafting, and submission guidance.",
};

const stages = [
  { step: 1, title: "Topic & literature survey", detail: "We help you narrow a topic with real research gaps, and build a literature survey grounded in recent, credible papers." },
  { step: 2, title: "Methodology design", detail: "Your approach, dataset, or system design gets structured so results are reproducible and defensible." },
  { step: 3, title: "Implementation", detail: "We support the technical build behind your paper's results — code, experiments, and data collection." },
  { step: 4, title: "IEEE-format drafting", detail: "Abstract, introduction, methodology, results, and conclusion — written and formatted to IEEE conference or journal templates." },
  { step: 5, title: "Review & submission", detail: "We help you respond to reviewer comments and prepare the final submission-ready draft." },
];

export default function IeeeSupportPage() {
  return (
    <>
      <PageHero
        eyebrow="IEEE Support"
        title="From research idea to a submission-ready IEEE paper."
        description="We guide students through every stage of academic paper writing — not just formatting a finished document, but shaping the research itself."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>The process</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
              A structured path, since research doesn&apos;t reward guesswork
            </h2>
          </Reveal>

          <div className="mt-12 space-y-8">
            {stages.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.06}>
                <div className="flex gap-6 border-b border-line pb-8 last:border-none">
                  <span className="font-mono text-2xl text-signal/40">{String(s.step).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{s.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-4 font-display text-2xl leading-tight text-ink">A note on academic integrity</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Our role is mentorship and technical support — helping you
              understand and construct rigorous research. We work in a way
              that keeps you the author of the ideas, the methodology
              decisions, and the final paper, so you can defend it
              confidently in review or viva.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
