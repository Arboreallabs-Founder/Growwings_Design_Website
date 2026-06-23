"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { pointer } from "@/lib/pointer";

const BRAND_COLORS = ["#33999B", "#C96D4A", "#885C38"].map(
  (c) => new THREE.Color(c)
);

function Particles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  const { positions, colors, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      const c = BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      seeds[i] = Math.random() * Math.PI * 2;
    }
    return { positions, colors, seeds };
  }, [count]);

  useFrame((state) => {
    const pts = pointsRef.current;
    const group = groupRef.current;
    if (!pts || !group) return;

    const t = state.clock.elapsedTime;
    // Drift speed scales with how fast the cursor is moving.
    const energy = Math.min(pointer.speed / 40, 1.4);

    const arr = pts.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      arr[ix + 1] += Math.sin(t * 0.4 + seeds[i]) * 0.0015 * (1 + energy);
      arr[ix] += Math.cos(t * 0.3 + seeds[i]) * 0.0012 * (1 + energy);
    }
    pts.geometry.attributes.position.needsUpdate = true;

    // Whole field gently parallaxes toward the pointer for depth.
    group.rotation.y += (pointer.nx * 0.18 - group.rotation.y) * 0.04;
    group.rotation.x += (-pointer.ny * 0.12 - group.rotation.x) * 0.04;
    group.position.x += (pointer.nx * 0.4 - group.position.x) * 0.03;
    group.position.y += (pointer.ny * 0.3 - group.position.y) * 0.03;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/**
 * Lightweight, fixed full-viewport WebGL backdrop. Particle drift accelerates
 * with cursor velocity and the field parallaxes toward the pointer. Rendered
 * behind all content; the parent decides whether to mount it (skipped on
 * low-power / reduced-motion).
 */
export function ParticleField({ count = 520 }: { count?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Particles count={count} />
      </Canvas>
    </div>
  );
}
