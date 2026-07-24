import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUp, ArrowDown, Search, Lightbulb, PenTool, Code, Rocket, Eye, Puzzle, Cuboid, Workflow, Briefcase, Trophy, Database, Code2, Monitor } from 'lucide-react';
import profileImage from '../assets/About-Picture.png';

export default function About() {
  const [currentStatIndex, setCurrentStatIndex] = useState(0);

  const mobileStats = [
    { Icon: Code, value: "4+", title: "Years of Coding" },
    { Icon: Briefcase, value: "20+", title: "Projects Completed" },
    { Icon: Trophy, value: "10+", title: "Certifications Earned" },
    { Icon: Database, value: "200+", title: "DSA Solved" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStatIndex((prev) => (prev + 1) % mobileStats.length);
    }, 10000); // 10 seconds
    return () => clearInterval(timer);
  }, []);

  const handleScrollToSkills = () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  const handleScrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="about" className="relative w-full h-auto lg:h-[1550px] min-h-[100svh] flex flex-col font-[var(--font-sans)] bg-[#F4F1EB] overflow-hidden pt-[80px] lg:pt-[40px]">
      
      {/* DESKTOP LAYOUT (lg and above) */}
      <div className="hidden lg:flex w-full h-full justify-center overflow-visible">
        <div className="relative w-[1440px] h-[1500px] transform scale-[0.7] xl:scale-[0.85] 2xl:scale-100 origin-top">
       

        {/* SECTION INDICATOR */} 
        <div className="absolute top-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center z-50">
          <div className="w-[240px] h-[34px] flex items-center justify-center rounded-full border border-[#063FF4] text-[#063FF4] text-[14px] font-semibold tracking-widest uppercase bg-transparent">
            03 / ABOUT
          </div>
          <button 
            onClick={handleScrollToSkills}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors mt-4"
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            <span>BACK TO SKILLS</span>
          </button>
        </div>

        {/* LEFT HEADING BLOCK */}
        <div className="absolute top-[160px] left-[60px] w-[460px] z-30">
          <h2 className="font-[var(--font-display)] text-[110px] text-[#090A0C] font-black leading-[0.85] tracking-tighter m-0 uppercase flex flex-col">
            <span>BEHIND</span>
            <span className="whitespace-nowrap">THE <span className="text-[#063FF4]">CODE</span></span>
          </h2>
        </div>      

        {/* PORTRAIT COLLAGE CONTAINER */}
        <div className="absolute top-[250px] left-[180px] w-[640px] h-[750px] z-20 overflow-visible">
          <AnimatedPortrait isMobile={false} />
        </div>

        {/* RIGHT COLUMN COPY & PROCESS */}
        <div className="absolute top-[200px] left-[960px] w-[440px] z-30">
          
          <div className="w-[125px] h-[34px] flex items-center justify-center rounded-full border border-[#063FF4] text-[#063FF4] text-[13px] font-bold tracking-widest uppercase mb-[25px]">
            WHO I AM
          </div>

          <h3 className="font-[var(--font-sans)] text-[48px] font-bold text-[#08090B] leading-[1.15] tracking-tight m-0 mb-[34px]">
            I build with <span className="text-[#063FF4]">logic.</span><br/>
            <span className="whitespace-nowrap">I create with <span className="text-[#063FF4]">purpose.</span></span>
          </h3>

          <div className="w-[70px] h-[2px] bg-[#063FF4] mb-[34px]" />

          <p className="font-[var(--font-sans)] text-[20px] text-[#090A0C] leading-[1.5] font-normal w-full m-0 mb-[75px]">
            Turning ideas into real-world web applications<br/>
            with clean code and meaningful solutions.
          </p>

          {/* STATS SECTION (Desktop Carousel) */}
          <div className="w-full flex flex-col items-start mb-[40px] z-30">
            <div className="w-full flex justify-start mb-6 overflow-hidden relative" style={{ height: '260px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStatIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex justify-start absolute"
                >
                  <StatCard 
                    Icon={mobileStats[currentStatIndex].Icon} 
                    value={mobileStats[currentStatIndex].value} 
                    title={mobileStats[currentStatIndex].title} 
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Pagination Dots */}
            <div className="flex justify-start gap-2.5 ml-[100px]">
              {mobileStats.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentStatIndex ? 'bg-[#063FF4]' : 'bg-[#D8D8D8]'}`}
                />
              ))}
            </div>
          </div>

          {/* Process Section */}
          {/* Moved to full-width container below */}

        </div>

        {/* Process Section (Full Width Desktop) */}
        <div className="absolute top-[1150px] left-1/2 -translate-x-1/2 w-full max-w-[1250px] flex flex-col items-center z-30">
          <h4 className="font-[var(--font-sans)] text-[22px] font-bold text-[#08090B] tracking-[0.12em] uppercase mb-[40px]">
            MY PROCESS
          </h4>
          
          <div className="relative w-full flex justify-between gap-[20px] items-center">
            {/* Connecting Line */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[5%] w-[90%] h-[2px] bg-[#063FF4] z-0" />
            
            <ProcessCard num="01" title="DISCOVER" Icon={Search} />
            <ProcessCard num="02" title="IDEATE" Icon={Lightbulb} />
            <ProcessCard num="03" title="DESIGN" Icon={PenTool} />
            <ProcessCard num="04" title="DEVELOP" Icon={Code} />
            <ProcessCard num="05" title="DELIVER" Icon={Rocket} />
          </div>
        </div>

        {/* BOTTOM BUTTON */}
        <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 z-40">
          <button 
            onClick={handleScrollToProjects}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors"
          >
            <span>SCROLL TO PROJECTS</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        </div>
      </div>

      {/* MOBILE LAYOUT (below lg) */}
      <div className="lg:hidden w-full relative z-10 flex flex-col pt-[120px] pb-12">
        
        {/* Section Indicator */}
        <div className="flex flex-col items-center gap-3 relative z-20 w-full px-6 mb-12">
          <div className="px-6 py-1.5 rounded-full border border-[#063FF4] text-[#063FF4] text-xs font-bold tracking-widest uppercase bg-transparent">
            03 / ABOUT
          </div>
          <button 
            onClick={handleScrollToSkills}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#F4F1EB] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors mt-4"
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            <span>Back to Skills</span>
          </button>
        </div>

        {/* Heading Block */}
        <div className="w-full px-6 flex flex-col items-center mb-12 relative z-30">
          <h2 className="font-[var(--font-display)] text-[22vw] text-[#090A0C] font-black leading-[0.85] tracking-tighter m-0 uppercase text-center flex flex-col relative z-20">
            <span>BEHIND</span>
            <span className="whitespace-nowrap">THE <span className="text-[#063FF4]">CODE</span></span>
          </h2>
        </div>

        {/* Collage Area */}
        <div className="relative w-full aspect-[4/5] max-h-[600px] flex justify-center mb-16 z-20 px-4 mt-6 overflow-visible">
          <AnimatedPortrait isMobile={true} />
        </div>

        {/* Right Side Copy (Mobile) */}
        <div className="w-full flex flex-col items-center text-center px-6 mb-16 z-30">
          <div className="px-4 py-1.5 rounded-full border border-[#063FF4] text-[#063FF4] text-[10px] font-bold tracking-widest uppercase mb-8">
            WHO I AM
          </div>

          <h3 className="font-[var(--font-sans)] text-4xl font-bold text-[#08090B] leading-[1.1] tracking-tight mb-6">
            I build with <span className="text-[#063FF4]">logic.</span><br/>
            I create with <span className="text-[#063FF4]">purpose.</span>
          </h3>

          <div className="w-16 h-1 bg-[#063FF4] mb-8" />

          <p className="font-[var(--font-sans)] text-[20px] text-[#090A0C] leading-[1.5] mb-12">
            Turning ideas into real-world web applications with clean code and meaningful solutions.
          </p>
        </div>

        {/* STATS SECTION (Mobile Carousel) */}
        <div className="w-full px-6 mb-16 z-30 relative flex flex-col items-center">
          <div className="w-full flex justify-center mb-6 overflow-hidden relative" style={{ height: '260px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStatIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="w-full flex justify-center absolute"
              >
                <StatCard 
                  Icon={mobileStats[currentStatIndex].Icon} 
                  value={mobileStats[currentStatIndex].value} 
                  title={mobileStats[currentStatIndex].title} 
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Pagination Dots */}
          <div className="flex justify-center gap-2.5">
            {mobileStats.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-colors ${i === currentStatIndex ? 'bg-[#063FF4]' : 'bg-[#D8D8D8]'}`}
              />
            ))}
          </div>
        </div>

        {/* Process Section (Mobile Scrollable) */}
        <div className="w-full relative z-30 pl-6 mb-16">
          <h4 className="font-[var(--font-sans)] text-sm font-bold text-[#08090B] tracking-[0.12em] uppercase mb-8">
            MY PROCESS
          </h4>
          
          <div className="relative w-full overflow-x-auto pb-6 pr-6 hide-scrollbar flex gap-4">
            <ProcessCard num="01" title="DISCOVER" Icon={Search} />
            <ProcessCard num="02" title="IDEATE" Icon={Lightbulb} />
            <ProcessCard num="03" title="DESIGN" Icon={PenTool} />
            <ProcessCard num="04" title="DEVELOP" Icon={Code} />
            <ProcessCard num="05" title="DELIVER" Icon={Rocket} />
          </div>
        </div>

        <div className="flex justify-center z-40 relative px-6">
          <button 
            onClick={handleScrollToProjects}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#F4F1EB] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors"
          >
            <span>SCROLL TO PROJECTS</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[6px] bg-[#063FF4] z-50" />
      </div>

    </section>
  );
}


