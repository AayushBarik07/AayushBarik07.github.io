import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useVelocity, useAnimationFrame } from 'framer-motion';

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth position for outer ring (trailing)
  const springConfig = { stiffness: 300, damping: 28, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Velocity-based stretching
  const velocityX = useVelocity(smoothX);
  const velocityY = useVelocity(smoothY);

  const stretchX = useMotionValue(1);
  const stretchY = useMotionValue(1);
  const angle = useMotionValue(0);

  // Smooth the stretch and angle values
  const smoothStretchX = useSpring(stretchX, { stiffness: 400, damping: 30 });
  const smoothStretchY = useSpring(stretchY, { stiffness: 400, damping: 30 });
  const smoothAngle = useSpring(angle, { stiffness: 400, damping: 30 });

  useAnimationFrame(() => {
    if (isHovering) {
      stretchX.set(1);
      stretchY.set(1);
      angle.set(0);
      return;
    }

    const vx = velocityX.get();
    const vy = velocityY.get();
    
    // Compute speed and clamp to 0-1 range
    const speed = Math.sqrt(vx * vx + vy * vy);
    const normalizedSpeed = Math.min(speed / 1000, 1);
    
    // Elongate in direction of travel, squish perpendicularly
    stretchX.set(1 + normalizedSpeed * 0.4);
    stretchY.set(1 - normalizedSpeed * 0.2);
    
    // Rotate to match direction of travel
    if (speed > 10) {
      const theta = Math.atan2(vy, vx);
      angle.set(theta * (180 / Math.PI));
    }
  });

  useEffect(() => {
    // Device detection: only enable on fine-pointer devices (like mice/trackpads)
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
          setHoverLabel(hoverEl.getAttribute('data-cursor'));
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

  // Variants for Outer Ring
  const ringVariants = {
    default: {
      width: 34,
      height: 34,
      backgroundColor: 'transparent',
      borderWidth: 2,
    },
    click: {
      width: 26,
      height: 26,
      backgroundColor: 'transparent',
      borderWidth: 2,
    },
    hover: {
      width: 88,
      height: 88,
      backgroundColor: '#fff', // Filled white pill to invert background
      borderWidth: 0,
    }
  };

  // Variants for Inner Dot
  const dotVariants = {
    default: { scale: 1, opacity: 1 },
    click: { scale: 1.8, opacity: 1 },
    hover: { scale: 0, opacity: 0 }
  };

  const ringState = isHovering ? 'hover' : isClicked ? 'click' : 'default';
  const dotState = isHovering ? 'hover' : isClicked ? 'click' : 'default';

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[9999] mix-blend-difference" 
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.2s' }}
    >
      {/* Outer Ring */}
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full border-white text-black"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          scaleX: isHovering ? 1 : smoothStretchX,
          scaleY: isHovering ? 1 : smoothStretchY,
          rotate: isHovering ? 0 : smoothAngle,
        }}
        variants={ringVariants}
        animate={ringState}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Label (visible only on hover) */}
        <motion.span
          className="text-[10px] font-bold tracking-widest uppercase whitespace-nowrap"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.5 }}
          transition={{ duration: 0.2 }}
        >
          {hoverLabel}
        </motion.span>
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="absolute top-0 left-0 w-[6px] h-[6px] bg-white rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%'
        }}
        variants={dotVariants}
        animate={dotState}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      />
    </div>
  );
}
