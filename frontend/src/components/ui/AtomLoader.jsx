import React from "react";

const AtomLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Nucleus */}
        <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10 animate-pulse" />

        {/* Orbital Rings - using varying rotation for 3D effect */}
        {[0, 60, 120].map((deg, i) => (
          <div
            key={i}
            className="absolute w-full h-full border-[1px] border-blue-300/40 rounded-full"
            style={{
              transform: `rotate(${deg}deg)`,
              animation: `spin 3s linear infinite`,
            }}
          >
            {/* Electron */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full shadow-sm" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AtomLoader;
