import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { studentDomains } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student Projects",
  description:
    "Final year and mini project support for engineering and diploma students across ML, IoT, blockchain, cybersecurity, and full-stack development.",
};

const includes = [
  "Topic finalization based on your interest and domain",
  "Complete source code with clean documentation",
  "Step-by-step implementation guidance, not just delivery",
  "Report writing support in your college's format",
  "Viva and demo preparation",
  "Revisions until you're confident presenting it",
];

export default function StudentProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Student Projects"
        title="Final year projects built to be understood, not just submitted."
        description="We work with engineering, diploma, and postgraduate students to design, build, and document projects you can confidently explain in a viva — across every major domain."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>Project domains</Eyebrow>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ink">
              Choose a domain, or bring your own idea
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {studentDomains.map((d, i) => (
              <Reveal key={d} delay={(i % 5) * 0.05}>
                <div className="rounded-xl border border-line bg-white px-4 py-5 text-center text-sm font-medium text-ink">
                  {d}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <Eyebrow>What&apos;s included</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
              Support that goes beyond handing over code
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Our goal is for you to be able to explain and defend your
              project on your own — the code is the starting point, not the
              whole deliverable.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-line bg-white p-4 text-sm text-ink/80">
                  <CheckCircle2 size={17} className="mt-0.5 flex-shrink-0 text-signal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-10">
          <Reveal>
            <Eyebrow>Need help with the research paper too?</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink">
              If your project needs an IEEE paper, we support that end-to-end.
            </h2>
            <Link
              href="/ieee-support"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-signal"
            >
              See IEEE Support <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
