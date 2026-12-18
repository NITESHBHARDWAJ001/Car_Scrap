import { Link } from 'react-router-dom';
import { socialLinks, navItems } from '../data/siteContent';
import { cities } from '../data/locations';
import { servicePages } from '../data/servicePages';
import { guides } from '../data/guides';
import { SITE } from '../data/site';
import logoMark from '../assets/images/logo.png';

// Real URLs (not scroll anchors) so search engines can crawl every page from every page.
const sectionLinks = navItems.map((item) => ({ label: item.label, href: item.to === 'hero' ? '/' : `/#${item.to}` }));

const columns = [
  { title: 'Quick Links', links: sectionLinks.map((l) => ({ label: l.label, href: l.href, plain: true })) },
  { title: 'Services', links: servicePages.map((s) => ({ label: s.name, href: `/${s.slug}` })) },
  { title: 'Guides', links: [...guides.map((g) => ({ label: g.h1.replace(/\?$/, ''), href: `/guides/${g.slug}` })), { label: 'About us', href: '/about' }] },
  { title: 'Cash for Cars By City', links: cities.map((c) => ({ label: c.short ?? c.name, href: `/cash-for-cars/${c.slug}` })) },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="section-shell section-pad pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logoMark} alt="MapleCash4Cars logo" width="48" height="48" loading="lazy" className="h-12 w-12 rounded-2xl bg-white p-1" />
              <div>
                <p className="font-display text-2xl font-bold">MapleCash4Cars</p>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Instant Scrap Car Cash</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
              We buy scrap, junk and damaged cars across Ontario with free towing, fast pickup and fair cash offers.
            </p>
            <p className="mt-4 text-sm text-white/75">
              <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
              <br />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-1 hover:bg-brand-green"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-lg font-bold text-white">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.plain ? (
                      <a href={link.href} className="transition hover:text-white">{link.label}</a>
                    ) : (
                      <Link to={link.href} className="transition hover:text-white">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MapleCash4Cars. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
