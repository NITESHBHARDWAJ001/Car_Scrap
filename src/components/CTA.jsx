import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { SITE } from '../data/site';

export default function CTA() {
  return (
    <section className="section-pad bg-slate-950">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[linear-gradient(135deg,rgba(11,74,162,0.95),rgba(8,33,63,0.98),rgba(23,163,74,0.85))] px-6 py-14 text-center shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:px-10 lg:px-16"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_22%)]" />
          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">Ready To Sell Your Scrap Car?</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-6xl">Get Your Free Quote Today</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Premium service, immediate offers, and free towing across Canada make MapleCash4Cars the easy choice for vehicle owners who want speed and trust.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="contact"
                smooth
                duration={700}
                offset={-88}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-brand-navy shadow-premium transition hover:scale-[1.02]"
              >
                Get Quote
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-white/20"
              >
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}