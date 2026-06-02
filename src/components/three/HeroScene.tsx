"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

/* A single smooth, flattened spa stone. */
function Stone({
  position,
  scale = 1,
  color,
  speed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  color: string;
  speed?: number;
}) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.1}>
      <mesh position={position} scale={[scale, scale * 0.42, scale]} castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color={color}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>
    </Float>
  );
}

/* Rippling oil / water surface using a distorted material. */
function OilSurface() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.04;
    }
  });
  return (
    <mesh ref={ref} position={[0, -1.4, 0]} rotation={[-Math.PI / 2.1, 0, 0]}>
      <circleGeometry args={[4.2, 96]} />
      <MeshDistortMaterial
        color="#D8B9A6"
        roughness={0.12}
        metalness={0.2}
        distort={0.32}
        speed={1.1}
      />
    </mesh>
  );
}

/* A floating glass drop for a touch of refined depth. */
function GlassDrop() {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh position={[1.7, 0.6, 0.5]} scale={0.62}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.08}
          transmission={1}
          ior={1.3}
          chromaticAberration={0.04}
          backside
          color="#F3EEE6"
        />
      </mesh>
    </Float>
  );
}

/* Lerp the whole scene gently toward the cursor for soft parallax. */
function ParallaxGroup({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.3,
      0.04,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.18,
      0.04,
    );
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.6, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        {/* warm, soft key + fill lighting */}
        <ambientLight intensity={0.6} color="#F3EEE6" />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.6}
          color="#FBE9D6"
          castShadow
        />
        <pointLight position={[-4, 2, -2]} intensity={20} color="#C3CDB9" />
        <pointLight position={[2, -2, 3]} intensity={12} color="#D8B9A6" />

        <ParallaxGroup>
          <Stone position={[-1.6, 0.3, 0]} scale={1.25} color="#A89A88" speed={0.8} />
          <Stone position={[0.2, -0.2, 0.4]} scale={1.6} color="#5C5046" speed={1.1} />
          <Stone position={[1.3, 0.9, -0.6]} scale={0.85} color="#E4DACB" speed={1.3} />
          <GlassDrop />
          <OilSurface />
        </ParallaxGroup>
      </Suspense>
    </Canvas>
  );
}
