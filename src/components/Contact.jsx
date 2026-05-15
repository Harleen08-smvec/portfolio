/* ============================================
   Contact Section
   Interactive form with social links
   ============================================ */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiMail, FiPhone, FiMapPin, FiCheck } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionWrapper, { SectionTitle } from './SectionWrapper';
import { personalInfo } from '../data/resume';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, connect to a backend service like Formspree, EmailJS, etc.
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactDetails = [
    { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: FiMapPin, label: 'Location', value: 'Puducherry, India', href: null },
  ];

  const socialLinks = [
    { icon: FaGithub, label: 'GitHub', href: personalInfo.github, color: 'hover:text-white' },
    { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.linkedin, color: 'hover:text-blue-400' },
    { icon: FiMail, label: 'Email', href: `mailto:${personalInfo.email}`, color: 'hover:text-accent-primary' },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionTitle title="Get In Touch" subtitle="// let's connect" />

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3
            className="text-2xl font-bold text-text-primary mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Let&apos;s build something{' '}
            <span className="gradient-text">amazing</span> together.
          </h3>
          <p className="text-text-secondary text-base mb-8 leading-relaxed">
            I&apos;m always open to discussing new projects, creative ideas, internship opportunities,
            or collaborations in AI and software development. Feel free to reach out!
          </p>

          {/* Contact Details */}
          <div className="space-y-4 mb-8">
            {contactDetails.map((detail, i) => (
              <motion.div
                key={detail.label}
                className="flex items-center gap-4 group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:glow-purple transition-all duration-300">
                  <detail.icon className="text-accent-primary" size={18} />
                </div>
                <div>
                  <p className="text-text-muted text-xs">{detail.label}</p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="text-text-primary text-sm font-medium hover:text-accent-primary transition-colors"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-text-primary text-sm font-medium">{detail.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-11 h-11 rounded-xl glass flex items-center justify-center text-text-secondary ${social.color} hover:-translate-y-1 transition-all duration-300`}
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-5">
            {/* Name */}
            <div className="relative">
              <label
                htmlFor="contact-name"
                className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'name' || formData.name
                    ? 'top-1 text-[10px] text-accent-primary'
                    : 'top-3.5 text-sm text-text-muted'
                }`}
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused('')}
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 pt-5 pb-2 text-text-primary text-sm transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label
                htmlFor="contact-email"
                className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'email' || formData.email
                    ? 'top-1 text-[10px] text-accent-primary'
                    : 'top-3.5 text-sm text-text-muted'
                }`}
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused('')}
                required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 pt-5 pb-2 text-text-primary text-sm transition-all duration-300"
              />
            </div>

            {/* Message */}
            <div className="relative">
              <label
                htmlFor="contact-message"
                className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                  focused === 'message' || formData.message
                    ? 'top-1 text-[10px] text-accent-primary'
                    : 'top-3.5 text-sm text-text-muted'
                }`}
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused('')}
                required
                rows={4}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 pt-5 pb-2 text-text-primary text-sm transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500/10 text-green-400 font-medium text-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <FiCheck size={18} />
                  Message Sent Successfully!
                </motion.div>
              ) : (
                <motion.button
                  key="submit"
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiSend size={16} />
                  Send Message
                </motion.button>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
