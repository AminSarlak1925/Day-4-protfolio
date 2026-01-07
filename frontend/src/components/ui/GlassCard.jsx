import React from "react";

const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`
      relative overflow-hidden
      bg-white/10 backdrop-blur-[16px] 
      border border-glass-border 
      shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]
      ${className}
    `}
    >
      {/* Noise texture overlay for realism (optional) */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;
