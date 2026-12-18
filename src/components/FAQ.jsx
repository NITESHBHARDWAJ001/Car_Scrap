import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { faqs } from '../data/siteContent';

// Rendered into the static HTML so crawlers see the FAQPage schema without running JavaScript.
const faqSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <AnimatedSection id="faq" className="bg-slate-50" direction="up">
      {() => (
        <div className="section-shell">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
          <SectionHeading
            eyebrow="FAQ"
            title="Answers to the questions buyers ask most often"
            description="An accordion format keeps the section compact on mobile while still giving enough detail to remove hesitation."
          />

          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = index === openIndex;

              return (
                <motion.div
                  key={faq.question}
                  layout
                  className="premium-card overflow-hidden rounded-[1.4rem] border border-slate-200"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-slate-950 sm:text-lg">{faq.question}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.22 }} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky text-brand-blue">
                      <FiChevronDown />
                    </motion.span>
                  </button>

                  {/* Answers stay in the DOM (collapsed with CSS) so crawlers can read every one. */}
                  <div
                    className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden px-5 sm:px-7">
                      <p className="max-w-3xl pb-5 text-sm leading-7 text-slate-600 sm:text-base">{faq.answer}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}