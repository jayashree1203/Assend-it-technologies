import type { Metadata } from "next";
import { PageHero, CTASection, StatRow } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { Target, Users, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Assend IT Technologies — our mission, values, and the team behind our software delivery and student mentorship work.",
};

const values = [
  {
    icon: Target,
    title: "Outcomes over output",
    detail: "We measure success by whether the software solves the problem, not by lines of code shipped.",
  },
  {
    icon: Users,
    title: "Plain communication",
    detail: "No jargon-heavy updates. You always know what's built, what's next, and what we need from you.",
  },
  {
    icon: ShieldCheck,
    title: "Standards that hold up",
    detail: "The same engineering rigor applies whether it's a production app or a student's final year project.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Assend IT"
        title="A technical team built around two commitments."
        description="We build reliable software for businesses, and we help students turn ambitious project ideas into working systems and published papers. Both sides of the work run through the same engineering discipline."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
                Started by engineers who were tired of the gap between
                classroom projects and real software.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-4 text-sm leading-relaxed text-slate">
                <p>
                  Assend IT Technologies began as a small team of engineers
                  taking on freelance software projects, while informally
                  helping juniors and students debug final year builds.
                  The two threads never really separated.
                </p>
                <p>
                  Today we run both practices formally: a product
                  engineering studio for businesses and founders, and a
                  structured mentorship program for engineering and diploma
                  students working on final year projects and IEEE papers.
                </p>
                <p>
                  What ties them together is a simple belief — good software
                  is good software, whether it ships to production or to a
                  review panel.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>What we stand for</Eyebrow>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ink">Our operating values</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-white p-7">
                  <v.icon className="text-signal" size={26} />
                  <h3 className="mt-4 font-display text-lg text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{v.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>By the numbers</Eyebrow>
          </Reveal>
          <div className="mt-10">
            <StatRow
              stats={[
                { value: "2021", label: "Founded" },
                { value: "12", label: "Team members" },
                { value: "120+", label: "Projects delivered" },
                { value: "10+", label: "Colleges partnered" },
              ]}
            />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
