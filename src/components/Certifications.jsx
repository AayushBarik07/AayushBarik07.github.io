import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';

import cert1 from '../assets/Certifications/Adobe cert-1.png';
import cert2 from '../assets/Certifications/AWS Solution Architecture Job Simulation-1.png';
import cert3 from '../assets/Certifications/Certificate_ Feed FLow-1.png';
import cert4 from '../assets/Certifications/Hack2skill-Certificate.png';
import cert5 from '../assets/Certifications/HackVega Cert.png';
import cert6 from '../assets/Certifications/iCAT Cert-1.png';

const certs = [
  {
    id: 1,
    category: 'CLOUD • SIMULATION',
    title: 'AWS Job Simulation',
    subtitle: 'Solutions Architecture',
    issuedBy: 'AWS',
    recipient: 'Aayush Barik',
    img: cert2,
    url: '#'
  },
  {
    id: 2,
    category: 'HACKATHON • PARTICIPATION',
    title: 'Adobe India Hackathon',
    subtitle: 'Certificate of Participation',
    issuedBy: 'Adobe × Unstop',
    recipient: 'Aayush Barik',
    img: cert1,
    url: '#'
  },
  {
    id: 3,
    category: 'HACKATHON • MERIT',
    title: 'HackVega Certificate of Merit',
    subtitle: 'Winner / Finalist',
    issuedBy: 'HackVega',
    recipient: 'Aayush Barik',
    img: cert5,
    url: '#'
  },
  {
    id: 4,
    category: 'HACKATHON • ACHIEVEMENT',
    title: 'FeedFlow Hackathon',
    subtitle: 'Certificate of Appreciation',
    issuedBy: 'FeedFlow',
    recipient: 'Aayush Barik',
    img: cert3,
    url: '#'
  },
  {
    id: 5,
    category: 'CHALLENGES • PARTICIPATION',
    title: 'GDG Solution Challenge',
    subtitle: 'Certificate of Participation',
    issuedBy: 'Google Developer Groups',
    recipient: 'Aayush Barik',
    img: cert4,
    url: '#'
  },
  {
    id: 6,
    category: 'APTITUDE • TEST',
    title: 'Internship Aptitude Test',
    subtitle: 'Certificate of Participation',
    issuedBy: 'Assessment Platform',
    img: cert6,
    url: '#'
  }
];

const filters = ['ALL 06', 'HACKATHONS', 'CLOUD', 'CHALLENGES', 'APTITUDE'];

