import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
// REMOVED: import Layout ...
// REMOVED: import Navbar ...
import GlassPrism from "../components/3d/GlassPrism";
import DashboardMockup from "../components/ui/DashboardMockup";
import GlowButton from "../components/ui/GlowButton";

const ProductPage = () => {
  return (
    // REMOVED: <Layout> wrapper
    // REMOVED: <Navbar /> component

    // We keep this main container div because it handles the padding (pt-24)
    // that prevents content from going behind the fixed Navbar.
    <div className="relative min-h-screen pt-24 px-6 lg:px-12 flex flex-col lg:flex-row gap-12 max-w-[1400px] mx-auto">
      {/* LEFT SIDE: Content & Complex UI */}
      <div className="flex-1 flex flex-col justify-center z-10 space-y-12 py-10">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight">
            The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              Crystal Engine
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-md leading-relaxed">
            Our core processing unit visualizes complex data streams in
            real-time. Built on a refractive architecture that maintains 100%
            transparency.
          </p>
          <div className="flex gap-4 pt-2">
            <GlowButton primary>Request Access</GlowButton>
            <GlowButton>Read Docs</GlowButton>
          </div>
        </div>

        {/* The Complex UI Component */}
        <div className="w-full max-w-xl perspective-1000 hover:scale-[1.02] transition-transform duration-500 ease-out">
          <div className="transform rotate-y-2 rotate-x-2">
            <DashboardMockup />
          </div>
        </div>

        {/* Feature List (Grid) */}
        <div className="grid grid-cols-2 gap-6">
          <div className="p-4 rounded-lg bg-white/40 border border-white/40 backdrop-blur-sm">
            <h4 className="font-bold text-slate-800">Zero Opacity</h4>
            <p className="text-sm text-slate-500 mt-1">
              See through the noise with clear metrics.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-white/40 border border-white/40 backdrop-blur-sm">
            <h4 className="font-bold text-slate-800">Light Speed</h4>
            <p className="text-sm text-slate-500 mt-1">
              Data transmission at the speed of light.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: 3D Scene */}
      <div className="flex-1 h-[50vh] lg:h-auto lg:min-h-[80vh] relative">
        {/* Glass Panel behind the 3D object for contrast */}
        <div className="absolute inset-4 bg-gradient-to-tr from-white/10 to-blue-50/10 rounded-[40px] border border-white/20 backdrop-blur-sm -z-10" />

        {/* The Canvas */}
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight
              position={[10, 10, 10]}
              angle={0.15}
              penumbra={1}
              intensity={1}
            />
            <pointLight position={[-10, -10, -10]} intensity={1} />

            {/* Environment is critical for glass reflections */}
            <Environment preset="city" />

            <Suspense fallback={null}>
              <GlassPrism />
            </Suspense>

            <ContactShadows
              position={[0, -2, 0]}
              opacity={0.5}
              scale={10}
              blur={2.5}
              far={4}
              color="#1e3a8a"
            />
          </Canvas>
        </div>

        {/* Decorative floating labels in the 3D space */}
        <div className="absolute top-[20%] right-[10%] bg-white/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-600 shadow-lg animate-bounce">
          Refractive Index: 1.5
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
