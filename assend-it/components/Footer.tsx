import Link from "next/link";
import Image from "next/image";
import { Mail, Instagram, ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image
              src="/logo.png"
              alt="Assend IT Technologies logo"
              width={160}
              height={90}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {site.tagline} — for businesses that need production software,
              and students who need a project done right.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-white/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-signal-light">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-white/70 transition-colors hover:text-signal-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-white/40">Get in touch</p>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-signal-light"
              >
                <Mail size={16} /> {site.email}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-signal-light"
              >
                <Instagram size={16} /> {site.instagram}
              </a>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-signal-light"
              >
                Start a project <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Assend IT Technologies. All rights reserved.</p>
          <p className="font-mono tracking-wide">Built with Next.js · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
