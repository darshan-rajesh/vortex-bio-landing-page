import React from 'react';

interface SectionLabelProps {
  number?: string;
  text: string;
  dark?: boolean;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  text,
  dark = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase border ${
      dark 
        ? 'bg-slate-900/80 text-cyan-400 border-cyan-500/30' 
        : 'bg-slate-100 text-slate-700 border-slate-200'
    } ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
      {number && <span className="text-slate-400 font-semibold">{number} //</span>}
      <span className="font-semibold">{text}</span>
    </div>
  );
};
