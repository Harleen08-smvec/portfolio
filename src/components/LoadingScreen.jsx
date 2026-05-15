/* ============================================
   Animated Loading Screen
   Shown on initial page load
   ============================================ */
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-900"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-mesh opacity-50" />

      {/* Loader */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Animated rings */}
        <div className="relative">
          <motion.div
            className="w-16 h-16 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#8b5cf6', borderRightColor: '#06b6d4' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border-2 border-transparent"
            style={{ borderBottomColor: '#f472b6', borderLeftColor: '#8b5cf6' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-accent-primary" />
          </div>
        </div>

        {/* Name */}
        <motion.div className="text-center">
          <h2
            className="text-xl font-semibold tracking-wide"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="gradient-text">Harleen Kaur</span>
          </h2>
          <motion.p
            className="text-text-muted text-sm mt-2 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Loading Portfolio
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
