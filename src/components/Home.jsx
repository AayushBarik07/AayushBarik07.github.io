import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import profileImage from '../assets/Profile(1).png';
import resumeFile from '../assets/Resume.pdf';

export default function Home() {
  const { scrollY } = useScroll();
  const yPortrait = useTransform(scrollY, [0, 800], [0, 100]);
  const yText = useTransform(scrollY, [0, 800], [0, -40]);

  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleScrollToSkills = () => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(resumeFile);
      if (!response.ok) throw new Error('Failed to fetch resume');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Resume_Aayush_Barik.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      window.open('/Resume_Aayush_Barik.pdf', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="home" className="relative w-full h-auto md:h-[100vh] min-h-[100svh] bg-[#EAE5DB] overflow-x-hidden flex flex-col justify-between">
      
      {/* Top Availability Pill */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute top-[120px] md:top-24 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="px-5 py-2 rounded-full border border-[var(--electric-blue)] bg-white/50 backdrop-blur-md">
          <span className="text-[var(--electric-blue)] text-[9px] md:text-[10px] font-bold tracking-[0.15em] uppercase text-center md:text-left block">
            Available For Opportunities
          </span>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="relative flex-1 w-full max-w-[1600px] mx-auto mt-32 md:mt-40 flex flex-col items-center justify-end">
        
        {/* Background Typography */}
        <motion.div 
          style={{ y: yText }}
          className="absolute top-[14%] md:top-[-6%] lg:top-[-2%] xl:top-[2%] left-0 w-full flex flex-col items-center z-10 pointer-events-none"
        >
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-[1200px] flex justify-center md:justify-start md:pl-[5%] lg:pl-[10%] xl:pl-[14%] mb-2 md:mb-8 z-20"
          >
            <span className="font-[var(--font-serif)] italic text-[40px] md:text-7xl lg:text-8xl text-[#090A0C]">
              I'm a
            </span>
          </motion.div>
          
          {/* Mobile Typography */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="md:hidden w-full flex flex-col items-center justify-center mb-4 z-30"
          >
            <h1 className="font-[var(--font-display)] font-black text-[13.5vw] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 whitespace-nowrap">
              FULL-STACK
            </h1>
            <h1 className="font-[var(--font-display)] font-black text-[13.5vw] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 whitespace-nowrap mt-2">
              DEVELOPER
            </h1>
          </motion.div>

          {/* Desktop Typography */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden md:flex w-full justify-between items-center px-4 lg:px-8 xl:px-12 2xl:px-16 max-w-[1600px] mx-auto"
          >
            <h1 className="font-[var(--font-display)] font-black text-[9vw] lg:text-[8rem] xl:text-[10rem] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 translate-x-40 lg:translate-x-48 xl:translate-x-56">
              FULL
            </h1>
            <h1 className="font-[var(--font-display)] font-black text-[9vw] lg:text-[8rem] xl:text-[10rem] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 -translate-x-16 lg:-translate-x-20 xl:-translate-x-28">
              STACK
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="hidden md:flex w-full justify-between items-center px-4 lg:px-8 xl:px-12 2xl:px-16 max-w-[1600px] mx-auto mt-[-1vw] lg:mt-[-1rem]"
          >
            <h1 className="font-[var(--font-display)] font-black text-[9vw] lg:text-[8rem] xl:text-[10rem] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 translate-x-28 lg:translate-x-36 xl:translate-x-44">
              DEVE
            </h1>
            <h1 className="font-[var(--font-display)] font-black text-[9vw] lg:text-[8rem] xl:text-[10rem] leading-[0.85] tracking-tighter text-[#063FF4] uppercase m-0 -translate-x-12 lg:-translate-x-16 xl:-translate-x-20">
              LOPER
            </h1>
          </motion.div>
        </motion.div>

        {/* Foreground Portrait */}
        <motion.div 
          style={{ y: yPortrait }}
          className="relative z-20 w-[80%] md:w-full max-w-[520px] lg:max-w-[760px] pointer-events-none flex justify-center items-end h-[62vh] lg:h-[78vh] mt-[240px] md:mt-0"
        >
          <img 
            src={profileImage} 
            alt="Aayush Barik" 
            className="w-full h-full object-contain object-top drop-shadow-2xl"
          />
        </motion.div>

      </div>

      {/* Left Text (Desktop) */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute bottom-6 md:bottom-10 left-6 md:left-12 hidden md:block max-w-[280px] z-30 pointer-events-none"
      >
        <div className="w-12 h-[2px] bg-[#090A0C] mb-4" />
        <p className="text-[9px] lg:text-[10px] font-bold font-[var(--font-sans)] uppercase tracking-[0.15em] leading-[1.8] text-[#090A0C]">
          Building scalable web products,<br/>
          AI-integrated systems, and<br/>
          reliable backends.
        </p>
      </motion.div>

      {/* Buttons (Desktop) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute bottom-16 md:bottom-24 left-1/2 -translate-x-1/2 hidden md:flex flex-row items-center gap-4 w-auto px-0 z-40 pointer-events-auto"
      >
        <button 
          onClick={handleScrollToProjects}
          className="group flex items-center justify-center gap-2 px-10 py-4 bg-[#063FF4] hover:bg-blue-700 text-white rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all shadow-xl cursor-pointer"
        >
          <span>View My Work</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <a 
          href={resumeFile}
          download="Resume_Aayush_Barik.pdf"
          onClick={handleDownloadResume}
          className="group flex items-center justify-center px-10 py-4 bg-transparent border-2 border-white/80 hover:bg-white hover:text-black text-white rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all no-underline cursor-pointer"
        >
          <span>Download Resume</span>
        </a>
      </motion.div>

      {/* Right Text (Desktop) */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute bottom-6 md:bottom-10 right-6 md:right-12 hidden md:block max-w-[220px] text-right z-30 pointer-events-none"
      >
        <p className="text-[11px] lg:text-xs font-[var(--font-sans)] text-[#090A0C] font-medium leading-relaxed">
          I turn complex ideas into responsive, production-ready digital experiences.
        </p>
      </motion.div>

      {/* Scroll to Skills Pill (Desktop) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 hidden md:block"
      >
        <button 
          onClick={handleScrollToSkills}
          className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#F4F1EB] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors"
        >
          <span>Scroll to Know more</span>
          <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
        </button>
      </motion.div>

      {/* MOBILE BOTTOM LAYOUT */}
      <div className="md:hidden relative w-full px-6 flex flex-col items-start gap-5 pb-12 z-30 mt-[-160px]">
        
        {/* Mobile Buttons */}
        <div className="w-full flex flex-col gap-3 z-40 pointer-events-auto">
          <button 
            onClick={handleScrollToProjects}
            className="w-full py-4 bg-[#063FF4] text-white rounded-full text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            VIEW MY WORK <ArrowRight className="w-4 h-4" />
          </button>
          <a 
            href={resumeFile}
            download="Resume_Aayush_Barik.pdf"
            onClick={handleDownloadResume}
            className="w-full py-4 bg-[#1A1A1A] text-white rounded-full text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center shadow-lg no-underline cursor-pointer"
          >
            DOWNLOAD RESUME
          </a>
        </div>
        
        {/* Mobile Scroll Pill */}
        <div className="w-full flex justify-center mt-2 mb-4 z-40 pointer-events-auto">
          <button 
            onClick={handleScrollToSkills}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#F4F1EB] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors"
          >
            <span>SCROLL TO KNOW ABOUT ME</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Text Blocks */}
        <div className="w-full flex flex-col gap-6 text-left relative z-40 pointer-events-none mt-2">
          <div className="flex flex-col gap-4">
            <div className="w-10 h-[2px] bg-[#090A0C]" />
            <p className="text-[10px] font-bold font-[var(--font-sans)] uppercase tracking-[0.15em] leading-[1.8] text-[#090A0C]">
              Building scalable web products,<br/>
              AI-integrated systems, and<br/>
              reliable backends.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="w-10 h-[2px] bg-[#090A0C]" />
            <p className="text-[11px] font-[var(--font-sans)] text-[#090A0C] font-medium leading-relaxed">
              I turn complex ideas into responsive,<br/>
              production-ready digital experiences.
            </p>
          </div>
        </div>
        
      </div>
    </section>
  );
}