import React, { useState, useEffect } from 'react';
import './Nav.css';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { navMenu, social } from '../utilits/constants';
import { motion, AnimatePresence } from 'framer-motion';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setIsOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled ? 'rgba(7, 10, 15, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
          transition: 'all 0.4s ease',
          padding: scrolled ? '12px 0' : '20px 0',
        }}
      >
        <div className="container mx-auto px-6 md:px-16 flex justify-between items-center">
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white font-bold text-lg md:text-xl z-20 select-none"
            style={{ fontFamily: '"Fira Code", monospace' }}
          >
            <span style={{ color: '#0EE6B7' }}>&lt;</span>
            Furqat
            <span style={{ color: '#0EE6B7' }}> /&gt;</span>
          </motion.a>

          <ul className="hidden md:flex items-center gap-8">
            {navMenu.map((menu, i) => (
              <motion.li
                key={menu.linkName}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
              >
                <AnchorLink
                  href={menu.slug}
                  className="nav-link-underline text-white/60 hover:text-white text-sm font-medium transition-colors duration-300"
                >
                  {menu.linkName}
                </AnchorLink>
              </motion.li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            {social.filter((s) => !s.download && !s.footerOnly).map((icon, i) => (
              <motion.a
                key={icon.title}
                href={icon.slug}
                target="_blank"
                rel="noreferrer"
                aria-label={icon.title}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white/50"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                whileHover={{ scale: 1.1, y: -2, borderColor: 'rgba(14,230,183,0.5)', color: '#0EE6B7', transition: { duration: 0.15 } }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5 + i * 0.08 } }}
              >
                {icon.icon}
              </motion.a>
            ))}
            <motion.a
              href={social.find((s) => s.download)?.slug || '#'}
              download={social.find((s) => s.download)?.download}
              className="ml-2 px-5 py-2 rounded-xl text-[#070A0F] text-sm font-semibold"
              style={{ background: '#0EE6B7' }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(14,230,183,0.5)', transition: { duration: 0.15 } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.75 } }}
            >
              Resume
            </motion.a>
          </div>

          <motion.button
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 z-50"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle navigation"
          >
            <motion.span
              className="block w-6 h-[2px] bg-white origin-center"
              animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-6 h-[2px] bg-white"
              animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-6 h-[2px] bg-white origin-center"
              animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(7,10,15,0.97)', backdropFilter: 'blur(20px)' }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center h-full gap-2"
              onClick={e => e.stopPropagation()}
            >
              {navMenu.map((menu, i) => (
                <motion.div
                  key={menu.linkName}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <AnchorLink
                    href={menu.slug}
                    onClick={() => setIsOpen(false)}
                    className="block text-3xl font-bold text-white/80 hover:text-white px-8 py-3 text-center transition-colors duration-200"
                  >
                    {menu.linkName}
                  </AnchorLink>
                </motion.div>
              ))}
              <motion.div
                className="flex gap-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {social.map((icon) => (
                  <a
                    key={icon.title}
                    href={icon.slug}
                    target="_blank"
                    rel="noreferrer"
                    download={icon.download}
                    aria-label={icon.title}
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    {icon.icon}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
