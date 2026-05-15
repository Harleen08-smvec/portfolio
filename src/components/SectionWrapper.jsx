/* ============================================
   Section Wrapper with Scroll-Triggered Reveal
   Reusable component for animated section entry
   ============================================ */
import { motion } from 'framer-motion';

const SectionWrapper = ({ id, children, className = '' }) => {
  return (
    <section id={id} className={`section-padding relative ${className}`}>
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
};

/* Section Title with gradient accent */
export const SectionTitle = ({ title, subtitle }) => (
  <div className="text-center mb-16">
    <motion.p
      className="text-accent-primary text-sm font-semibold tracking-widest uppercase mb-3"
      style={{ fontFamily: 'var(--font-mono)' }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {subtitle}
    </motion.p>
    <motion.h2
      className="text-3xl md:text-4xl lg:text-5xl font-bold"
      style={{ fontFamily: 'var(--font-display)' }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <span className="gradient-text">{title}</span>
    </motion.h2>
  </div>
);

export default SectionWrapper;
