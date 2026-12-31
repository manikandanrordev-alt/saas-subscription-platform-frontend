import { motion, useReducedMotion } from 'motion/react';

export function PageReveal({ children, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.32, ease: [0.2, 0.75, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BentoCard({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduce ? 0 : delay, duration: reduce ? 0.01 : 0.35, ease: [0.2, 0.75, 0.25, 1] }}
      whileHover={reduce ? undefined : { y: -2, transition: { duration: 0.18 } }}
      className={`rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] transition-shadow hover:shadow-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}
