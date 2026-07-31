import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { whyChooseItems } from '../data/siteContent';

export default function WhyChooseUs() {
  return (
    <AnimatedSection id="why-choose-us" className="bg-slate-50" direction="up">
      {({ variants }) => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Every detail is built around trust and conversion"
            description="The buying experience should feel as premium as the vehicle you are selling. That is the standard we design for."
          />

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          >
            {whyChooseItems.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={variants}
                  className="premium-card group rounded-[1.6rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-premium"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-sky text-2xl text-brand-blue transition group-hover:scale-105">
                    <Icon />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      )}
    </AnimatedSection>
  );
}