export default function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('ALL 06');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeCert = certs[currentIndex];

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % certs.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + certs.length) % certs.length);
  
  const handleScrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  const handleScrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="certifications" className="relative w-full h-auto min-h-[100svh] flex flex-col font-[var(--font-sans)] bg-[#F4F1EB] overflow-x-hidden overflow-y-visible">
      
      {/* Subtle Paper Noise Background */}
      {/* <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} /> */}

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col pt-[28px] px-[20px] lg:px-[80px]">
        
        {/* TOP CONTROLS */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="w-full flex flex-col items-center mb-[40px] lg:mb-[60px]"
        >
          <div className="w-[240px] h-[34px] flex items-center justify-center rounded-full border border-[#063FF4] text-[#063FF4] text-[14px] font-semibold tracking-widest uppercase bg-transparent">
            05 / CERTIFICATIONS
          </div>
          <button 
            onClick={handleScrollToProjects}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#063FF4] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors mt-4"
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            <span>BACK TO PROJECTS</span>
          </button>
        </motion.div>

        {/* HEADER AREA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex flex-col lg:flex-row items-start mb-[40px]"
        >
          
          <div className="flex flex-col lg:flex-row items-end gap-[40px]">
            <h2 className="font-[var(--font-display)] text-[60px] lg:text-[110px] xl:text-[120px] text-[#08090B] leading-[0.88] tracking-tighter m-0 uppercase flex flex-col">
              <span>PROOF OF</span>
              <span className="text-[#063FF4]">PROGRESS</span>
              <span className="font-[var(--font-serif)] italic text-[24px] lg:text-[45px] text-[#08090B] font-semibold leading-[0.9] mt-[2px] lowercase tracking-normal">
                learning that compounds
              </span>
            </h2>
            <div className="font-[var(--font-sans)] text-[14px] lg:text-[16px] text-[#222] font-medium leading-[1.5] w-full max-w-[300px] pb-[10px] lg:pb-[30px]">
              A curated record of hackathons, simulations, challenges and continuous learning.
            </div>
          </div>
        </motion.div>

        {/* FILTERS */}
        {/* <div className="flex flex-wrap gap-[10px] lg:gap-[15px] mb-[40px] lg:mb-[60px]">
          {filters.map(filter => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-1.5 rounded-full text-[10px] lg:text-[11px] font-bold tracking-widest uppercase transition-colors border ${
                activeFilter === filter 
                  ? 'bg-[#063FF4] text-white border-[#063FF4] shadow-md' 
                  : 'bg-transparent text-[#063FF4] border-[#063FF4] hover:bg-blue-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div> */}

        {/* MAIN ROW */}
        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[60px] items-start w-full">
          
          {/* Left Column: Certificate Preview */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full lg:w-[60%] flex items-center justify-center relative"
          >
            <button 
              onClick={handlePrev}
              className="absolute left-[-20px] lg:left-[-35px] z-20 w-[50px] h-[50px] lg:w-[70px] lg:h-[70px] bg-white rounded-full shadow-[0_5px_20px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-[#063FF4] hover:scale-110 transition-transform"
            >
              <ArrowLeft className="w-[20px] h-[20px] lg:w-[30px] lg:h-[30px] stroke-[1.5px]" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-[#f8f9fa] p-[12px] lg:p-[16px] rounded-[6px] shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-200 relative flex items-center justify-center aspect-[4/3] lg:aspect-auto lg:h-[480px]"
              >
                {/* Metallic Pins */}
                <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-gradient-to-br from-gray-100 to-gray-400 shadow-sm border border-gray-300" />
                <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-gradient-to-br from-gray-100 to-gray-400 shadow-sm border border-gray-300" />
                <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-gradient-to-br from-gray-100 to-gray-400 shadow-sm border border-gray-300" />
                <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-gradient-to-br from-gray-100 to-gray-400 shadow-sm border border-gray-300" />

                <div className="w-full h-full bg-white border border-gray-200 shadow-inner flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 border-[8px] border-white z-10 pointer-events-none" />
                  {activeCert.img ? (
                    <img src={activeCert.img} alt={activeCert.title} className="w-[96%] h-[96%] object-contain" />
                  ) : (
                    <div className="font-[var(--font-sans)] text-sm text-gray-400">Certificate Placeholder</div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Certificate Details */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full lg:w-[40%] flex flex-col pt-0 lg:pt-[10px] relative z-10"
          >
            
            <div className="hidden lg:flex absolute right-[-70px] top-1/2 -translate-y-1/2 z-20">
               <button 
                onClick={handleNext}
                className="w-[70px] h-[70px] bg-white rounded-full shadow-[0_5px_20px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-[#063FF4] hover:scale-110 transition-transform"
              >
                <ArrowRight className="w-[30px] h-[30px] stroke-[1.5px]" />
              </button>
            </div>

            {/* Mobile Next Arrow (inside natural flow) */}
            <div className="lg:hidden flex justify-end w-full mb-[20px]">
              <button 
                onClick={handleNext}
                className="w-[50px] h-[50px] bg-white rounded-full shadow-[0_5px_20px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-[#063FF4] hover:scale-110 transition-transform"
              >
                <ArrowRight className="w-[20px] h-[20px] stroke-[1.5px]" />
              </button>
            </div>

            <div className="font-[var(--font-sans)] text-[18px] lg:text-[22px] text-[#063FF4] font-bold mb-[16px] lg:mb-[24px]">
              0{currentIndex + 1} / 06
            </div>
            <div className="font-[var(--font-sans)] text-[10px] lg:text-[12px] font-bold text-[#063FF4] tracking-[0.15em] uppercase mb-[12px] lg:mb-[16px]">
              {activeCert.category}
            </div>
            
            <h3 className="font-[var(--font-sans)] text-[32px] lg:text-[44px] font-bold text-[#08090B] tracking-tight leading-[1.1] mb-[8px]">
              {activeCert.title}
            </h3>
            <h4 className="font-[var(--font-serif)] italic text-[20px] lg:text-[24px] text-[#333] mb-[24px] lg:mb-[32px]">
              {activeCert.subtitle}
            </h4>

            {/* <p className="font-[var(--font-sans)] text-[14px] lg:text-[15px] text-[#111] font-medium mb-[24px] lg:mb-[32px]">
              {activeCert.extra}
            </p> */}

            <div className="flex flex-col gap-[12px] mb-[20px] lg:mb-[24px]">
              {/* <a 
                href={activeCert.url} 
                target="_blank" 
                rel="noreferrer"
                className="w-full h-[54px] lg:h-[60px] bg-[#063FF4] text-white flex items-center justify-center gap-2 rounded-[8px] lg:rounded-[10px] font-bold text-[12px] tracking-[0.15em] uppercase hover:bg-blue-700 transition-colors shadow-sm"
              >
                VIEW CREDENTIAL <ArrowUpRight className="w-4 h-4" />
              </a> */}
              <button 
                onClick={() => setIsFullscreen(true)}
                className="w-full h-[54px] lg:h-[60px] bg-transparent border border-gray-400 text-[#08090B] flex items-center justify-center gap-2 rounded-[8px] lg:rounded-[10px] font-bold text-[12px] tracking-[0.15em] uppercase hover:border-[#08090B] transition-colors"
              >
                OPEN FULLSCREEN <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-[8px] mb-[40px] lg:mb-[60px]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#063FF4]" />
              <span className="font-[var(--font-sans)] text-[11px] font-bold tracking-widest text-gray-500 uppercase">
                CREDENTIAL AVAILABLE
              </span>
            </div>

            {/* Pagination Strip */}
            {/* <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[16px]">
              <div className="flex items-center gap-4">
                <span className="font-[var(--font-sans)] text-[#063FF4] font-bold text-[16px]">
                  0{currentIndex + 1} / 06
                </span>
                <div className="flex gap-2">
                  {certs.map((_, idx) => (
                    <div key={idx} className={`h-[3px] rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-[40px] bg-[#063FF4]' : 'w-[20px] bg-gray-300'}`} />
                  ))}
                </div>
              </div>
              <span className="font-[var(--font-sans)] text-[10px] font-bold tracking-widest text-[#777] flex items-center gap-2">
                <span className="text-[#063FF4] text-[16px]">👆</span> DRAG OR USE ARROWS
              </span>
            </div> */}

          </motion.div>
        </div>

        {/* THUMBNAIL ROW */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full mt-[40px] lg:mt-[60px] flex overflow-x-auto hide-scrollbar gap-[16px] lg:gap-[20px] pb-[20px] lg:pb-0 px-2 lg:px-0 lg:justify-between"
        >
          {certs.map((cert, idx) => (
            <button 
              key={cert.id}
              onClick={() => setCurrentIndex(idx)}
              className="flex flex-col items-center gap-3 group cursor-pointer shrink-0"
            >
              <div className={`w-[200px] lg:w-[220px] h-[130px] lg:h-[150px] bg-white rounded-[8px] flex items-center justify-center overflow-hidden transition-all ${
                idx === currentIndex ? 'border-[3px] border-[#063FF4] shadow-[0_10px_30px_rgba(6,63,244,0.2)] scale-[1.02]' : 'border border-gray-200 shadow-sm opacity-80 group-hover:opacity-100 group-hover:-translate-y-1'
              }`}>
                {cert.img ? (
                  <img src={cert.img} alt="" className="w-[95%] h-[95%] object-contain" />
                ) : (
                  <span className="text-[10px] text-gray-400">Thumb</span>
                )}
              </div>
              <span className={`font-[var(--font-sans)] text-[11px] lg:text-[12px] font-medium text-center ${
                idx === currentIndex ? 'text-[#063FF4] font-bold' : 'text-[#555]'
              }`}>
                {cert.title}
              </span>
            </button>
          ))}
        </motion.div>

        {/* SCROLL BUTTON ROW */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full flex justify-center mt-[40px] lg:mt-[60px] mb-[40px] lg:mb-[60px]"
        >
          <button 
            onClick={handleScrollToContact}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors"
          >
            <span>SCROLL TO CONTACT</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>

      </div>

      {/* FULLSCREEN MODAL */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setIsFullscreen(false)}
          >
            <button 
              onClick={() => setIsFullscreen(false)}
              className="absolute top-6 right-6 text-white hover:text-gray-300 bg-black/50 rounded-full p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div className="w-full h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
              <div className="bg-white p-4 rounded-lg w-[90%] max-w-5xl h-[80%] flex items-center justify-center relative">
                {activeCert.img ? (
                  <img src={activeCert.img} alt={activeCert.title} className="max-w-full max-h-full object-contain" />
                ) : (
                  <div className="text-gray-400">Full Certificate Placeholder</div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
