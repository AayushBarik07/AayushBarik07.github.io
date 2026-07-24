import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';

const TimelineBadge = ({ data, side }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className="relative w-[140px] h-[140px] md:w-[170px] md:h-[170px] rounded-full bg-[var(--primary-cream)] flex flex-col items-center justify-center border-4 border-transparent z-20 shrink-0 mx-auto my-8 md:my-0 shadow-2xl"
    >
      {/* Inner concentric ring */}
      <div className="absolute inset-2 border-[1px] border-[var(--royal-blue)] rounded-full opacity-40 pointer-events-none"></div>
      
      {/* Top Number */}
      <span className="absolute top-4 text-[var(--royal-blue)] font-bold text-xs md:text-sm">{data.id}</span>
      
      {/* Top tick */}
      <div className="absolute top-2 w-[1px] h-[6px] bg-[var(--royal-blue)]"></div>
      {/* Bottom tick */}
      <div className="absolute bottom-2 w-[1px] h-[6px] bg-[var(--royal-blue)]"></div>

      {/* Initials */}
      <span className="font-display text-5xl md:text-7xl text-[var(--near-black)] tracking-tight mt-1 md:mt-2">{data.initials}</span>
      
      {/* Org Name */}
      <span className="text-[var(--royal-blue)] text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-1">{data.organization}</span>
      
      {/* Curved Date using SVG textPath */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 170 170">
        <path id={`curve-${data.id}`} d="M 25,85 A 60,60 0 0,0 145,85" fill="transparent" />
        <text className="text-[8px] md:text-[9px] fill-[var(--royal-blue)] font-sans font-bold uppercase tracking-[0.2em]" textAnchor="middle">
          <textPath href={`#curve-${data.id}`} startOffset="50%">
            {data.date}
          </textPath>
        </text>
      </svg>

      {/* Connector node (blue dot) */}
      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--royal-blue)] rounded-full ${side === 'left' ? 'left-1' : 'right-1'}`}></div>
    </motion.div>
  );
};

const ExperienceContent = ({ data, align = 'left' }) => {
  const isRight = align === 'right';
  return (
    <motion.div 
      initial={{ opacity: 0, x: isRight ? 40 : -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className={`relative flex flex-col w-full max-w-[500px] text-[var(--primary-cream)] ${isRight ? 'md:text-left md:items-start' : 'md:text-right md:items-end'} text-left items-start mt-2 md:mt-0 mb-12 md:mb-0 px-4 md:px-0 mx-auto md:mx-0 z-10`}
    >
      {/* Outlined Year */}
      <div className={`absolute top-[-30px] md:top-[-50px] ${isRight ? 'md:left-0' : 'md:right-0'} left-4 font-display text-6xl md:text-[80px] text-transparent leading-none select-none opacity-50 md:opacity-100 z-0`}
           style={{ WebkitTextStroke: '1.5px rgba(242, 235, 221, 0.22)' }}>
        {data.year}
      </div>

      <div className="relative z-10 w-full mt-10 md:mt-16">
        {data.category && <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-widest mb-2 opacity-80">{data.category}</div>}
        
        {data.id === "03" ? (
          <div className="bg-[#111] text-[var(--primary-cream)] font-display text-2xl md:text-3xl uppercase px-4 py-1.5 inline-block mb-2 tracking-wide">
            {data.role}
          </div>
        ) : (
          <h3 className="font-display text-3xl md:text-4xl uppercase tracking-wide mb-2 leading-none">{data.role}</h3>
        )}

        <div className={`font-sans font-bold text-[10px] md:text-[11px] opacity-90 mb-8 uppercase leading-[1.6] tracking-wide ${isRight ? 'md:text-left' : 'md:text-right'} text-left`}>
          <div className="mb-0.5">{data.company}</div>
          <div>{data.date} / {data.location}</div>
        </div>

        {data.highlight && (
           <div className={`font-sans font-bold text-[10px] md:text-xs uppercase tracking-widest border border-[rgba(242,235,221,0.3)] px-3 py-1.5 mb-8 inline-block`}>
             {data.highlight}
           </div>
        )}

        {data.metrics && (
           <div className={`mb-8 font-sans font-bold text-[10px] md:text-[11px] tracking-widest flex flex-wrap gap-3 uppercase ${isRight ? 'md:justify-start' : 'md:justify-end'} justify-start`}>
             {data.metrics.map((m, i) => (
               <span key={i} className="border border-[rgba(242,235,221,0.3)] px-3 py-1.5">{m}</span>
             ))}
           </div>
        )}

        <div className={`text-[15px] md:text-[16px] font-sans leading-[1.6] opacity-90 space-y-4 ${isRight ? 'md:text-left' : 'md:text-right'} text-left`}>
          {data.bullets.map((b, i) => <p key={i}>{b}</p>)}
        </div>

        {data.technologies && (
           <div className={`mt-8 font-sans font-bold text-[9px] md:text-[10px] tracking-[0.15em] opacity-80 uppercase leading-relaxed ${isRight ? 'md:text-left' : 'md:text-right'} text-left`}>
             {data.technologies.join(' / ')}
           </div>
        )}
      </div>
    </motion.div>
  );
};

export default function Experience() {
  const handleScrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="experience" className="relative w-full h-auto min-h-[100svh] bg-[#063FF4] overflow-hidden py-10 md:py-16 text-[var(--primary-cream)]">
      
      {/* Main Grid Area */}
      <div className="relative w-full max-w-[1400px] mx-auto px-4 md:px-12 flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-12 lg:gap-x-20">
        
        {/* Central Vertical Timeline (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[rgba(242,235,221,0.4)] z-0"></div>

        {/* Row 1 */}
        <div className="flex flex-col justify-start pb-8 md:pb-32 z-10 px-4 md:px-0">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="font-display text-[clamp(3.5rem,6vw,7.5rem)] leading-[0.9] tracking-[-0.02em]"
          >
            EXPERIENCE<br/>& LEADERSHIP
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-serif italic text-2xl md:text-3xl mt-4 border-b border-[rgba(242,235,221,0.3)] pb-4 inline-block md:w-[180px] w-auto opacity-90"
          >
            the work behind the work
          </motion.div>
        </div>
        
        <div className="relative flex justify-center z-10 md:pt-12">
          <TimelineBadge data={experienceData[0]} side="right" />
        </div>

        <div className="flex flex-col justify-start md:pt-12 pb-8 md:pb-32 relative">
           <ExperienceContent data={experienceData[0]} align="right" />
        </div>

        {/* Row 2 */}
        <div className="order-5 md:order-none flex flex-col justify-start pb-8 md:pb-32 relative text-right items-end">
           <ExperienceContent data={experienceData[1]} align="left" />
        </div>

        <div className="order-4 md:order-none relative flex justify-center z-10">
          <TimelineBadge data={experienceData[1]} side="left" />
        </div>

        <div className="hidden md:block"></div> {/* empty right */}

        {/* Row 3 */}
        <div className="hidden md:block"></div> {/* empty left */}

        <div className="order-6 md:order-none relative flex justify-center z-10 md:pb-32">
          <TimelineBadge data={experienceData[2]} side="right" />
        </div>

        <div className="order-7 md:order-none flex flex-col justify-start pb-8 md:pb-32 relative">
           <ExperienceContent data={experienceData[2]} align="right" />
        </div>

        {/* Scroll Button placed exactly at the end of the vertical line */}
        <div className="absolute bottom-[-19px] md:bottom-0 left-1/2 -translate-x-1/2 md:translate-y-1/2 z-20 flex">
          <button 
            onClick={handleScrollToContact}
            className="group flex items-center justify-center gap-2 w-[240px] h-[38px] bg-white text-[#063FF4] rounded-full border border-white text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:scale-105 hover:shadow-[0_10px_20px_rgba(255,255,255,0.15)] transition-all duration-300 shadow-lg"
          >
            <span>SCROLL TO CONTACT</span>
            <span className="group-hover:translate-y-1 transition-transform">↓</span>
          </button>
        </div>
      </div>

    </section>
  );
}
