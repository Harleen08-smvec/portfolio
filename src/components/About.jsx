/* ============================================
   About Section
   Professional summary with highlight cards
   ============================================ */
import { motion } from 'framer-motion';
import { FiCpu, FiCode, FiAward, FiZap } from 'react-icons/fi';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { aboutSummary, aboutHighlights } from '../data/resume';

const iconMap = {
  Brain: FiCpu,
  Code: FiCode,
  Trophy: FiAward,
  Rocket: FiZap,
};

const colorMap = {
  Brain: { gradient: 'from-purple-500/20 to-purple-600/5', text: 'text-purple-400', glow: 'glow-purple' },
  Code: { gradient: 'from-cyan-500/20 to-cyan-600/5', text: 'text-cyan-400', glow: 'glow-cyan' },
  Trophy: { gradient: 'from-yellow-500/20 to-yellow-600/5', text: 'text-yellow-400', glow: '' },
  Rocket: { gradient: 'from-pink-500/20 to-pink-600/5', text: 'text-pink-400', glow: 'glow-pink' },
};

const About = () => {
  return (
    <SectionWrapper id="about">
      <SectionTitle title="About Me" subtitle="// who am i" />

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Summary Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass rounded-2xl p-8">
            <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-6">
              {aboutSummary}
            </p>
            <div className="flex flex-wrap gap-3">
              {['Python', 'Java', 'OpenCV', 'FastAPI', 'Machine Learning', 'Generative AI'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { value: '8.86', label: 'CGPA' },
              { value: '3+', label: 'Projects' },
              { value: '2+', label: 'Hackathon Wins' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="text-2xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </div>
                <div className="text-text-muted text-xs mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {aboutHighlights.map((item, i) => {
            const Icon = iconMap[item.icon] || FiZap;
            const colors = colorMap[item.icon] || colorMap.Rocket;

            return (
              <motion.div
                key={item.title}
                className={`glass rounded-2xl p-6 group hover:bg-white/[0.04] transition-all duration-500 cursor-default`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`${colors.text}`} size={22} />
                </div>
                <h3 className="text-text-primary font-semibold text-base mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {item.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
