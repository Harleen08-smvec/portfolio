/* ============================================
   Projects Section
   Premium interactive project showcase cards
   ============================================ */
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiChevronRight } from 'react-icons/fi';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { projects } from '../data/resume';

const colorThemes = {
  purple: {
    gradient: 'from-purple-500/20 via-purple-600/5 to-transparent',
    border: 'hover:border-purple-500/30',
    tag: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    icon: 'text-purple-400',
    glow: '0 0 30px rgba(139, 92, 246, 0.15)',
  },
  cyan: {
    gradient: 'from-cyan-500/20 via-cyan-600/5 to-transparent',
    border: 'hover:border-cyan-500/30',
    tag: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: 'text-cyan-400',
    glow: '0 0 30px rgba(6, 182, 212, 0.15)',
  },
  pink: {
    gradient: 'from-pink-500/20 via-pink-600/5 to-transparent',
    border: 'hover:border-pink-500/30',
    tag: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    icon: 'text-pink-400',
    glow: '0 0 30px rgba(244, 114, 182, 0.15)',
  },
};

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <SectionTitle title="Featured Projects" subtitle="// what i've built" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => {
          const theme = colorThemes[project.color] || colorThemes.purple;

          return (
            <motion.div
              key={project.title}
              className={`glass rounded-2xl overflow-hidden group transition-all duration-500 ${theme.border}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{
                y: -6,
                boxShadow: theme.glow,
                transition: { duration: 0.3 },
              }}
            >
              {/* Top gradient banner */}
              <div className={`h-2 bg-gradient-to-r ${theme.gradient}`} />

              <div className="p-6">
                {/* Project number */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-text-muted text-xs font-medium tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    PROJECT {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-8 h-8 rounded-lg glass flex items-center justify-center ${theme.icon} hover:scale-110 transition-all duration-300`}
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <FiGithub size={16} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-8 h-8 rounded-lg glass flex items-center justify-center ${theme.icon} hover:scale-110 transition-all duration-300`}
                        aria-label={`${project.title} live demo`}
                      >
                        <FiExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & subtitle */}
                <h3
                  className="text-xl font-bold text-text-primary mb-1 group-hover:gradient-text transition-all duration-300"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm mb-4 font-medium">{project.subtitle}</p>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mb-5">
                  {project.features.slice(0, 3).map((feature) => (
                    <div key={feature} className="flex items-start gap-2 mb-1.5">
                      <FiChevronRight className={`${theme.icon} mt-0.5 flex-shrink-0`} size={14} />
                      <span className="text-text-muted text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border ${theme.tag}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
