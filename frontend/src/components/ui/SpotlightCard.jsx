import React, { useRef, useState } from "react";

const SpotlightCard = ({ children, className = "", popular = false }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-3xl border transition-all duration-300 ${
        popular
          ? "border-blue-400/50 bg-white/10 scale-[1.02] shadow-[0_0_50px_rgba(59,130,246,0.15)]"
          : "border-white/20 bg-white/5 hover:border-white/40"
      } ${className}`}
    >
      {/* The Moving Spotlight Gradient */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`,
        }}
      />

      {/* Popular Badge (Golden/Blue Glow) */}
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            Most Popular
          </div>
        </div>
      )}

      <div className="relative h-full">{children}</div>
    </div>
  );
};

export default SpotlightCard;
