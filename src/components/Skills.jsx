/* ============================================
   Skills Section
   Animated skill cards with progress bars
   Uses lucide-react icons for reliability
   ============================================ */
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code, Database, Cpu, Wrench, Brain, Eye, Layers,
  Terminal, Server, Zap, GitBranch, Box, Sparkles,
  Monitor, Braces, Globe
} from 'lucide-react';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { skills } from '../data/resume';

/* Map skill names to lucide icons */
const skillIcons = {
  Java: Braces,
  C: Terminal,
  SQL: Database,
  Python: Code,
  "Agentic AI": Brain,
  "Generative AI": Sparkles,
  MCP: Layers,
  "Groq API": Zap,
  "Computer Vision": Eye,
  "Machine Learning": Cpu,
  FastAPI: Server,
  Streamlit: Monitor,
  "API Design": Globe,
  OpenCV: Eye,
  "Google Colab": Box,
  "VS Code": Code,
  Cursor: Monitor,
  Antigravity: Sparkles,
  "Git & GitHub": GitBranch,
};

/* Category icons and colors */
const categoryMeta = {
  "Programming Languages": { icon: Code, color: 'from-purple-500 to-violet-600' },
  "AI & Machine Learning": { icon: Cpu, color: 'from-cyan-500 to-blue-600' },
  "Frameworks & Tools": { icon: Layers, color: 'from-pink-500 to-rose-600' },
  "Development Tools": { icon: Wrench, color: 'from-emerald-500 to-teal-600' },
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(Object.keys(skills)[0]);
  const categories = Object.keys(skills);

  return (
    <SectionWrapper id="skills">
      <SectionTitle title="Skills & Expertise" subtitle="// what i know" />

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => {
          const meta = categoryMeta[cat] || { icon: Database, color: 'from-gray-500 to-gray-600' };
          const CatIcon = meta.icon;
          const isActive = activeCategory === cat;

          return (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'glass-strong text-accent-primary glow-purple'
                  : 'glass text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <CatIcon size={16} />
              <span className="hidden sm:inline">{cat}</span>
              <span className="sm:hidden">{cat.split(' ')[0]}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Skill Cards Grid */}
      <motion.div
        key={activeCategory}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {skills[activeCategory]?.map((skill, i) => {
          const IconComp = skillIcons[skill.name] || Code;

          return (
            <motion.div
              key={skill.name}
              className="glass rounded-2xl p-5 group hover:bg-white/[0.04] transition-all duration-500 cursor-default"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {/* Icon and name */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary/15 to-accent-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <IconComp className="text-accent-primary" size={20} />
                </div>
                <div>
                  <h4 className="text-text-primary font-semibold text-sm">{skill.name}</h4>
                  <p className="text-text-muted text-xs">{skill.level}%</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="skill-bar-bg">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.05, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
};

export default Skills;
