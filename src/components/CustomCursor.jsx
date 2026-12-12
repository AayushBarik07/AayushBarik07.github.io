import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 650, damping: 38, mass: 0.35 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)');
    setIsPointer(mql.matches);

    const handleMqlChange = (e) => setIsPointer(e.matches);
    mql.addEventListener('change', handleMqlChange);

    return () => mql.removeEventListener('change', handleMqlChange);
  }, []);

  useEffect(() => {
    if (!isPointer) {
      document.body.classList.remove('hide-native-cursor');
      return;
    }

    document.body.classList.add('hide-native-cursor');

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target;
      if (target && target.closest) {
        const hoverEl = target.closest('[data-cursor]');
        if (hoverEl) {
          setIsHovering(true);
          setHoverLabel(hoverEl.getAttribute('data-cursor') || '');
        } else {
          setIsHovering(false);
          setHoverLabel('');
        }
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseLeave = () => {
      setIsVisible(false);
      mouseX.set(-100);
      mouseY.set(-100);
    };

    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('hide-native-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isPointer, mouseX, mouseY]);

  if (!isPointer) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.15s ease-out' }}
    >
      <motion.div
        className="absolute top-0 left-0"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-3px',
          translateY: '-3px',
          transformOrigin: '4px 4px',
        }}
        animate={{
          scale: isClicked ? 0.85 : isHovering ? 1.12 : 1,
          rotate: isClicked ? -4 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.32))' }}
        >
          <defs>
            <linearGradient id="cursorBodyGrad" x1="6" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2E3035" />
              <stop offset="45%" stopColor="#141518" />
              <stop offset="100%" stopColor="#050506" />
            </linearGradient>
            <radialGradient id="cursorHighlightGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13 12) rotate(42) scale(22 14)">
              <stop offset="0%" stopColor="rgba(255,255,255,0.26)" />
              <stop offset="60%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
            <linearGradient id="cursorRimGrad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
            </linearGradient>
          </defs>

          {/* Rounded 3D boomerang pointer */}
          <path
            d="M 4.5 7.5 C 3.8 4.6 5.6 3.2 8.5 4.0 L 39.5 13.8 C 43.2 15.0 43.4 18.4 39.8 20.0 L 29.2 24.4 C 26.8 25.4 25.4 26.8 24.4 29.2 L 20.0 39.8 C 18.4 43.4 15.0 43.2 13.8 39.5 Z"
            fill="url(#cursorBodyGrad)"
            stroke="url(#cursorRimGrad)"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />

          {/* Soft 3D top-left bevel specular highlight */}
          <path
            d="M 6.5 8.2 C 6.0 6.2 7.1 5.3 9.1 5.9 L 37.2 14.8 C 38.6 15.3 38.7 16.4 37.3 17.0 L 26.8 21.4 C 24.0 22.6 22.6 24.0 21.4 26.8 L 17.0 37.3 C 16.4 38.7 15.3 38.6 14.8 37.2 Z"
            fill="url(#cursorHighlightGrad)"
          />
        </svg>

        {/* Optional hover label pill for [data-cursor] targets */}
        {isHovering && hoverLabel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
            className="ml-6 -mt-1 px-2.5 py-1 rounded-full bg-[#090A0C] text-[#EAE5DB] border border-white/20 text-[9px] font-bold tracking-widest uppercase whitespace-nowrap shadow-md"
          >
            {hoverLabel}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
