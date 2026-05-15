/* ============================================
   Hero Section
   Full-screen landing with typing animation
   ============================================ */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail, FiArrowDown } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/resume';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation effect
  useEffect(() => {
    const currentText = personalInfo.typingTexts[textIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(currentText.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setTypedText(currentText.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % personalInfo.typingTexts.length);
        }
      }
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  const handleScrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background mesh gradient */}
      <div className="absolute inset-0 bg-mesh" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
           style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
           style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Greeting */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-text-secondary text-sm font-medium">Available for Opportunities</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text text-glow">{personalInfo.name}</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              className="text-xl sm:text-2xl md:text-3xl font-medium text-text-secondary mb-6 h-10"
              style={{ fontFamily: 'var(--font-display)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span>{typedText}</span>
              <span className="typing-cursor" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="text-text-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <button
                className="btn-primary flex items-center gap-2"
                onClick={() => handleScrollTo('contact')}
              >
                <FiMail size={18} />
                Contact Me
              </button>
              <button
                className="btn-outline flex items-center gap-2"
                onClick={() => handleScrollTo('projects')}
              >
                View Projects
              </button>
              <a
                href="#"
                className="btn-outline flex items-center gap-2"
                onClick={(e) => e.preventDefault()}
              >
                <FiDownload size={18} />
                Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-accent-primary hover:glow-purple transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-accent-secondary hover:glow-cyan transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-yellow-400 transition-all duration-300 hover:-translate-y-1"
                aria-label="LeetCode"
              >
                <span className="font-bold text-sm" style={{ fontFamily: 'var(--font-mono)' }}>LC</span>
              </a>
            </motion.div>
          </div>

          {/* Right - Avatar / Profile Image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 rounded-full opacity-30 blur-xl"
                   style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }} />

              {/* Profile image container */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2"
                   style={{ borderColor: 'rgba(139, 92, 246, 0.3)' }}>
                {/* Placeholder avatar - replace with actual photo */}
                <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
                  <span className="text-6xl lg:text-7xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
                    HK
                  </span>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -right-2 top-6 glass rounded-xl px-3 py-2 text-xs font-medium text-accent-primary"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                🏆 SIH Winner
              </motion.div>
              <motion.div
                className="absolute -left-4 bottom-10 glass rounded-xl px-3 py-2 text-xs font-medium text-accent-secondary"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                💻 AI Developer
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <FiArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
