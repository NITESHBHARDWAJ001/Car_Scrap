import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '../utils/cn';

const variantsByDirection = {
  up: { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -28 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 28 }, visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } },
};

export default function AnimatedSection({
  id,
  children,
  className,
  direction = 'up',
  threshold = 0.16,
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold });
  const variants = variantsByDirection[direction] ?? variantsByDirection.up;

  return (
    <motion.section
      id={id}
      ref={ref}
      className={cn('section-pad overflow-hidden', className)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.12, delayChildren: 0.05 },
        },
      }}
    >
      {children({ variants })}
    </motion.section>
  );
}