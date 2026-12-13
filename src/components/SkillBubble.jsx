import React, { forwardRef } from 'react';

const CATEGORY_STYLES = {
  language: 'bg-[#EAE5DB] text-[#090A0C] border-[#D5CFC3]',
  frontend: 'bg-[#C7D7FE] text-[#051B78] border-[#A4BCFD]',
  backend: 'bg-[#051B78] text-[#F2EBDD] border-white/25',
  cloud: 'bg-white text-[#063FF4] border-[#DBEAFE]',
  testing: 'bg-[#1E293B] text-[#F2EBDD] border-white/20',
  tool: 'bg-[#090A0C] text-[#EAE5DB] border-white/20',
};

const SkillBubble = forwardRef(({ skill, style }, ref) => {
  const categoryStyle = CATEGORY_STYLES[skill.category] || 'bg-[#EAE5DB] text-[var(--near-black)] border-[#D5CFC3]';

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
        flex items-center justify-center gap-1.5 
        h-[36px] lg:h-[42px] px-3.5 lg:px-4
        rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.08)] 
        whitespace-nowrap font-[var(--font-sans)]
        cursor-grab active:cursor-grabbing
        border
        ${categoryStyle}
      `}
    >
      <skill.icon className="w-4 h-4 lg:w-[18px] lg:h-[18px]" />
      <span className="text-[11px] lg:text-[13px] font-semibold tracking-tight">
        {skill.name}
      </span>
    </div>
  );
});

SkillBubble.displayName = 'SkillBubble';

export default SkillBubble;
