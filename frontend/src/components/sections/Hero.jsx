import React from "react";
import GlassCard from "../ui/GlassCard";
import GlowButton from "../ui/GlowButton";
import heroImage from "../../assets/002.png";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              v2.0 is live
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Clarity for your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                entire workflow.
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Experience the transparency of open collaboration. Our platform
              brings your team together in a unified, frictionless environment.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <GlowButton primary>Get Started Free</GlowButton>
              <GlowButton>View Demo</GlowButton>
            </div>

            {/* Social Proof (Mini Glass Cards) */}
            <div className="pt-8 flex gap-6 text-slate-400">
              {/* Placeholders for client logos */}
              <div className="h-8 w-24 bg-slate-400/20 rounded mix-blend-multiply" />
              <div className="h-8 w-24 bg-slate-400/20 rounded mix-blend-multiply" />
              <div className="h-8 w-24 bg-slate-400/20 rounded mix-blend-multiply" />
            </div>
          </div>

          {/* Right Column: The Visual */}
          <div className="relative perspective-1000">
            {/* Background decorative blob behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-full blur-[80px] opacity-40 -z-10 transform scale-90" />

            {/* The Floating Hero Image */}
            <div className="animate-float">
              <GlassCard className="rounded-[20px] p-2 bg-white/40">
                <img
                  src={heroImage}
                  alt="Dashboard Preview"
                  className="w-full h-auto rounded-[16px] shadow-2xl border border-white/50"
                />

                {/* Floating Elements (Micro-interactions) */}
                <GlassCard className="absolute -left-8 bottom-12 p-4 rounded-xl animate-[float_4s_ease-in-out_infinite_1s] bg-white/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      ✓
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Task Status</p>
                      <p className="font-bold text-slate-800">Completed</p>
                    </div>
                  </div>
                </GlassCard>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
