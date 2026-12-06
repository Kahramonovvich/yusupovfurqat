import React from 'react';
import { motion } from 'framer-motion';
import { subTechno, technologies } from '../utilits/constants';

function SkillBar({ tech, index }) {
  return (
    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="mb-7">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-white font-medium text-sm">{tech.title}</span>
        <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'rgba(14,230,183,0.1)', color: '#0EE6B7', border: '1px solid rgba(14,230,183,0.2)' }}>{tech.subtitle}</span>
      </div>
      <div className="rounded-full overflow-hidden" style={{ height: '6px', background: 'rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ width: 0 }} whileInView={{ width: tech.width }} viewport={{ once: true }} transition={{ delay: index * 0.1 + 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #0EE6B7, #7000FF)' }} />
      </div>
    </motion.div>
  );
}

function TechPill({ tech, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.06, borderColor: 'rgba(14,230,183,0.4)', color: '#fff', transition: { duration: 0.2 } }}
      className="px-4 py-3 rounded-xl text-sm font-medium text-center cursor-default"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.55)' }}
    >
      {tech.title}
    </motion.div>
  );
}

function TechIconCard({ icon, label, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0, transition: { delay: index * 0.07, duration: 0.5 } }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.05, transition: { duration: 0.15 } }}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl cursor-default"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', minWidth: '70px' }}
    >
      <span className="flex items-center justify-center" style={{ height: 32 }}>{icon}</span>
      <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</span>
    </motion.div>
  );
}

// invert: logo is black, flip it to white for the dark background
const logo = (file, invert) => <img src={`/icons/${file}.svg`} alt="" width="28" height="28" loading="lazy" style={{ width: 28, height: 28, filter: invert ? 'invert(1)' : undefined }} />;
const techIcons = [
  { icon: logo('react'), label: 'React' },
  { icon: logo('nextjs', true), label: 'Next.js' },
  { icon: logo('javascript'), label: 'JavaScript' },
  { icon: logo('tailwind'), label: 'Tailwind' },
  { icon: logo('mui'), label: 'MUI' },
  { icon: logo('framer', true), label: 'Framer' },
  { icon: logo('github', true), label: 'GitHub' },
  { icon: logo('figma'), label: 'Figma' },
];

export default function Technologies() {
  return (
    <section id="technologies" className="relative py-24">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="mb-14">
          <span className="text-sm font-medium tracking-[0.2em] uppercase block mb-3" style={{ color: '#0EE6B7', fontFamily: '"Fira Code", monospace' }}>{'// expertise'}</span>
          <h2 className="text-white font-extrabold" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>Technologies &amp; Skills</h2>
        </motion.div>
        <div className="section-divider mb-14" />
        <motion.div className="flex flex-wrap gap-3 mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          {techIcons.map((tech, i) => (
            <TechIconCard key={tech.label} icon={tech.icon} label={tech.label} index={i} />
          ))}
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] mb-8" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: '"Fira Code", monospace' }}>Core Proficiency</h3>
            {technologies.map((tech, i) => <SkillBar key={tech.id} tech={tech} index={i} />)}
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] mb-8" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: '"Fira Code", monospace' }}>Tools &amp; Additional</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {subTechno.map((tech, i) => <TechPill key={tech.title} tech={tech} index={i} />)}
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.6 }} className="mt-8 p-5 rounded-2xl" style={{ background: 'rgba(112,0,255,0.07)', border: '1px solid rgba(112,0,255,0.2)' }}>
              <div className="flex items-center gap-2 mb-2">
                <motion.div className="w-2 h-2 rounded-full" style={{ background: '#7000FF' }} animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'rgba(112,0,255,0.8)' }}>Currently exploring</span>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>TypeScript &middot; Node.js &middot; GraphQL &middot; AWS</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
