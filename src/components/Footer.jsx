import { Link } from 'react-scroll';
import { footerColumns, socialLinks } from '../data/siteContent';
import logoMark from '../assets/images/logo.png';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="section-shell section-pad pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logoMark} alt="MapleCash4Cars" className="h-12 w-12 rounded-2xl bg-white p-1" />
              <div>
                <p className="font-display text-2xl font-bold">MapleCash4Cars</p>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Instant Scrap Car Cash</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
              Premium scrap car buying across Canada with free towing, fast pickup, and fair cash offers designed around trust and convenience.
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

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-lg font-bold text-white">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {'to' in link ? (
                      <Link to={link.to} smooth duration={700} offset={-88} className="cursor-pointer transition hover:text-white">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href ?? '#'} className="transition hover:text-white">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MapleCash4Cars. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}