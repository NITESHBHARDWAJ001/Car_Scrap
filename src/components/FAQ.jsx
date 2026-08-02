import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { faqs } from '../data/siteContent';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  // Keeps the FAQPage rich-result schema in sync with the visible FAQ content automatically.
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => document.head.removeChild(script);
  }, []);

  return (
    <AnimatedSection id="faq" className="bg-slate-50" direction="up">
      {() => (
        <div className="section-shell">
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
                  >
                    <span className="text-base font-semibold text-slate-950 sm:text-lg">{faq.question}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.22 }} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky text-brand-blue">
                      <FiChevronDown />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-5 pb-5 sm:px-7"
                      >
                        <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}