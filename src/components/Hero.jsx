import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaCheckCircle, FaRecycle, FaMoneyBillWave } from 'react-icons/fa';
import { GiMapleLeaf } from 'react-icons/gi';
import { heroTrustItems, heroFeatureCards } from '../data/siteContent';

const headlineWords = ['Instant Cash', 'For Your Scrap Car'];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-hero-radial pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.06),transparent_18%)]" />
      <div className="absolute left-0 top-0 -z-10 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" />
      <div className="absolute right-0 top-24 -z-10 h-96 w-96 rounded-full bg-brand-blue/25 blur-3xl" />

      <div className="section-shell section-pad relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-xl">
              <GiMapleLeaf className="text-brand-green" />
              Trusted across Canada for fast scrap car payouts
            </p>

            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {headlineWords[0]}
                <span className="block bg-gradient-to-r from-white via-[#d8e8ff] to-brand-green bg-clip-text text-transparent">
                  {headlineWords[1]}
                </span>
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
                We buy cars in any condition across Canada. Running or not. Accident vehicles. Damaged cars. Old cars. Free towing. Best cash offers.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="contact"
                smooth
                duration={700}
                offset={-88}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green px-7 py-4 text-base font-semibold text-white shadow-premium transition hover:scale-[1.02]"
              >
                Get Free Quote
              </Link>
              <a
                href="tel:+14165550198"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
              >
                Call Now
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {heroTrustItems.map((item) => (
                <div key={item} className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 shadow-soft">
                  <FaCheckCircle className="text-brand-green" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-2xl"
          >
            <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/8 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-6">
              <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-brand-green/20 blur-2xl" />
              <div className="absolute right-10 top-16 h-36 w-36 rounded-full bg-white/10 blur-3xl" />

              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-slate-900/40 p-4 shadow-premium sm:row-span-2"
                >
                  <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                    alt="Tow truck carrying a car"
                    className="h-full min-h-[320px] w-full rounded-[1.4rem] object-cover"
                    loading="eager"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/70 p-4 text-white backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Same day pickup</p>
                    <p className="mt-1 text-lg font-semibold">Fast removal with free towing included</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/10 p-3 shadow-premium"
                >
                  <img
                    src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80"
                    alt="Modern sedan"
                    className="h-52 w-full rounded-[1.3rem] object-cover"
                    loading="eager"
                  />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/10 p-3 shadow-premium"
                >
                  <img
                    src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80"
                    alt="SUV ready for scrap purchase"
                    className="h-52 w-full rounded-[1.3rem] object-cover"
                    loading="eager"
                  />
                </motion.div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {heroFeatureCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.label} className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800 shadow-soft">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-sky text-brand-blue">
                        <Icon className="text-lg" />
                      </span>
                      {card.label}
                    </div>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                <span className="absolute left-10 top-1/2 h-px w-40 -rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <span className="absolute right-8 top-20 h-px w-36 rotate-12 bg-gradient-to-r from-transparent via-brand-green/50 to-transparent" />
                <span className="absolute bottom-24 right-16 h-3 w-3 rounded-full bg-white/70 blur-[1px] animate-float" />
                <span className="absolute bottom-8 left-12 h-4 w-4 rounded-full bg-brand-green/70 blur-[1px] animate-float" />
                <span className="absolute right-6 bottom-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">
                  Canada Wide
                </span>
              </div>
            </div>

            <div className="absolute -left-6 top-10 hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white shadow-premium backdrop-blur-xl lg:block">
              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-2xl text-brand-green" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">Top offer</p>
                  <p className="font-semibold">Fair market value</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white shadow-premium backdrop-blur-xl lg:block">
              <div className="flex items-center gap-3">
                <FaRecycle className="text-2xl text-brand-green" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">Eco friendly</p>
                  <p className="font-semibold">Responsible recycling</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}