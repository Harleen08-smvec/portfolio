/* ============================================
   Achievements & Activities Section
   Spotlight cards and animated counters
   ============================================ */
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiUsers, FiBookOpen, FiTarget, FiTrendingUp } from 'react-icons/fi';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { achievements } from '../data/resume';

const iconMap = {
  Trophy: FiAward,
  Medal: FiAward,
  Star: FiStar,
  Award: FiTarget,
  Users: FiUsers,
  BookOpen: FiBookOpen,
};

const Achievements = () => {
  return (
    <SectionWrapper id="achievements">
      <SectionTitle title="Achievements & Activities" subtitle="// milestones" />

      {/* Counter Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
        {[
          { value: '2', label: 'Hackathon Wins', icon: FiAward },
          { value: '5+', label: 'Hackathons', icon: FiUsers },
          { value: '3+', label: 'AI Projects', icon: FiTrendingUp },
          { value: '2', label: 'Internships', icon: FiTarget },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="glass rounded-2xl p-5 text-center group hover:bg-white/[0.04] transition-all duration-500"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -3 }}
          >
            <stat.icon className="text-accent-primary mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" size={24} />
            <div
              className="text-3xl md:text-4xl font-bold gradient-text mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {stat.value}
            </div>
            <p className="text-text-muted text-xs font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Achievement Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((item, i) => {
          const Icon = iconMap[item.icon] || FiStar;

          return (
            <motion.div
              key={item.title}
              className={`glass rounded-2xl p-6 group hover:bg-white/[0.04] transition-all duration-500 ${
                item.highlight ? 'ring-1 ring-accent-primary/20' : ''
              }`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                  item.highlight
                    ? 'bg-gradient-to-br from-yellow-500/20 to-amber-600/10'
                    : 'bg-gradient-to-br from-accent-primary/15 to-accent-secondary/10'
                } group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={item.highlight ? 'text-yellow-400' : 'text-accent-primary'} size={20} />
                </div>
                <div>
                  <h3
                    className="text-text-primary font-semibold text-sm mb-1.5 leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed">
                    {item.description}
                  </p>
                  {item.highlight && (
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                      ★ HIGHLIGHT
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Achievements;
