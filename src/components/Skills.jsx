import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';
import SkillPhysicsCanvas from './SkillPhysicsCanvas';
import { profiles } from '../data/skillsData';

export default function Skills() {
  const handleScrollToHome = () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  const handleScrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="skills" className="relative w-full min-h-screen bg-texture-blue pt-24 overflow-hidden">
      
      {/* Top Controls */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-3 relative z-10 w-full max-w-[1400px] mx-auto px-6 mb-16"
      >
        <div className="px-6 py-1.5 rounded-full border border-white text-white text-[10px] font-bold tracking-widest uppercase bg-[var(--electric-blue)]">
          02 / SKILLS
        </div>
        <button 
          onClick={handleScrollToHome}
          className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-white text-[var(--near-black)] rounded-full border border-[var(--near-black)] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-gray-100 transition-colors mt-4"
        >
          <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
          <span>Back to Intro</span>
        </button>
      </motion.div>

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Heading Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8"
        >
          <div className="relative z-10">
            <h2 className="font-[var(--font-display)] font-black text-[clamp(3.5rem,6vw,7.5rem)] text-white leading-[0.85] tracking-tighter uppercase m-0 drop-shadow-sm">
              SKILLS & TOOLS
            </h2>
            <div className="font-[var(--font-serif)] italic text-2xl md:text-3xl text-white font-normal mt-1">
              what I build with
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end text-right max-w-[320px]">
            <p className="text-white/80 font-[var(--font-sans)] text-sm leading-relaxed mb-6">
              A practical stack for building<br/>
              responsive interfaces, reliable APIs<br/>
              and AI-powered products.
            </p>
          </div>
        </motion.div>

        {/* Physics Canvas Area replacing the static rows */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full relative mt-10 md:mt-0"
        >
          <SkillPhysicsCanvas />
        </motion.div>

      </div>

      {/* Coding Profiles Section */}
      <div className="w-full relative z-10 bg-[#041243] border-t border-white/20 pt-20 pb-16 px-6 md:px-12 mt-12 md:mt-24">
        
        {/* Scroll to Profiles Button (Overlaps boundary) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div 
            onClick={handleScrollToAbout}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-white text-[var(--electric-blue)] rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:scale-105 hover:shadow-[0_10px_20px_rgba(255,255,255,0.15)] transition-all duration-300"
          >
            <span>Scroll to About</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </div>
        </div>

        <div className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <h3 className="font-[var(--font-display)] font-black text-5xl md:text-6xl lg:text-7xl text-white leading-[0.85] tracking-tighter m-0">
              CODING PROFILES
            </h3>
            <div className="font-[var(--font-serif)] italic text-3xl md:text-4xl lg:text-5xl text-white mt-1">
              practice. solve. improve.
            </div>
          </motion.div>

          <div className="flex flex-wrap md:flex-nowrap gap-4 lg:gap-6 pb-6">
            {profiles.map((profile, i) => (
              <motion.a 
                key={profile.name}
                href={profile.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.1 * i, type: "spring", stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`flex flex-col items-center justify-center w-32 h-36 md:w-36 md:h-40 bg-white rounded-2xl md:rounded-[24px] shadow-xl text-[var(--near-black)] ${profile.rotate} transition-all cursor-pointer no-underline`}
              >
                <profile.icon className="text-4xl md:text-5xl mb-3" />
                <span className="font-[var(--font-sans)] font-bold text-xs md:text-sm">{profile.name}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
