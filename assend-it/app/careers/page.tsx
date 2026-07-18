import type { Metadata } from "next";
import { PageHero, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { site, jobOpenings } from "@/lib/site";
import { Laptop, Users2, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles at Assend IT Technologies — join a team building client software and mentoring student engineers.",
};

const perks = [
  { icon: Laptop, title: "Remote-first", detail: "Work from anywhere, with flexible hours built around deep work." },
  { icon: Users2, title: "Real ownership", detail: "You'll own features end to end, not just tickets from a backlog." },
  { icon: TrendingUp, title: "Room to grow", detail: "Small team, fast learning curve, and mentorship built into daily work." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build client software and mentor the next generation of engineers."
        description="We're a small, senior team — every hire matters, and every hire gets real ownership from day one."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div>
                  <p.icon className="text-signal" size={26} />
                  <h3 className="mt-4 font-display text-lg text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>Open roles</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink">Current openings</h2>
          </Reveal>

          <div className="mt-10 space-y-4">
            {jobOpenings.map((job, i) => (
              <Reveal key={job.title} delay={i * 0.06}>
                <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg text-ink">{job.title}</h3>
                    <p className="mt-1 text-xs font-mono uppercase tracking-wide text-signal">{job.type}</p>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">{job.summary}</p>
                  </div>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Application: " + job.title)}`}
                    className="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-signal"
                  >
                    Apply
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 text-sm text-slate">
              Don&apos;t see a fit? Send your resume to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-signal">
                {site.email}
              </a>{" "}
              anyway — we keep good profiles on file.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
