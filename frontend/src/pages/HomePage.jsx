import React from "react";
import Hero from "../components/sections/Hero";
import GlassCard from "../components/ui/GlassCard";

const HomePage = () => {
  return (
    <>
      <Hero />

      {/* Example: A secondary section for the Home Page */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <GlassCard className="p-12 text-center rounded-3xl bg-white/30">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Ready to clear the fog?
            </h2>
            <p className="text-slate-600 mb-8">
              Join 4,000+ teams using Prism today.
            </p>
            {/* You can reuse GlowButton here */}
          </GlassCard>
        </div>
      </section>
    </>
  );
};

export default HomePage;
