import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDownRight, ArrowUpRight, Plus, X, Mail, Check, Copy } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import profileImage from '../assets/Profile(1).png';

export default function Contact() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // Form State
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await emailjs.send(
        'service_wgo8wec',
        'template_zudlrrh',
        { 
          from_name: form.name, 
          from_email: form.email, 
          subject: form.subject,
          message: form.message 
        },
        'va0_xXIbVC3vM64Tl'
      );
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('superbsup45@gmail.com');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleScrollToCertifications = () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
  const handleScrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <section id="contact" className="relative w-full min-h-[100svh] h-auto flex flex-col font-[var(--font-sans)] bg-[#063FF4] overflow-x-hidden overflow-y-visible">
      
      {/* 
        DESKTOP LAYOUT (lg and above): 
        Hybrid layout. Absolute positioning for the complex upper composition,
        standard document flow for the bottom content to support expansion.
      */}
      <div className="hidden lg:flex w-full h-full flex-col relative flex-1">
        
        {/* ABSOLUTE BACKGROUNDS */}
        <div className="absolute top-0 left-0 w-full h-[472px] bg-[#F4F1EB] z-0">
          {/* Subtle Paper Noise */}
          {/* <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} /> */}
        </div>

        {/* LOWER ELECTRIC BLUE AREA BACKGROUND */}
        <div className="absolute top-[472px] left-0 w-full bottom-0 z-0 pointer-events-none">
          {/* Subtle Blueprint Grid */}
          <div className="absolute inset-0 border-t border-white/10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
          {/* Background Oversized AAYUSH */}
          <div className="absolute inset-0 flex items-start justify-center overflow-hidden pointer-events-none z-0 pt-[350px]">
            <h1 className="font-[var(--font-display)] font-black text-[17vw] text-black opacity-[0.12] leading-none whitespace-nowrap select-none w-full text-center tracking-tighter">
              AAYUSH
            </h1>
          </div>
        </div>

        {/* HEADER CONTROLS (Absolute) */}
        {/* <div className="absolute top-[32px] left-[48px] z-50">
          <h1 className="font-[var(--font-sans)] text-xl font-black text-[var(--near-black)] uppercase tracking-tighter flex items-end">
            AAYUSH<span className="w-2 h-2 bg-[#063FF4] rounded-full mb-1 ml-0.5"></span>
          </h1>
        </div> */}


        {/* SECTION PILLS (Absolute) */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="absolute top-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-50"
        >
          <div className="w-[260px] h-[36px] flex items-center justify-center rounded-full border border-[#063FF4] text-[#063FF4] text-xs font-bold tracking-[0.15em] uppercase bg-transparent">
            06 / CONTACT
          </div>
          <button 
            onClick={handleScrollToCertifications}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors mt-4"
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            <span>BACK TO CERTIFICATIONS</span>
          </button>
        </motion.div>

        {/* SUPPORTING LINES (Absolute) */}
        <div className="absolute top-[173px] w-full text-center z-20">
          <p className="font-[var(--font-sans)] text-[18px] text-[var(--medium-grey)] font-medium tracking-widest uppercase">
            MEANINGFUL PRODUCTS START WITH A CONVERSATION <span className="text-[#063FF4] ml-2">✶</span>
          </p>
        </div>
        <div className="absolute top-[211px] w-full text-center z-20">
          <p className="font-[var(--font-sans)] text-[18px] text-[var(--medium-grey)] font-medium tracking-widest uppercase">
            FULL-STACK COLLABORATION • IDEAS TO REALITY <span className="text-[#063FF4] ml-2">✶</span>
          </p>
        </div>

        {/* TAGLINE (Absolute) */}
        <div className="absolute top-[235px] left-[90px] z-20">
          <span className="font-[var(--font-serif)] italic text-[29px] text-[var(--near-black)] font-normal">
            let's build something useful
          </span>
        </div>

        {/* BLUE CIRCLE (Absolute) */}
        <div className="absolute top-[138px] right-[185px] w-[280px] h-[280px] bg-[#063FF4] rounded-full z-10" />

        {/* GIANT CONTACT TEXT (Absolute) */}
        <div className="absolute top-[310px] w-full text-center z-20 pointer-events-none flex justify-center">
          <h1 className="font-[var(--font-display)] font-black text-[270px] leading-[0.82] text-[var(--near-black)] tracking-tighter m-0 whitespace-nowrap">
            CONTACT
          </h1>
        </div>

        {/* PORTRAIT (Absolute) */}
        <div className="absolute top-[418px] left-[46%] -translate-x-1/2 z-30 pointer-events-none">
          <img 
            src={profileImage} 
            alt="Aayush Barik" 
            className="w-[640px] max-w-[76vw] h-auto object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
          />
        </div>

        {/* RELATIVE FLOWING CONTENT */}
        <div className="relative z-40 w-full flex flex-col pt-[590px] flex-1">
          <div className="w-full flex justify-between px-[85px]">
            
            {/* Left Social Block */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-[300px]"
            >
              <h3 className="font-[var(--font-sans)] text-[20px] font-bold text-white tracking-wider uppercase mb-2">
                CONNECT WITH ME
              </h3>
              <p className="font-[var(--font-sans)] text-[16px] text-white font-normal leading-[1.4] mb-8">
                Open to projects, roles and<br/>meaningful collaborations.
              </p>

              <div className="flex flex-col gap-3 mb-6">
                <SocialIcon Icon={FaGithub} href="https://github.com/AayushBarik07" label="GITHUB" />
                <SocialIcon Icon={FaLinkedin} href="https://www.linkedin.com/in/aayush-barik-49882b247/" label="LINKEDIN" />
                <SocialIcon Icon={FaTwitter} href="https://x.com/aayush_barik" label="X / TWITTER" />
                
                <div className="flex items-center gap-3 group">
                  <div className="w-[40px] h-[40px] bg-white rounded-[10px] flex items-center justify-center text-[var(--near-black)] shadow-sm shrink-0 cursor-pointer" onClick={handleCopy}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-[var(--font-sans)] text-[15px] font-bold tracking-widest text-white">superbsup45@gmail.com</span>
                    <button 
                      onClick={handleCopy}
                      className="flex items-center justify-center px-2 py-0.5 border border-white rounded-[6px] text-[10px] font-bold text-white uppercase tracking-wider hover:bg-white hover:text-[#063FF4] transition-colors"
                    >
                      {isCopied ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1fd655]"></span>
                </span>
                <span className="font-[var(--font-sans)] text-[13px] font-bold tracking-widest text-white uppercase">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
            </motion.div>

            {/* Right Expandable Form */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-[470px] flex flex-col items-end pb-[40px]"
            >
              
              <div className="h-[20px] mb-[12px] flex items-end justify-end">
                {!isExpanded && (
                  <div className="flex items-center gap-2 text-white font-[var(--font-sans)] text-[11px] font-bold tracking-[0.2em] uppercase cursor-pointer" onClick={() => setIsExpanded(true)}>
                    CLICK TO EXPAND <ArrowDownRight className="w-3 h-3" />
                  </div>
                )}
              </div>

              <motion.div 
                layout
                className="w-full bg-[#F4F1EB] rounded-[12px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden relative box-border"
              >
                <div 
                  className="p-8 pb-4 cursor-pointer relative"
                  onClick={() => !isExpanded && setIsExpanded(true)}
                >
                  <h4 className="font-[var(--font-sans)] text-[12px] font-bold text-black tracking-[0.1em] uppercase mb-[12px]">
                    HAVE A PROJECT OR OPPORTUNITY?
                  </h4>
                  <div className="pr-[100px]">
                    <h3 className="font-[var(--font-display)] font-black text-[58px] leading-[0.95] text-[var(--near-black)] uppercase tracking-tighter m-0 mb-[12px]">
                      LET'S TALK
                    </h3>
                  </div>
                  {!isExpanded && (
                    <p className="font-[var(--font-sans)] text-[16px] text-gray-500 mb-[34px]">
                      Open the full contact form
                    </p>
                  )}
                  
                  {/* Plus or Close Button */}
                  <div className="absolute top-[26px] right-[26px] z-50">
                    {!isExpanded ? (
                      <button aria-label="Open contact form" type="button" className="w-[76px] h-[76px] bg-[#063FF4] rounded-full flex items-center justify-center text-white shadow-[0_20px_40px_-10px_rgba(6,63,244,0.6)] hover:scale-105 transition-transform cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsExpanded(true); }}>
                        <Plus className="w-8 h-8 stroke-[1.5px]" />
                      </button>
                    ) : (
                        <button aria-label="Close contact form" type="button" className="w-[76px] h-[76px] bg-[#063FF4] rounded-full flex items-center justify-center text-white shadow-[0_20px_40px_-10px_rgba(6,63,244,0.6)] hover:scale-105 transition-transform cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
                        <X className="w-8 h-8 stroke-[1.5px]" />
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {!isExpanded && (
                    <motion.div 
                      initial={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-8 pb-[30px] overflow-hidden"
                    >
                      <div className="w-full h-[1px] bg-gray-300 mb-[24px]" />
                      <div className="font-[var(--font-sans)] text-[16px] text-gray-500 mb-[32px] capitalize">
                        Name <span className="px-1 text-gray-400">•</span> Email <span className="px-1 text-gray-400">•</span> Subject <span className="px-1 text-gray-400">•</span> Message
                      </div>
                      <a href="mailto:superbsup45@gmail.com" className="font-[var(--font-sans)] text-[16px] font-bold tracking-wider uppercase text-[#063FF4] flex items-center gap-1 w-max hover:underline" onClick={e => e.stopPropagation()}>
                        EMAIL ME DIRECTLY <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </motion.div>
                  )}

                  {isExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="px-8 pb-8 overflow-hidden"
                    >
                      <form className="flex flex-col gap-[18px] mt-[10px]" onSubmit={handleSendEmail}>
                        {sent && <div className="p-3 bg-green-100 text-green-700 rounded-lg text-sm font-bold text-center">Message sent successfully!</div>}
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm font-bold text-center">{error}</div>}
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full px-[16px] h-[56px] bg-white border border-gray-200 rounded-[10px] font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full px-[16px] h-[56px] bg-white border border-gray-200 rounded-[10px] font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="w-full px-[16px] h-[56px] bg-white border border-gray-200 rounded-[10px] font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={4} className="w-full p-[16px] min-h-[130px] bg-white border border-gray-200 rounded-[10px] font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4] resize-y" required></textarea>
                        
                        <div className="flex gap-4 mt-[6px]">
                           <button type="submit" disabled={loading} className="flex-1 h-[56px] bg-[#063FF4] hover:bg-blue-700 text-white rounded-[10px] text-[12px] font-bold tracking-widest uppercase transition-colors shadow-sm disabled:opacity-50 cursor-pointer">
                            {loading ? 'SENDING...' : 'SEND MESSAGE'}
                          </button>
                          <button type="button" onClick={() => setIsExpanded(false)} className="px-8 h-[56px] bg-gray-200 hover:bg-gray-300 text-[var(--near-black)] rounded-[10px] text-[12px] font-bold tracking-widest uppercase transition-colors cursor-pointer">
                            Close
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>

          <div className="flex-1 min-h-[40px]"></div>

          {/* FOOTER IN FLOW */}
          <div className="w-full px-[50px] mt-auto">
            <div className="w-full h-[1px] bg-white/20" />
            <footer className="w-full py-6 flex justify-between items-center relative z-20">
              <div className="font-[var(--font-sans)] text-[12px] font-bold tracking-[0.15em] uppercase text-white">
                © 2026 AAYUSH BARIK
              </div>
              <div className="font-[var(--font-sans)] text-[12px] font-bold tracking-[0.15em] uppercase text-white absolute left-1/2 -translate-x-1/2">
                FULL-STACK DEVELOPER
              </div>
              <button onClick={handleScrollToTop} className="px-4 py-2 bg-white text-[var(--near-black)] rounded-full font-[var(--font-sans)] text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 transition-transform hover:scale-105 shadow-sm cursor-pointer">
                RETURN TO TOP <ArrowUp className="w-3 h-3" />
              </button>
            </footer>
          </div>
        </div>

      </div>

      {/* 
        MOBILE LAYOUT (below lg): 
        Flow layout for smaller screens. 
      */}
      <div className="lg:hidden w-full relative z-10 flex flex-col flex-1">
        
        {/* UPPER OFF-WHITE AREA (Mobile) */}
        <div className="relative w-full bg-[#F4F1EB] pt-24 pb-20 z-10 flex flex-col items-center overflow-hidden">
          
          <div className="flex flex-col items-center gap-3 relative z-20 w-full px-6 mb-8">
            <div className="px-6 py-1.5 rounded-full border border-[#063FF4] text-[#063FF4] text-[10px] font-bold tracking-widest uppercase bg-transparent">
              06 / CONTACT
            </div>
            <button 
            onClick={handleScrollToCertifications}
            className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-[#063FF4] text-white rounded-full border border-[#F4F1EB] text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:bg-blue-700 transition-colors mt-4"
          >
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            <span>Back to Certifications</span>
          </button>
          </div>

          <div className="text-center relative z-20 w-full px-6 mb-8">
            <p className="font-[var(--font-sans)] text-[9px] text-[var(--medium-grey)] font-bold tracking-[0.1em] uppercase mb-2">
              MEANINGFUL PRODUCTS START WITH A CONVERSATION
            </p>
            <p className="font-[var(--font-sans)] text-[9px] text-[var(--medium-grey)] font-bold tracking-[0.1em] uppercase mb-4">
              FULL-STACK COLLABORATION • IDEAS TO REALITY
            </p>
            <div className="font-[var(--font-serif)] italic text-2xl text-[var(--near-black)] font-normal">
              let's build something useful
            </div>
          </div>

          <div className="relative w-full flex justify-center items-center mt-12 z-10 pointer-events-none">
            <div className="absolute right-[5%] top-[10%] w-32 h-32 bg-[#063FF4] rounded-full z-0" />
            <h1 className="font-[var(--font-display)] font-black text-[22vw] leading-[0.75] text-[var(--near-black)] m-0 relative z-10 w-full text-center tracking-tighter">
              CONTACT
            </h1>
          </div>
        </div>

        {/* LOWER ELECTRIC BLUE AREA (Mobile) */}
        <div className="relative w-full flex-1 bg-[#063FF4] pt-24 pb-12 px-6 z-20">
          
          {/* Background Oversized AAYUSH (Mobile) */}
          <div className="absolute inset-0 flex items-start justify-center overflow-hidden pointer-events-none z-0 pt-[210px]">
            <h1 className="font-[var(--font-display)] font-black text-[20vw] text-black opacity-[0.12] leading-none whitespace-nowrap select-none w-full text-center tracking-tighter">
              AAYUSH
            </h1>
          </div>

          <div className="absolute top-[-72px] left-[46%] -translate-x-1/2 z-30 pointer-events-none">
            <img 
              src={profileImage} 
              alt="Aayush Barik" 
              className="w-[390px] max-w-[86vw] h-auto object-contain drop-shadow-xl"
            />
          </div>

          <div className="relative z-40 w-full flex flex-col gap-12 mt-[208px]">
            
            {/* Connect Section (Mobile) */}
            <div className="w-full flex flex-col">
              <h3 className="font-[var(--font-sans)] text-[12px] font-bold text-white tracking-widest uppercase mb-4">
                CONNECT WITH ME
              </h3>
              <p className="font-[var(--font-sans)] text-[14px] text-white font-normal leading-[1.4] mb-8">
                Open to projects, roles and<br/>meaningful collaborations.
              </p>

              <div className="flex flex-col gap-3 mb-8">
                <SocialIcon Icon={FaGithub} href="https://github.com/AayushBarik07" label="GITHUB" />
                <SocialIcon Icon={FaLinkedin} href="https://www.linkedin.com/in/aayush-barik-49882b247/" label="LINKEDIN" />
                <SocialIcon Icon={FaTwitter} href="https://x.com/aayush_barik" label="X / TWITTER" />
                
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-10 h-10 bg-white rounded-[10px] flex items-center justify-center text-[var(--near-black)] shadow-sm shrink-0" onClick={handleCopy}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <span className="font-[var(--font-sans)] text-xs font-bold text-white">superbsup45@gmail.com</span>
                    <button 
                      onClick={handleCopy}
                      className="flex items-center justify-center px-2 py-0.5 border border-white rounded-[6px] text-[9px] font-bold text-white uppercase"
                    >
                      {isCopied ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1fd655]"></span>
                </span>
                <span className="font-[var(--font-sans)] text-[10px] font-bold tracking-widest text-white uppercase">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
            </div>

            {/* Expandable Form (Mobile) */}
            <div className="w-full flex flex-col items-end pb-8">
              
              <div className="h-[20px] mb-[12px] flex items-end justify-end w-full">
                {!isExpanded && (
                  <div className="flex items-center gap-2 text-white font-[var(--font-sans)] text-[9px] font-bold tracking-widest uppercase cursor-pointer" onClick={() => setIsExpanded(true)}>
                    CLICK TO EXPAND <ArrowDownRight className="w-3 h-3" />
                  </div>
                )}
              </div>

              <motion.div 
                layout
                className="w-full bg-[#F4F1EB] rounded-[12px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden text-left relative"
              >
                <div className="p-6 pb-4 cursor-pointer relative" onClick={() => !isExpanded && setIsExpanded(true)}>
                  <h4 className="font-[var(--font-sans)] text-[9px] font-bold text-black tracking-[0.1em] uppercase mb-2">
                    HAVE A PROJECT OR OPPORTUNITY?
                  </h4>
                  <div className="pr-[60px]">
                    <h3 className="font-[var(--font-display)] font-black text-4xl text-[var(--near-black)] uppercase tracking-tight m-0 leading-none mb-3">
                      LET'S TALK
                    </h3>
                  </div>
                  {!isExpanded && (
                    <p className="font-[var(--font-sans)] text-sm text-gray-500 mb-6">
                      Open the full contact form
                    </p>
                  )}
                  
                  <div className="absolute top-6 right-6 z-50">
                    {!isExpanded ? (
                      <button type="button" className="w-12 h-12 bg-[#063FF4] rounded-full flex items-center justify-center text-white shadow-md cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsExpanded(true); }}>
                        <Plus className="w-5 h-5" />
                      </button>
                    ) : (
                      <button type="button" className="w-12 h-12 bg-[#063FF4] rounded-full flex items-center justify-center text-white shadow-md cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}>
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {!isExpanded && (
                    <motion.div 
                      initial={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 overflow-hidden"
                    >
                      <div className="w-full h-[1px] bg-gray-300 mb-4" />
                      <div className="font-[var(--font-sans)] text-xs text-gray-500 mb-6 capitalize leading-relaxed">
                        Name • Email • Subject • Message
                      </div>
                      <a href="mailto:superbsup45@gmail.com" className="font-[var(--font-sans)] text-[10px] font-bold tracking-wider uppercase text-[#063FF4] flex items-center gap-1 w-max" onClick={e => e.stopPropagation()}>
                        EMAIL ME DIRECTLY <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </motion.div>
                  )}

                  {isExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="px-6 pb-6 overflow-hidden"
                    >
                      <form className="flex flex-col gap-4 mt-2" onSubmit={handleSendEmail}>
                        {sent && <div className="p-3 bg-green-100 text-green-700 rounded-lg text-sm font-bold text-center">Message sent successfully!</div>}
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm font-bold text-center">{error}</div>}
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-3 bg-white border border-gray-200 rounded-lg font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-3 bg-white border border-gray-200 rounded-lg font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="w-full p-3 bg-white border border-gray-200 rounded-lg font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4]" required />
                        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={4} className="w-full p-3 bg-white border border-gray-200 rounded-lg font-[var(--font-sans)] text-sm focus:outline-none focus:border-[#063FF4] resize-none" required></textarea>
                        
                        <div className="flex flex-col gap-2 mt-2">
                          <button type="submit" disabled={loading} className="w-full py-3 bg-[#063FF4] text-white rounded-lg text-xs font-bold tracking-widest uppercase shadow-sm disabled:opacity-50 cursor-pointer">
                            {loading ? 'SENDING...' : 'SEND MESSAGE'}
                          </button>
                            <button type="button" onClick={() => setIsExpanded(false)} className="w-full py-3 bg-gray-200 text-[var(--near-black)] rounded-lg text-xs font-bold tracking-widest uppercase cursor-pointer">
                            Close
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

          </div>
        </div>

        {/* FOOTER (Mobile) */}
        <div className="w-full bg-[#063FF4] relative z-30 flex-1 flex flex-col justify-end">
          <div className="w-full border-t border-white/20 py-8 px-6 text-center flex flex-col items-center gap-4 mt-auto">
            <div className="font-[var(--font-sans)] text-[10px] font-bold tracking-widest uppercase text-white">
              FULL-STACK DEVELOPER
            </div>
            <div className="font-[var(--font-sans)] text-[10px] font-bold tracking-widest uppercase text-white/80">
              © 2026 AAYUSH BARIK
            </div>
            <button onClick={handleScrollToTop} className="mt-2 px-4 py-2 bg-white text-[var(--near-black)] rounded-full font-[var(--font-sans)] text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 shadow-sm cursor-pointer">
              RETURN TO TOP <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

function SocialIcon({ Icon, href, label }) {
  return (
    <div className="flex items-center gap-3 group">
      <a href={href} target="_blank" rel="noreferrer" className="w-[40px] h-[40px] bg-white rounded-[10px] flex items-center justify-center text-[var(--near-black)] shadow-sm shrink-0 hover:bg-gray-50 transition-colors cursor-pointer">
        <Icon className="w-5 h-5" />
      </a>
      <span className="font-[var(--font-sans)] text-[15px] font-bold tracking-widest text-white uppercase cursor-default">{label}</span>
    </div>
  );
}