import React from 'react';

export default function SectionHeading({ badge, title, description, align = 'center', light = false }) {
  const isCenter = align === 'center';
  
  return (
    <div className={`mb-6 sm:mb-10 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest mb-3 ${
          light 
            ? 'bg-accent-400/15 border border-accent-400/40 text-accent-300' 
            : 'bg-accent-100 border border-accent-300 text-navy-950'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
          <span>{badge}</span>
        </div>
      )}
      <h2 className={`font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-2 sm:mb-3 leading-tight ${
        light ? 'text-white' : 'text-navy-950'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`text-xs sm:text-base leading-relaxed ${
          light ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}

