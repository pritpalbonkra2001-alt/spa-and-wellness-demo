"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image as DreiImage } from "@react-three/drei";
import * as THREE from "three";

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

/* The real spa photos, placed as angled panels in 3D space. */
const PANELS: {
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number];
}[] = [
  {
    url: U("1540555700478-4be289fbecef"), // arched treatment room
    position: [-3.05, 0.15, -0.6],
    rotation: [0, 0.4, 0.02],
    scale: [2.3, 3.1],
  },
  {
    url: U("1600334129128-685c5582fd35"), // hot stone ritual
    position: [0, -0.1, -1.2],
    rotation: [0, 0, 0],
    scale: [3.0, 3.9],
  },
  {
    url: U("1571902943202-507ec2618e8f"), // thermal pool at dusk
    position: [3.15, 0.25, -0.5],
    rotation: [0, -0.4, -0.02],
    scale: [2.3, 3.0],
  },
];

/* Tilts the whole collage toward the cursor — perspective only, no idle motion. */
function PanelGroup() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.14,
      0.06,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.08,
      0.06,
    );
  });

  return (
    <group ref={group}>
      {PANELS.map((p) => (
        <DreiImage
          key={p.url}
          url={p.url}
          position={p.position}
          rotation={p.rotation}
          scale={p.scale}
          radius={0.16}
          transparent
        />
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <PanelGroup />
      </Suspense>
    </Canvas>
  );
}
