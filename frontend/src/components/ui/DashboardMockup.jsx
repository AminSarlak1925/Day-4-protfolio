import React from "react";
import GlassCard from "./GlassCard"; // Reusing your existing component

const DashboardMockup = () => {
  return (
    <GlassCard className="w-full h-full p-6 bg-white/5 border-white/20">
      {/* Header of the fake dashboard */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        <div className="text-xs font-mono text-slate-500">LIVE DATA STREAM</div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-3 gap-4 h-[300px]">
        {/* Column 1: Stats */}
        <div className="col-span-1 space-y-4">
          <div className="p-4 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">
            <p className="text-xs text-blue-200 uppercase tracking-wider">
              Active Users
            </p>
            <h3 className="text-2xl font-bold text-white mt-1">24.5k</h3>
            <div className="w-full h-1 bg-white/10 rounded-full mt-3 overflow-hidden">
              <div className="w-[70%] h-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/10">
            <p className="text-xs text-purple-200 uppercase tracking-wider">
              Latency
            </p>
            <h3 className="text-2xl font-bold text-white mt-1">12ms</h3>
            <div className="flex gap-1 mt-3">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div
                  key={i}
                  className={`h-4 w-1 bg-purple-400/${i * 10} rounded-full`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 & 3: Main Graph Area */}
        <div className="col-span-2 relative bg-gradient-to-br from-white/5 to-transparent rounded-xl border border-white/10 p-4 flex flex-col justify-end">
          {/* Simulated Line Graph using SVG */}
          <svg
            className="w-full h-32 overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,50 Q40,10 80,40 T160,30 T240,60 T320,10 V100 H0 Z"
              fill="url(#gradient)"
            />
            <path
              d="M0,50 Q40,10 80,40 T160,30 T240,60 T320,10"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Floating Data Point */}
            <circle
              cx="240"
              cy="60"
              r="6"
              fill="white"
              className="animate-pulse"
            />
          </svg>

          <div className="absolute top-4 right-4 text-right">
            <p className="text-sm font-medium text-white">Revenue Flow</p>
            <p className="text-xs text-slate-300">+128% vs last week</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default DashboardMockup;
