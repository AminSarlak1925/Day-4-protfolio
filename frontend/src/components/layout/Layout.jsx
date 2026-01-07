import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden font-sans text-slate-800 selection:bg-blue-200">
      {/* Ambient Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[100px] animate-float" />
      <div className="fixed bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[120px]" />
      <div className="fixed top-[40%] left-[30%] w-[300px] h-[300px] bg-sky-200/20 rounded-full blur-[80px]" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Layout;
