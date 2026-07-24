import React, { forwardRef } from 'react';

const SkillBubble = forwardRef(({ skill, style }, ref) => {
  const isBlue = skill.category === 'backend' && skill.main;

  return (
    <div
      ref={ref}
      style={{
        ...style,
        position: 'absolute',
        top: 0,
        left: 0,
        willChange: 'transform',
        userSelect: 'none',
      }}
      className={`
        flex items-center justify-center gap-2 
        h-[46px] lg:h-[56px] px-4 lg:px-5
        rounded-[30px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] 
        whitespace-nowrap font-[var(--font-sans)]
        cursor-grab active:cursor-grabbing
        border
        ${isBlue 
          ? 'bg-[var(--electric-blue)] text-white border-white/20' 
          : 'bg-white text-[var(--near-black)] border-[#E5E2DC]'
        }
      `}
    >
      <skill.icon className="w-5 h-5 lg:w-6 lg:h-6" />
      <span className="text-[12px] lg:text-[15px] font-bold tracking-tight">
        {skill.name}
      </span>
    </div>
  );
});

SkillBubble.displayName = 'SkillBubble';

export default SkillBubble;
