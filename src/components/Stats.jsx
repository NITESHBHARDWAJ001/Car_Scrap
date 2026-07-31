import CountUp from 'react-countup';
import SectionHeading from './SectionHeading';
import { stats } from '../data/siteContent';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

export default function Stats() {
  return (
    <AnimatedSection id="stats" className="bg-white" direction="up">
      {() => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Drivers Choose Us"
            title="Trusted by thousands of Canadian vehicle owners"
            description="Premium service, fast offers, and zero towing charges are the reason our customers keep recommending us."
            center
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-5"
          >
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="premium-card group h-full rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-premium"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-end gap-1 text-3xl font-black tracking-tight text-slate-950">
                        <CountUp end={item.value} duration={2.2} enableScrollSpy scrollSpyOnce />
                        <span className="text-xl font-bold text-brand-blue">{item.suffix}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    </div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-sky text-brand-blue transition group-hover:scale-105">
                      <Icon className="text-xl" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}
    </AnimatedSection>
  );
}