import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected work from Assend IT Technologies across web platforms, mobile apps, and AI systems.",
};

const projects = [
  {
    name: "Ledgerly",
    category: "FinTech · Web Platform",
    detail: "A multi-tenant invoicing and expense platform for small businesses, built on Next.js with real-time sync across teams.",
    stack: ["Next.js", "PostgreSQL", "Stripe"],
  },
  {
    name: "CampusConnect",
    category: "EdTech · Mobile App",
    detail: "A campus-wide event and club management app used across 6 colleges, with push notifications and offline mode.",
    stack: ["React Native", "Firebase"],
  },
  {
    name: "CropSense",
    category: "AgriTech · AI System",
    detail: "A computer vision pipeline that detects crop disease from phone photos, deployed to field workers via a lightweight app.",
    stack: ["Python", "PyTorch", "FastAPI"],
  },
  {
    name: "Routeway",
    category: "Logistics · Web + Cloud",
    detail: "A route optimization dashboard for a regional delivery fleet, cutting average delivery time by double digits.",
    stack: ["React", "Node.js", "AWS"],
  },
  {
    name: "MedQueue",
    category: "HealthTech · Web Platform",
    detail: "A queue and appointment management system for outpatient clinics, replacing paper token systems.",
    stack: ["Next.js", "MongoDB"],
  },
  {
    name: "SecureVote",
    category: "Student Project · Blockchain",
    detail: "A blockchain-based campus voting system built with a student team, resulting in a published IEEE paper.",
    stack: ["Solidity", "React", "IEEE Paper"],
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work we've shipped for founders, teams, and student researchers."
        description="A selection of projects across product stages — from early MVPs to production systems handling real users, plus student work that made it into publication."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(4,8,31,0.35)]">
                  <p className="font-mono text-xs uppercase tracking-wide text-signal">{p.category}</p>
                  <h3 className="mt-3 flex items-center gap-1.5 font-display text-xl text-ink">
                    {p.name}
                    <ArrowUpRight size={16} className="text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{p.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full bg-mist px-3 py-1 text-xs text-ink/70">
                        {s}
                      </span>
                    ))}
                  </div>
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
