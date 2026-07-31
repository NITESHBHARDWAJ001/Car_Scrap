import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { animateScroll } from 'react-scroll';
import { FiChevronUp } from 'react-icons/fi';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2 }}
          onClick={() => animateScroll.scrollToTop({ duration: 700, smooth: true })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-white shadow-premium"
        >
          <FiChevronUp className="text-2xl" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}