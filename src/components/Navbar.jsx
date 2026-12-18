import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { FiPhoneCall } from 'react-icons/fi';
import { navItems } from '../data/siteContent';
import { cn } from '../utils/cn';
import logoMark from '../assets/images/logo.png';
import { SITE } from '../data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/92 shadow-soft backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="hero" smooth duration={700} offset={-90} className="flex items-center gap-3 cursor-pointer">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-premium ring-1 ring-slate-200">
              <img src={logoMark} alt="MapleCash4Cars" className="h-10 w-10" />
            </div>
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-slate-950">MapleCash4Cars</p>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-brand-blue">Instant Scrap Car Cash</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                smooth
                duration={700}
                offset={-88}
                className="cursor-pointer text-sm font-medium text-slate-700 transition hover:text-brand-blue"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green/10 px-4 py-2.5 text-sm font-semibold text-brand-green transition hover:bg-brand-green hover:text-white"
            >
              <FiPhoneCall />
              Call Now
            </a>
            <Link
              to="contact"
              smooth
              duration={700}
              offset={-88}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-navy px-5 py-2.5 text-sm font-semibold text-white shadow-premium transition hover:scale-[1.02]"
            >
              Get Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm lg:hidden"
          >
            {mobileOpen ? <HiOutlineX className="text-2xl text-slate-900" /> : <HiOutlineMenuAlt3 className="text-2xl text-slate-900" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-slate-200 bg-white shadow-soft lg:hidden"
          >
            <div className="section-shell space-y-4 py-5">
              <div className="grid gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    smooth
                    duration={700}
                    offset={-90}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100 hover:text-brand-blue"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={SITE.phoneHref}
                  className="flex-1 rounded-full bg-brand-green px-4 py-3 text-center text-sm font-semibold text-white shadow-premium"
                >
                  Call Now
                </a>
                <Link
                  to="contact"
                  smooth
                  duration={700}
                  offset={-90}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-brand-navy px-4 py-3 text-center text-sm font-semibold text-white shadow-premium"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}