import React, { useState } from 'react';
import './Projects.css';
import { motion } from 'framer-motion';
import { projects } from '../utilits/constants';

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden flex flex-col"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: hovered ? '1px solid rgba(14,230,183,0.2)' : '1px solid rgba(255,255,255,0.07)',
        transition: 'border-color 0.3s ease',
        boxShadow: hovered ? '0 0 40px rgba(14,230,183,0.05)' : '0 4px 20px rgba(0,0,0,0.2)',
      }}
    >
      <div className="relative overflow-hidden" style={{ height: '220px' }}>
        {project.image ? (
          <motion.img
            src={project.image}
            alt={project.linkName}
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white font-extrabold" style={{ fontSize: '32px', background: 'linear-gradient(135deg, rgba(14,230,183,0.18) 0%, rgba(112,0,255,0.25) 100%)' }}>
            {project.linkName}
          </div>
        )}
        <div className="absolute inset-0" style={{ background: hovered ? 'linear-gradient(to bottom, rgba(7,10,15,0.2) 0%, rgba(7,10,15,0.75) 100%)' : 'linear-gradient(to bottom, rgba(7,10,15,0.1) 0%, rgba(7,10,15,0.85) 100%)', transition: 'background 0.4s ease' }} />
        <div className="absolute top-4 left-4">
          <span className="text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5" style={project.offline ? { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' } : { background: 'rgba(14,230,183,0.12)', color: '#0EE6B7', border: '1px solid rgba(14,230,183,0.25)', backdropFilter: 'blur(8px)' }}>
            {!project.offline && <motion.span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: '#0EE6B7' }} animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />}
            {project.offline ? 'Screenshot' : 'Live'}
          </span>
        </div>
        <div className="absolute top-4 right-4 font-black select-none" style={{ color: 'rgba(255,255,255,0.15)', fontSize: '36px', lineHeight: 1 }}>
          {String(index + 1).padStart(2, '0')}
        </div>
        {project.slug && <motion.a
          href={project.slug}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: 'rgba(14,230,183,0.15)', border: '1px solid rgba(14,230,183,0.3)', backdropFilter: 'blur(8px)' }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
          whileHover={{ background: 'rgba(14,230,183,0.3)', scale: 1.1 }}
          aria-label={"Open " + project.linkName}
        >
          <ExternalIcon />
        </motion.a>}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-bold text-xl mb-2">{project.linkName}</h3>
        <p className="text-sm leading-relaxed mb-4 flex-1 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>{project.description}</p>
        {project.tech && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-medium" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.06)' }}>{t}</span>
            ))}
          </div>
        )}
        {project.slug ? (
          <motion.a href={project.slug} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold w-fit" style={{ color: '#0EE6B7' }} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
            View Project <ArrowIcon />
          </motion.a>
        ) : (
          <span className="text-sm w-fit" style={{ color: 'rgba(255,255,255,0.4)' }}>Demo is offline right now, available on request</span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="mb-14">
          <span className="text-sm font-medium tracking-[0.2em] uppercase block mb-3" style={{ color: '#0EE6B7', fontFamily: '"Fira Code", monospace' }}>{'// my work'}</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-white font-extrabold" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>Featured Projects</h2>
            <p className="text-sm max-w-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>A selection of projects I have built with care and precision.</p>
          </div>
        </motion.div>
        <div className="section-divider mb-14" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