function ProcessCard({ num, title, Icon }) {
  return (
    <div className="relative z-10 flex flex-col items-center bg-white rounded-[14px] shadow-[0_10px_24px_rgba(0,0,0,0.10)] p-3 lg:p-4 flex-1 h-[175px] justify-between transition-transform hover:-translate-y-2 border border-gray-100">
      <span className="font-[var(--font-sans)] text-[20px] font-bold text-[#063FF4]">{num}</span>
      <Icon className="w-[44px] h-[44px] text-[#090A0C]" strokeWidth={1.5} />
      <span className="font-[var(--font-sans)] text-[12px] lg:text-[14px] font-semibold text-[#090A0C] tracking-widest uppercase">{title}</span>
    </div>
  );
}

function StatCard({ Icon, value, title }) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center bg-[#090A0C] rounded-[24px] w-full max-w-[280px] lg:max-w-none lg:w-[260px] h-[260px] shadow-2xl transition-transform hover:-translate-y-2 border border-white/5">
      <Icon className="w-12 h-12 lg:w-14 lg:h-14 text-[#063FF4] mb-5 lg:mb-6" strokeWidth={1.5} />
      <span className="font-[var(--font-sans)] font-bold text-white text-5xl lg:text-6xl mb-3">{value}</span>
      <span className="font-[var(--font-sans)] text-[14px] lg:text-[16px] font-medium text-slate-400 text-center px-4 leading-relaxed">{title}</span>
    </div>
  );
}

