import React, { useState, useEffect, useRef } from 'react';
import './About.css';
import { motion } from 'framer-motion';

function TypeWriter({ words, speed, deleteSpeed, pause }) {
  speed = speed || 90;
  deleteSpeed = deleteSpeed || 50;
  pause = pause || 2200;
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);
  useEffect(() => {
    const word = words[currentWordIdx];
    if (!isDeleting) {
      if (currentText.length < word.length) {
        timeoutRef.current = setTimeout(() => setCurrentText(word.slice(0, currentText.length + 1)), speed);
      } else {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      if (currentText.length > 0) {
        timeoutRef.current = setTimeout(() => setCurrentText(currentText.slice(0, -1)), deleteSpeed);
      } else {
        setIsDeleting(false);
        setCurrentWordIdx((prev) => (prev + 1) % words.length);
      }
    }
    return () => clearTimeout(timeoutRef.current);
  }, [currentText, isDeleting, currentWordIdx, words, speed, deleteSpeed, pause]);
  return React.createElement('span', null, currentText, React.createElement('span', { className: 'cursor' }));
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const codeVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.35 } },
};

export default function About() {
  const open = ' {';
  const close = '}';
  const stats = [
    { number: '10+', label: 'Projects' },
    { number: '3+', label: 'Years Exp.' },
    { number: '15+', label: 'Technologies' },
  ];
  const particles = [
    { left: '8%', top: '25%', size: 5, delay: 0, dur: 4 },
    { left: '85%', top: '15%', size: 3, delay: 1, dur: 5.5 },
    { left: '65%', top: '72%', size: 4, delay: 2, dur: 6 },
    { left: '20%', top: '80%', size: 3, delay: 0.7, dur: 4.5 },
    { left: '92%', top: '55%', size: 5, delay: 1.5, dur: 5 },
  ];
  return (
    <section id="about" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ width: p.size, height: p.size, left: p.left, top: p.top, background: 'rgba(14,230,183,0.45)', filter: 'blur(1px)' }}
          animate={{ y: [0, -28, 0], opacity: [0.3, 0.8, 0.3], scale: [1, 1.4, 1] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="container mx-auto px-6 md:px-16 w-full">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="md:w-1/2 w-full">
            <motion.div variants={itemVariants} className="mb-3">
              <span className="text-sm font-medium tracking-[0.2em] uppercase" style={{ color: '#0EE6B7', fontFamily: '"Fira Code", monospace' }}>
                {'// hello world'}
              </span>
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-white font-extrabold leading-tight mb-3" style={{ fontSize: 'clamp(36px, 5vw, 62px)' }}>
              I am{' '}
              <span style={{ background: 'linear-gradient(135deg, #0EE6B7 0%, #7000FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Furqat Yusupov
              </span>
            </motion.h1>
            <motion.div variants={itemVariants} className="font-bold mb-6" style={{ fontSize: 'clamp(18px, 2.8vw, 32px)', color: 'rgba(255,255,255,0.35)' }}>
              <TypeWriter words={['Frontend Developer', 'React Specialist', 'UI Engineer', 'Next.js Developer']} />
            </motion.div>
            <motion.p variants={itemVariants} className="text-base md:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Crafting modern, performant web experiences with React and Next.js.
              I turn complex problems into clean, elegant user interfaces.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
              <motion.a href="#projects" className="px-6 py-3 rounded-xl font-semibold text-[#070A0F] text-sm" style={{ background: '#0EE6B7' }} whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(14,230,183,0.5)' }} whileTap={{ scale: 0.96 }}>
                View Projects
              </motion.a>
              <motion.a href="#contact" className="px-6 py-3 rounded-xl font-medium text-white text-sm" style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.03)' }} whileHover={{ scale: 1.04, borderColor: 'rgba(14,230,183,0.5)', color: '#0EE6B7' }} whileTap={{ scale: 0.96 }}>
                Contact Me
              </motion.a>
            </motion.div>
            <motion.div variants={itemVariants} className="flex gap-8">
              {stats.map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}>
                  <div className="text-3xl font-extrabold" style={{ color: '#0EE6B7' }}>{stat.number}</div>
                  <div className="text-xs font-medium mt-1 uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={codeVariants} className="md:w-1/2 w-full">
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(13,17,23,0.85)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.07)', boxShadow: '0 30px 70px rgba(0,0,0,0.6), 0 0 80px rgba(112,0,255,0.07)' }}>
              <div className="flex items-center justify-between px-5 py-3" style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex gap-2">
                  <div className="mac-dot" style={{ background: '#FF5F56' }} />
                  <div className="mac-dot" style={{ background: '#FFBD2E' }} />
                  <div className="mac-dot" style={{ background: '#27C93F' }} />
                </div>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: '"Fira Code", monospace' }}>profile.js</span>
                <div className="w-16" />
              </div>
              <div className="p-6 md:p-8 leading-8 text-sm" style={{ fontFamily: '"Fira Code", monospace' }}>
                <div>
                  <span style={{ color: '#7000FF' }}>const</span>
                  <span style={{ color: '#0EE6B7' }}> furqat</span>
                  <span style={{ color: 'rgba(255,255,255,0.45)' }}> = {open}</span>
                </div>
                <div className="pl-5">
                  <div><span style={{ color: '#0EE6B7' }}>role</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: '#f1c40f' }}>"React Frontend Developer"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                  <div><span style={{ color: '#0EE6B7' }}>stack</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: 'rgba(255,255,255,0.45)' }}>[</span><span style={{ color: '#f1c40f' }}>"React"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>, </span><span style={{ color: '#f1c40f' }}>"Next.js"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>, </span><span style={{ color: '#f1c40f' }}>"JavaScript"</span><span style={{ color: 'rgba(255,255,255,0.45)' }}>]</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                  <div><span style={{ color: '#0EE6B7' }}>location</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: '#f1c40f' }}>"Tashkent, Uzbekistan"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                  <div><span style={{ color: '#0EE6B7' }}>available</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: '#0EE6B7' }}>true</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                </div>
                <div><span style={{ color: 'rgba(255,255,255,0.45)' }}>{close};</span></div>
                <div className="mt-4">
                  <span style={{ color: '#7000FF' }}>const</span>
                  <span style={{ color: '#0EE6B7' }}> education</span>
                  <span style={{ color: 'rgba(255,255,255,0.45)' }}> = {open}</span>
                </div>
                <div className="pl-5">
                  <div><span style={{ color: '#0EE6B7' }}>university</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: '#f1c40f' }}>"TTPU - CS Engineering"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                  <div><span style={{ color: '#0EE6B7' }}>bootcamp</span><span style={{ color: 'rgba(255,255,255,0.35)' }}>: </span><span style={{ color: '#f1c40f' }}>"FintechInnovationHub"</span><span style={{ color: 'rgba(255,255,255,0.25)' }}>,</span></div>
                </div>
                <div><span style={{ color: 'rgba(255,255,255,0.45)' }}>{close};</span></div>
                <div className="mt-5 flex items-center gap-2">
                  <motion.div className="w-2 h-2 rounded-full" style={{ background: '#0EE6B7' }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: '"Fira Code", monospace' }}>{'// open to opportunities'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="w-px h-12" style={{ background: 'linear-gradient(180deg, rgba(14,230,183,0.5), transparent)' }} />
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.25)', fontFamily: '"Fira Code", monospace' }}>scroll</span>
      </motion.div>
    </section>
  );
}
