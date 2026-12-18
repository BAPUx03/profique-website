import { BackToTop, CopyEmail } from "@/components/layout/FooterActions";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { navItems, site, socials } from "@/content/site";

const LINK = "group inline-block py-1 no-underline";
const HEADING = "mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-brand-black pt-[clamp(64px,8vw,120px)]">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-12">
          <div className="md:col-span-3 lg:col-span-6">
            <p className={HEADING}>Let’s talk</p>
            <CopyEmail email={site.email} />
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <p className={HEADING}>Sitemap</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} data-cursor="link" className={LINK}>
                    <span className="draw-underline">{item.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className={HEADING}>Social</p>
            <ul>
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} data-cursor="link" className={LINK}>
                    <span className="draw-underline">{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <p className={HEADING}>Studio</p>
            <address className="not-italic">{site.address}</address>
            <p className="mt-2">{site.location}</p>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border pt-6 text-[15px] text-muted">
          <p>© 2026 {site.name}</p>
          <TransitionLink href="/privacy" data-cursor="link" className={LINK}>
            <span className="draw-underline">Privacy</span>
          </TransitionLink>
          <TransitionLink href="/terms" data-cursor="link" className={LINK}>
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
