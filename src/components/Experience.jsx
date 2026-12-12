import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Layers, Terminal, TrendingUp, Users } from 'lucide-react';
import { experienceData } from '../data/experience';

const BADGE_ICONS = {
  cloud: Cloud,
  layers: Layers,
  terminal: Terminal,
  'trending-up': TrendingUp,
  users: Users,
};

const TimelineBadge = ({ data, side }) => {
  const Icon = BADGE_ICONS[data.icon] || Terminal;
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
      
      {/* Top tick */}
      <div className="absolute top-2 w-[1px] h-[6px] bg-[var(--royal-blue)]"></div>
      {/* Bottom tick */}
      <div className="absolute bottom-2 w-[1px] h-[6px] bg-[var(--royal-blue)]"></div>

      {/* Company Logo / Icon & Org Name */}
      <div className="flex flex-col items-center -mt-2 md:-mt-3 mb-4 md:mb-5">
        {data.logo ? (
          <div className={`w-14 h-14 md:w-[72px] md:h-[72px] rounded-full overflow-hidden ${data.logoBg || 'bg-white'} border border-[rgba(6,63,244,0.2)] shadow-sm flex items-center justify-center p-1.5 md:p-2`}>
            <img
              src={data.logo}
              alt={data.company}
              className="w-full h-full object-contain"
            />
          </div>
        ) : (
          <div className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-[rgba(6,63,244,0.08)] border border-[rgba(6,63,244,0.2)] flex items-center justify-center">
            <Icon className="w-7 h-7 md:w-9 md:h-9 text-[var(--near-black)] stroke-[2.1]" />
          </div>
        )}
        <span className="text-[var(--royal-blue)] text-[8px] md:text-[9px] font-bold uppercase tracking-widest mt-1.5">{data.organization}</span>
      </div>
      
      {/* Curved Date using SVG textPath */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 170 170">
        <path id={`curve-${data.id}`} d="M 21,85 A 64,64 0 0,0 149,85" fill="transparent" />
        <text className="text-[7.5px] md:text-[8px] fill-[var(--royal-blue)] font-sans font-bold uppercase tracking-[0.16em]" textAnchor="middle">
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
        
        {data.category === "LEADERSHIP" ? (
          <div className="bg-[#111] text-[var(--primary-cream)] font-display text-2xl md:text-3xl uppercase px-4 py-1.5 inline-block mb-2 tracking-wide">
            {data.role}
          </div>
        ) : (
          <h3 className="font-display text-3xl md:text-4xl uppercase tracking-wide mb-2 leading-none">{data.role}</h3>
        )}

        <div className={`font-sans font-bold text-[10px] md:text-[11px] opacity-90 mb-8 uppercase leading-[1.6] tracking-wide ${isRight ? 'md:text-left' : 'md:text-right'} text-left`}>
          <div className="mb-0.5">{data.company}</div>
          <div>{data.date}{data.location ? ` / ${data.location}` : ''}</div>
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
      <div className="relative w-full max-w-[1400px] mx-auto px-4 md:px-12 flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-12 lg:gap-x-20">
        
        {/* Central Vertical Timeline (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[rgba(242,235,221,0.4)] z-0"></div>

        {experienceData.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === experienceData.length - 1;

          if (isFirst) {
            return (
              <React.Fragment key={item.id}>
                <div className="flex flex-col justify-start pb-8 md:pb-32 z-10 px-4 md:px-0">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="font-display font-black text-[clamp(2.5rem,4.5vw,4.75rem)] leading-[0.95] tracking-[-0.02em]"
                  >
                    EXPERIENCE<br />& LEADERSHIP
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
                  <TimelineBadge data={item} side="right" />
                </div>

                <div className="flex flex-col justify-start md:pt-12 pb-8 md:pb-32 relative">
                  <ExperienceContent data={item} align="right" />
                </div>
              </React.Fragment>
            );
          }

          if (item.side === 'left') {
            return (
              <div key={item.id} className="flex flex-col md:contents">
                <div className="order-2 md:order-none flex flex-col justify-start pb-8 md:pb-32 relative text-right items-end">
                  <ExperienceContent data={item} align="left" />
                </div>

                <div className={`order-1 md:order-none relative flex justify-center z-10 ${isLast ? 'md:pb-32' : ''}`}>
                  <TimelineBadge data={item} side="left" />
                </div>

                <div className="hidden md:block"></div>
              </div>
            );
          }

          return (
            <div key={item.id} className="flex flex-col md:contents">
              <div className="hidden md:block"></div>

              <div className={`relative flex justify-center z-10 ${isLast ? 'md:pb-32' : ''}`}>
                <TimelineBadge data={item} side="right" />
              </div>

              <div className="flex flex-col justify-start pb-8 md:pb-32 relative">
                <ExperienceContent data={item} align="right" />
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
