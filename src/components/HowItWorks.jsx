import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { howItWorksSteps } from '../data/siteContent';

export default function HowItWorks() {
  return (
    <AnimatedSection id="how-it-works" className="bg-slate-50" direction="up">
      {({ variants }) => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="How It Works"
            title="A smooth process designed for speed and trust"
            description="From quote to payout, every step is streamlined to remove friction and keep the experience simple."
          />

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="mt-12 grid gap-5 lg:grid-cols-4"
          >
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.title}
                  variants={variants}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="premium-card group relative overflow-hidden rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-2 hover:shadow-premium"
                >
                  <div className="absolute right-4 top-4 text-6xl font-black text-slate-200/70">0{index + 1}</div>
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-green text-2xl text-white shadow-premium transition group-hover:scale-105">
                    <Icon />
                  </span>
                  <h3 className="relative z-10 mt-6 text-2xl font-bold tracking-tight text-slate-950">{step.title}</h3>
                  <p className="relative z-10 mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      )}
    </AnimatedSection>
  );
}