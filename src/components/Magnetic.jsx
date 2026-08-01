import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Magnetic({ 
  children, 
  strength = 0.35, 
  range = 60,
  className = ""
}) {
  const ref = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 14, mass: 0.4 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;

      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      const maxDimension = Math.max(width, height);
      const activationRadius = (maxDimension / 2) + range;

      if (distance < activationRadius) {
        setIsHovering(true);
        // Apply magnetic pull scaled by strength
        x.set(distanceX * strength);
        y.set(distanceY * strength);
      } else {
        setIsHovering(false);
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [range, strength, x, y]);

  const handleMouseLeave = () => {
    setIsHovering(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
      style={{ x: smoothX, y: smoothY }}
      animate={{ opacity: isHovering ? 0.7 : 1 }}
      transition={{ opacity: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  );
}
