import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";

const GlassPrism = () => {
  const mesh = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Slow, hypnotic rotation
    mesh.current.rotation.x = time * 0.2;
    mesh.current.rotation.y = time * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={mesh} scale={2.8}>
        {/* Icosahedron geometry gives us nice facets to catch light */}
        <icosahedronGeometry args={[1, 0]} />

        {/* The "Real" Glass Material */}
        <MeshTransmissionMaterial
          backside={true}
          samples={4} // Quality of refraction
          resolution={512}
          thickness={0.5}
          roughness={0.1}
          anisotropy={1}
          chromaticAberration={0.05} // Adds that rainbow prism effect at edges
          color="#a5b4fc" // Light Indigo tint
        />
      </mesh>
    </Float>
  );
};

export default GlassPrism;
