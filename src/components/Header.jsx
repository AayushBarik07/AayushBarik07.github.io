import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', id: '#home' },
  { label: 'Skills', id: '#skills' },
  { label: 'About Me', id: '#about' },
  { label: 'Projects', id: '#projects' },
  { label: 'Certifications', id: '#certifications' },
  { label: 'Experience', id: '#experience' },
  { label: 'Contact', id: '#contact' }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBlueSection, setIsBlueSection] = useState(false);

  // Close menu with Esc
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
  }, [isOpen]);

  // Determine section color to swap the logo dot color
  useEffect(() => {
    const handleScroll = () => {
      // Find which section is currently mostly in view
      const sections = ['home', 'skills', 'about', 'projects', 'certifications', 'experience', 'contact'];
      let currentBlue = false;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If top is above middle of screen and bottom is below middle
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentBlue = (s === 'skills' || s === 'projects' || s === 'experience' || s === 'contact');
            break;
          }
        }
      }
      setIsBlueSection(currentBlue);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex items-start justify-between pointer-events-none mix-blend-normal">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          className="pointer-events-auto text-2xl md:text-3xl font-black tracking-tight text-[var(--near-black)] bg-white/80 backdrop-blur-sm px-2 rounded-lg"
        >
          AAYUSH<span className="transition-colors duration-300" style={{ color: isBlueSection ? '#0A39F5' : '#0A39F5' }}>.</span>
        </a>

        {/* Hamburger Icon */}
        <button 
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto flex flex-col gap-[6px] p-2 hover:opacity-70 transition-opacity bg-[var(--off-white)]/80 backdrop-blur-sm rounded-lg cursor-pointer"
          aria-label="Open menu"
        >
          <span className="w-8 h-[2px] bg-[var(--near-black)]"></span>
          <span className="w-8 h-[2px] bg-[var(--near-black)]"></span>
          <span className="w-8 h-[2px] bg-[var(--near-black)]"></span>
        </button>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--electric-blue)] flex flex-col p-6 md:p-10"
          >
            <div className="flex justify-between items-start w-full">
              <span className="text-2xl md:text-3xl font-black tracking-tight text-white">
                AAYUSH<span className="text-white/50">.</span>
              </span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white text-4xl leading-none font-light hover:rotate-90 transition-transform p-2"
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center items-center gap-4 md:gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.id}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[var(--font-display)] font-black uppercase text-white hover:text-white/70 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
