import React from "react";
import { motion } from "framer-motion";
import Layout from "../components/layout/Layout";
import Navbar from "../components/layout/Navbar";
import GlassCard from "../components/ui/GlassCard";
import SpotlightCard from "../components/ui/SpotlightCard"; // Reusing your luxury card
import GlowButton from "../components/ui/GlowButton";

// Data for the team
const teamMembers = [
  { name: "Elena R.", role: "Founder & CEO", color: "bg-blue-400" },
  { name: "Marcus T.", role: "Head of Engineering", color: "bg-purple-400" },
  { name: "Sarah K.", role: "Product Design", color: "bg-pink-400" },
  { name: "David L.", role: "Systems Architect", color: "bg-emerald-400" },
];

// Data for the timeline
const history = [
  {
    year: "2023",
    title: "The Spark",
    desc: "Started as a single script to visualize server loads.",
  },
  {
    year: "2024",
    title: "Seed Round",
    desc: "Raised $4M to build the refractive engine.",
  },
  {
    year: "2025",
    title: "Global Scale",
    desc: "Now processing 10B+ data points daily.",
  },
];

const AboutPage = () => {
  return (
    <Layout>
      <Navbar />

      <div className="relative pt-32 pb-20 px-6 min-h-screen overflow-hidden">
        {/* --- HERO SECTION --- */}
        <div className="max-w-5xl mx-auto text-center mb-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-6"
          >
            <span className="py-1 px-4 rounded-full border border-blue-200 bg-blue-50/50 text-blue-600 text-xs font-bold tracking-widest uppercase backdrop-blur-md">
              Our Manifesto
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter text-slate-900 leading-[0.9]"
          >
            We build for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 opacity-90">
              Seekers of Truth.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            The world is drowning in data but starving for wisdom. Prism exists
            to make the complex clear, the opaque transparent, and the
            impossible visible.
          </motion.p>
        </div>

        {/* --- STATS GLASS STRIP --- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-32"
        >
          <GlassCard className="p-8 md:p-12 rounded-[2rem] bg-white/20 border-white/30">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
              {[
                { label: "Founded", value: "2023" },
                { label: "Team Size", value: "42" },
                { label: "Open Source", value: "100%" },
                { label: "Uptime", value: "99.99%" },
              ].map((stat) => (
                <div key={stat.label} className="px-4">
                  <div className="text-4xl font-bold text-slate-800 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* --- THE TIMELINE --- */}
        <div className="max-w-4xl mx-auto mb-32 relative">
          {/* The vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent -translate-x-1/2" />

          <div className="space-y-24">
            {history.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse text-right"
                }`}
              >
                {/* Text Side */}
                <div className="flex-1">
                  <div className="text-6xl font-black text-slate-200/50 mb-2">
                    {item.year}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 mt-2">{item.desc}</p>
                </div>

                {/* The Node */}
                <div className="relative z-10">
                  <div className="w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
                  <div className="absolute inset-0 w-4 h-4 rounded-full bg-blue-400 animate-ping opacity-20" />
                </div>

                {/* Empty Spacer Side */}
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- TEAM GRID (HOLOGRAPHIC STYLE) --- */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900">
              The Architects
            </h2>
            <p className="text-slate-500 mt-4">
              The minds behind the refraction.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <SpotlightCard className="group h-[350px] relative overflow-hidden bg-white/10 backdrop-blur-sm border-white/20">
                  {/* Abstract Avatar Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                    <div
                      className={`w-32 h-32 rounded-full ${member.color} blur-[60px] animate-pulse`}
                    />
                  </div>

                  {/* Content positioned at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white/80 to-transparent pt-20">
                    <h3 className="text-xl font-bold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-blue-600 mb-4">
                      {member.role}
                    </p>

                    {/* Micro-interaction Social Links */}
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center hover:bg-white cursor-pointer transition-colors text-slate-600">
                        𝕏
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center hover:bg-white cursor-pointer transition-colors text-slate-600">
                        in
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- BIG CTA --- */}
        <div className="text-center max-w-2xl mx-auto py-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-800">
            Ready to join the movement?
          </h2>
          <GlowButton primary>View Careers</GlowButton>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