const traitCards = [
  {
    title: "Creative",
    icon: Lightbulb,
    color: "bg-red-500",
    shadow: "shadow-red-500/20",
    desktop: { x: -180, y: -100, rotate: -12 },
    mobile: { x: -110, y: -150, rotate: -8 }
  },
  {
    title: "Problem Solver",
    icon: Puzzle,
    color: "bg-blue-500",
    shadow: "shadow-blue-500/20",
    desktop: { x: 180, y: -100, rotate: 12 },
    mobile: { x: 110, y: -150, rotate: 8 }
  },
  {
    title: "Vision",
    icon: Eye,
    color: "bg-yellow-500",
    shadow: "shadow-yellow-500/20",
    desktop: { x: -250, y: 80, rotate: -6 },
    mobile: { x: -130, y: -30, rotate: -4 }
  },
  {
    title: "Builder",
    icon: Cuboid,
    color: "bg-purple-500",
    shadow: "shadow-purple-500/20",
    desktop: { x: 250, y: 80, rotate: 6 },
    mobile: { x: 130, y: -30, rotate: 4 }
  },
  {
    title: "Coder",
    icon: Code2,
    color: "bg-green-500",
    shadow: "shadow-green-500/20",
    desktop: { x: -260, y: 270, rotate: -15 },
    mobile: { x: -130, y: 90, rotate: -10 }
  },
  {
    title: "Development",
    icon: Monitor,
    color: "bg-cyan-500",
    shadow: "shadow-cyan-500/20",
    desktop: { x: 260, y: 270, rotate: 15 },
    mobile: { x: 130, y: 90, rotate: 10 }
  }
];

function TraitCard({ card, index, isInView, isMobile }) {
  const finalPos = isMobile ? card.mobile : card.desktop;
  
  // Animation variants
  const variants = {
    hidden: {
      opacity: 0,
      scale: 0.5,
      x: 0,
      y: 0,
      rotate: 0,
      rotateX: 45,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: finalPos.x,
      y: finalPos.y,
      rotate: finalPos.rotate,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        delay: index * 0.1,
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`absolute flex items-center gap-2 md:gap-4 p-1.5 md:p-3 pr-3 md:pr-6 rounded-[10px] md:rounded-2xl bg-[#0F1115] border border-white/5 shadow-xl ${card.shadow} z-10 whitespace-nowrap`}
      style={{
        boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.1)",
        transformStyle: "preserve-3d"
      }}
    >
      <div className={`w-8 h-8 md:w-12 md:h-12 rounded-md md:rounded-lg flex items-center justify-center ${card.color}`}>
        <card.icon className="w-4 h-4 md:w-6 md:h-6 text-white" strokeWidth={2} />
      </div>
      <div className="flex flex-col">
        <span className="font-[var(--font-sans)] text-[10px] md:text-[15px] font-bold text-white tracking-wide">
          {card.title}
        </span>
        <div className={`w-full h-[2px] mt-1 opacity-60 rounded-full ${card.color}`} />
      </div>
    </motion.div>
  );
}

function AnimatedPortrait({ isMobile }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px", once: false });

  return (
    <div ref={ref} className="relative w-full h-full flex justify-center items-end">
      {/* Background Cards Layer */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 flex items-center justify-center pointer-events-none">
        {traitCards.map((card, i) => (
          <TraitCard 
            key={card.title} 
            card={card} 
            index={i} 
            isInView={isInView}
            isMobile={isMobile}
          />
        ))}
      </div>
      
      {/* Foreground Portrait */}
      <img 
        src={profileImage} 
        alt="Aayush Barik" 
        className={`relative z-20 object-contain object-bottom drop-shadow-2xl ${isMobile ? 'w-[90%] h-[100%]' : 'w-[520px] h-[auto] max-h-[700px]'}`}
      />
    </div>
  );
}
