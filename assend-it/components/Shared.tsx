import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { process, site } from "@/lib/site";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-circuit relative overflow-hidden border-b border-line bg-ink pb-20 pt-32 text-white">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <Eyebrow dark>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-ink px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
            <div>
              <Eyebrow dark>Let&apos;s build</Eyebrow>
              <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
                Have a project in mind? Tell us where it needs to go.
              </h2>
            </div>
            <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Start a project <ArrowUpRight size={16} />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Email us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServiceCard({
  title,
  summary,
  points,
  index,
}: {
  title: string;
  summary: string;
  points: string[];
  index: number;
}) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <div className="group h-full rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(4,8,31,0.35)]">
        <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-3 font-display text-xl text-ink">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate">{summary}</p>
        <ul className="mt-5 space-y-2 border-t border-line pt-5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-ink/75">
              <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-signal" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function ProcessSteps() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {process.map((s, i) => (
        <Reveal key={s.step} delay={i * 0.08} className="h-full">
          <div className="h-full bg-white p-7">
            <span className="font-mono text-2xl text-signal/30">{String(s.step).padStart(2, "0")}</span>
            <h3 className="mt-4 font-display text-lg text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">{s.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function StatRow({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06}>
          <div className="border-l-2 border-signal/30 pl-4">
            <p className="font-display text-3xl text-ink sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-slate">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
