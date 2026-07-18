import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CTASection } from "@/components/Shared";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on engineering, student project guidance, and IEEE paper writing from the Assend IT Technologies team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on engineering, projects, and paper writing."
        description="Practical write-ups from the work we do daily — for founders building products and students building final year projects."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
          <div className="divide-y divide-line border-y border-line">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <article className="group flex flex-col gap-2 py-8 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate">
                      <span className="font-mono uppercase tracking-wide text-signal">{post.tag}</span>
                      <span>·</span>
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </time>
                    </div>
                    <h2 className="mt-2 font-display text-xl text-ink">{post.title}</h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">{post.excerpt}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="hidden flex-shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal sm:block"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
