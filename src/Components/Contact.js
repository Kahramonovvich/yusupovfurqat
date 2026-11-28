import React from 'react';
import './Contact.css';
import { motion } from 'framer-motion';
import { social } from '../utilits/constants';

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute pointer-events-none" style={{ bottom: '-20%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(112,0,255,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="container mx-auto px-6 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="mb-14">
          <span className="text-sm font-medium tracking-[0.2em] uppercase block mb-3" style={{ color: '#0EE6B7', fontFamily: '"Fira Code", monospace' }}>{'// get in touch'}</span>
          <h2 className="text-white font-extrabold" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>Let's Work Together</h2>
        </motion.div>
        <div className="section-divider mb-14" />
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div variants={itemVariants}>
            <div className="rounded-2xl p-8 h-full flex flex-col justify-between" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div>
                <p className="text-lg mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Have a project in mind? Looking for a developer to bring your ideas to life?
                  I'm available for freelance work and open to full-time opportunities.
                </p>
                <div className="flex items-center gap-3 mb-8">
                  <motion.div className="w-2.5 h-2.5 rounded-full" style={{ background: '#0EE6B7' }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
                  <span className="text-sm font-medium" style={{ color: '#0EE6B7' }}>Available for new projects</span>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: '"Fira Code", monospace' }}>Call me</p>
                <motion.a href="tel:+998932767478" className="font-extrabold block" style={{ fontSize: 'clamp(22px, 3.5vw, 40px)', background: 'linear-gradient(135deg, #0EE6B7 0%, #7000FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} whileHover={{ scale: 1.03 }}>
                  +998 93 276 74 78
                </motion.a>
              </div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="rounded-2xl p-8 h-full" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: '"Fira Code", monospace' }}>Find me on</p>
              <div className="grid grid-cols-2 gap-3">
                {social.map((item, i) => (
                  <motion.a
                    key={item.title}
                    href={item.slug}
                    target="_blank"
                    rel="noreferrer"
                    download={item.download}
                    className="flex items-center gap-3 p-4 rounded-xl transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                    whileHover={{ y: -3, borderColor: 'rgba(14,230,183,0.35)', color: '#fff', background: 'rgba(14,230,183,0.05)' }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                    aria-label={item.title}
                  >
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="font-medium text-sm">{item.title}</span>
                  </motion.a>
                ))}
              </div>
              <div className="mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Prefer email?</p>
                <a href="mailto:furqaty263@gmail.com" className="text-sm font-medium mt-1 block transition-colors duration-200" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  furqaty263@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }} className="mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <span className="text-sm font-bold" style={{ fontFamily: '"Fira Code", monospace', color: 'rgba(255,255,255,0.4)' }}>
            <span style={{ color: '#0EE6B7' }}>&lt;</span>Furqat<span style={{ color: '#0EE6B7' }}> /&gt;</span>
          </span>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>© 2026 Yusupov Furqat · All rights reserved</p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>Built with React &amp; Framer Motion</p>
        </motion.div>
      </div>
    </section>
  );
}
