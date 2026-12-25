import type { ReactNode } from "react";
import { BackToTop, CopyEmail } from "@/components/layout/FooterActions";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Button } from "@/components/ui/Button";
import { projects } from "@/content/projects";
import { navItems, site, socials } from "@/content/site";
import type { NavItem } from "@/content/types";

const LINK = "group inline-block py-1 no-underline pointer-coarse:py-2.5";
const LABEL = "pf-label text-muted";

const workLinks: NavItem[] = [
  { label: "Packaging", href: "/work#packaging" },
  { label: "PR & marketing", href: "/pr" },
  { label: "Posters", href: "/work#posters" },
  { label: "Logo design", href: "/work#logo-design" },
  { label: "Websites", href: "/work#websites" },
  { label: "Films", href: "/work#films" },
  { label: "Reels", href: "/work#reels" },
];
const brandLinks: NavItem[] = projects.map((project) => ({ label: project.name, href: `/work/${project.slug}` }));

function LinkColumn({ title, links, className = "" }: { title: string; links: NavItem[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <p className={LABEL}>{title}</p>
      <ul className="mt-4">
        {links.map((item) => (
          <li key={item.href}>
            <TransitionLink href={item.href} className={LINK}>
              <span className="draw-underline">{item.label}</span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-border py-5 pointer-coarse:py-3 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-4">
      <dt className={LABEL}>{label}</dt>
      <dd className="min-w-0 text-[clamp(17px,1.5vw,21px)] font-semibold">{children}</dd>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="pf-footer overflow-hidden bg-brand-black pt-(--section-space)">
      <div className="pf-footer-rise container">
        <div className="border-b border-border pb-(--section-space)">
          <CopyEmail email={site.email} />
        </div>
        <div className="mt-(--section-space) grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="max-w-[11ch] font-heading text-[clamp(40px,5.4vw,80px)] font-bold leading-none tracking-[-0.035em]">
              {site.tagline}
            </p>
            <p className="mt-6 max-w-[40ch] text-brand-white/80">{site.heroStatement}</p>
            <div className="mt-8">
              <Button href="/contact">Start a project</Button>
            </div>
          </div>
          <dl className="self-start border-t border-border lg:col-span-6">
            <ContactRow label="Phone">
              <a href={`tel:${site.phone.replaceAll(" ", "")}`} className={LINK}>
                <span className="draw-underline">{site.phone}</span>
              </a>
            </ContactRow>
            <ContactRow label="Social">
              <ul className="flex flex-wrap gap-x-8 gap-y-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                      <span className="draw-underline">{social.label}</span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </ContactRow>
            <ContactRow label="Studio">{site.location}</ContactRow>
          </dl>
        </div>

        <div className="mt-(--section-space) grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <LinkColumn title="Explore" links={navItems} className="lg:col-span-3" />
          <LinkColumn title="Our work" links={workLinks} className="lg:col-span-3" />
          <nav aria-label="Brands" className="col-span-2 lg:col-span-6">
            <p className={LABEL}>Brands</p>
            <ul className="mt-4 columns-2 gap-x-6">
              {brandLinks.map((item) => (
                <li key={item.href} className="break-inside-avoid">
                  <TransitionLink href={item.href} className={LINK}>
                    <span className="draw-underline">{item.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border pt-6 text-[15px] text-muted">
          <p>© 2026 {site.name}</p>
          <TransitionLink href="/privacy" className={LINK}>
            <span className="draw-underline">Privacy</span>
          </TransitionLink>
          <TransitionLink href="/terms" className={LINK}>
            <span className="draw-underline">Terms</span>
          </TransitionLink>
          <div className="sm:ml-auto">
            <BackToTop />
          </div>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
