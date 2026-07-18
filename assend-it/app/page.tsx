import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, GraduationCap, FileText, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import TraceLine from "@/components/TraceLine";
import { ServiceCard, ProcessSteps, StatRow, CTASection } from "@/components/Shared";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-circuit relative overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-10 lg:pb-32 lg:pt-40">
          <Reveal>
            <Eyebrow dark>Software · Student Projects · IEEE Support</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl">
              {site.tagline}.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              We design and build production software for businesses, and
              guide engineering students through final year projects and
              IEEE-standard research — all from one technical team.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
              >
                Start a project <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/student-projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-white/10"
              >
                Explore Student Projects
              </Link>
            </div>
          </Reveal>

          <div className="mt-16">
            <TraceLine className="h-32 w-full max-w-2xl opacity-90 sm:h-40" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <StatRow
            stats={[
              { value: "120+", label: "Projects delivered" },
              { value: "60+", label: "Student teams guided" },
              { value: "18", label: "IEEE papers supported" },
              { value: "4.9/5", label: "Average client rating" },
            ]}
          />
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Reveal>
                <Eyebrow>What we do</Eyebrow>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ink sm:text-4xl">
                  End-to-end technology services, built around your stage of growth.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <Link href="/services" className="inline-flex items-center gap-1 text-sm font-medium text-signal">
                View all services <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <ServiceCard key={s.id} title={s.title} summary={s.summary} points={s.points.slice(0, 3)} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ink sm:text-4xl">
              A predictable process, from first call to launch.
            </h2>
          </Reveal>
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* STUDENT / IEEE TEASER */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-8">
              <GraduationCap className="text-signal" size={28} />
              <h3 className="mt-5 font-display text-2xl text-ink">Student Projects</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                From topic selection to a working demo, we guide engineering
                and diploma students through final year and mini projects
                across ML, IoT, blockchain, and full-stack development.
              </p>
              <Link href="/student-projects" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-signal">
                See project domains <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-line bg-white p-8">
              <FileText className="text-signal" size={28} />
              <h3 className="mt-5 font-display text-2xl text-ink">IEEE Paper Support</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Structured guidance through literature survey, methodology,
                and IEEE-format drafting, so your paper is ready for
                submission and review — not just written.
              </p>
              <Link href="/ieee-support" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-signal">
                See how it works <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY US */}
      <section className="border-b border-line bg-ink text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <Reveal>
            <Eyebrow dark>Why teams choose us</Eyebrow>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: Rocket,
                title: "Ship fast, without cutting corners",
                detail: "Weekly working builds, not slide decks. You see real progress from week one.",
              },
              {
                icon: GraduationCap,
                title: "One team, two audiences",
                detail: "The same engineers building client software also mentor student projects — the standard doesn't drop.",
              },
              {
                icon: FileText,
                title: "Documentation that holds up",
                detail: "Every project ships with clear docs, from code comments to IEEE-format papers.",
              },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div>
                  <f.icon className="text-signal-light" size={24} />
                  <h3 className="mt-4 font-display text-lg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{f.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
