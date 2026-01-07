import React from "react";

const GlowButton = ({ children, primary = false }) => {
  const baseStyles =
    "px-8 py-3 rounded-full font-medium transition-all duration-300 ease-out transform hover:-translate-y-1";

  const variants = primary
    ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_35px_rgba(37,99,235,0.6)]"
    : "bg-white/20 text-slate-800 hover:bg-white/40 shadow-sm hover:shadow-md backdrop-blur-sm border border-white/30";

  return <button className={`${baseStyles} ${variants}`}>{children}</button>;
};

export default GlowButton;
