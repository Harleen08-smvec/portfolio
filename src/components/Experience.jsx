/* ============================================
   Experience & Education Section
   Animated timeline with cards
   ============================================ */
import { motion } from 'framer-motion';
import { FiBookOpen, FiBriefcase, FiAward, FiCalendar } from 'react-icons/fi';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { education, internships } from '../data/resume';

/* Combine all timeline items and sort */
const timelineItems = [
  ...internships.map((item) => ({
    ...item,
    title: item.role,
    subtitle: item.company,
    icon: 'briefcase',
  })),
  ...education.map((item) => ({
    ...item,
    title: item.degree,
    subtitle: item.institution,
    description: item.details,
    icon: 'book',
  })),
];

const iconMap = {
  briefcase: FiBriefcase,
  book: FiBookOpen,
  award: FiAward,
};

const typeColors = {
  internship: {
    bg: 'from-cyan-500/20 to-cyan-600/5',
    text: 'text-cyan-400',
    border: 'border-cyan-500/30',
    label: 'Internship',
  },
  education: {
    bg: 'from-purple-500/20 to-purple-600/5',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
    label: 'Education',
  },
};

const Experience = () => {
  return (
    <SectionWrapper id="experience">
      <SectionTitle title="Experience & Education" subtitle="// my journey" />

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="timeline-line hidden md:block" />

        {timelineItems.map((item, i) => {
          const Icon = iconMap[item.icon] || FiBookOpen;
          const colors = typeColors[item.type] || typeColors.education;
          const isLeft = i % 2 === 0;

          return (
            <motion.div
              key={`${item.title}-${i}`}
              className={`relative flex items-center mb-8 md:mb-12 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Card */}
              <div className={`w-full md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-0' : 'md:pl-0'}`}>
                <motion.div
                  className="glass rounded-2xl p-6 group hover:bg-white/[0.04] transition-all duration-500"
                  whileHover={{ y: -3 }}
                >
                  {/* Type badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colors.text} ${colors.border} bg-white/[0.02]`}>
                      {colors.label}
                    </span>
                    <span className="flex items-center gap-1.5 text-text-muted text-xs">
                      <FiCalendar size={12} />
                      {item.period}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg font-bold text-text-primary mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className={`text-sm font-medium mb-3 ${colors.text}`}>
                    {item.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-text-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </div>

              {/* Timeline dot (desktop) */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass-strong items-center justify-center z-10">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
                  <Icon className={colors.text} size={14} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Experience;
