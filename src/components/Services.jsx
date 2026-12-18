import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowRight } from 'react-icons/fi';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { services } from '../data/siteContent';
import { SITE } from '../data/site';
import { Link as RouterLink } from 'react-router-dom';
import { servicePages } from '../data/servicePages';

export default function Services() {
  return (
    <AnimatedSection id="services" className="bg-white" direction="up">
      {({ variants }) => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Our Services"
            title="We buy every kind of unwanted vehicle"
            description="Whether the vehicle is old, damaged, or no longer roadworthy, we turn it into immediate value with a premium buying experience."
          />

          <div className="mt-12 space-y-6 lg:space-y-8">
            {services.map((service, index) => {
              const isReversed = index % 2 === 1;

              return (
                <motion.article
                  key={service.title}
                  variants={variants}
                  className={`grid items-center gap-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-soft lg:grid-cols-2 lg:p-5 ${isReversed ? 'lg:[direction:rtl]' : ''}`}
                >
                  <div className={`relative overflow-hidden rounded-[1.6rem] ${isReversed ? 'lg:[direction:ltr]' : ''}`}>
                    <img
                      src={service.image}
                      alt={`${service.title} pickup and cash offer in Ontario`}
                      className="h-[260px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[340px]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-navy shadow-premium backdrop-blur-xl">
                      Free towing included
                    </div>
                  </div>

                  <div className={`px-2 py-3 lg:px-8 ${isReversed ? 'lg:[direction:ltr]' : ''}`}>
                    <p className="mb-4 inline-flex rounded-full bg-brand-sky px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
                      {service.title}
                    </p>
                    <h3 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">We make selling {service.title.toLowerCase()} effortless</h3>
                    <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">{service.description}</p>

                    <div className="mt-7 flex flex-wrap gap-4">
                      <a
                        href={SITE.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-premium transition hover:scale-[1.02]"
                      >
                        Call Now
                        <FiArrowRight />
                      </a>
                      {servicePages[index] && (
                        <RouterLink to={`/${servicePages[index].slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-blue hover:text-brand-blue">
                          {servicePages[index].name} details
                        </RouterLink>
                      )}
                      <Link
                        to="contact"
                        smooth
                        duration={700}
                        offset={-88}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green/10 px-6 py-3 text-sm font-semibold text-brand-green transition hover:bg-brand-green hover:text-white"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}