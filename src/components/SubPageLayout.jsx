import { Link } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { FiPhoneCall } from 'react-icons/fi';
import Footer from './Footer';
import Contact from './Contact';
import ScrollToTop from './ScrollToTop';
import { SITE } from '../data/site';
import logoMark from '../assets/images/logo.png';

export default function SubPageLayout({ breadcrumbs, children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 antialiased">
      <header className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-soft backdrop-blur-xl">
        <div className="section-shell flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoMark} alt="MapleCash4Cars logo" width="40" height="40" className="h-10 w-10" />
            <span className="font-display text-xl font-bold text-slate-950">MapleCash4Cars</span>
          </Link>
          <div className="flex items-center gap-3">
            <a href={SITE.phoneHref} className="hidden items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 sm:inline-flex">
              <FiPhoneCall /> {SITE.phone}
            </a>
            <ScrollLink to="contact" smooth duration={700} offset={-88} className="cursor-pointer rounded-full bg-gradient-to-r from-brand-blue to-brand-green px-5 py-3 text-sm font-semibold text-white">
              Get Free Quote
            </ScrollLink>
          </div>
        </div>
      </header>
      <main className="pt-20">
        <nav aria-label="Breadcrumb" className="section-shell pt-6 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map(([label, to], i) => (
              <li key={to} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === breadcrumbs.length - 1 ? <span aria-current="page" className="font-medium text-slate-800">{label}</span> : <Link to={to} className="hover:text-brand-blue">{label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        {children}
        <Contact />
        <Footer />
      </main>
      <ScrollToTop />
    </div>
  );
}
