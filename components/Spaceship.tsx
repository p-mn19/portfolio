"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGameMovement } from "@/hooks/useGameMovement";
import { reducedMotion, TRAIL_LENGTH } from "@/lib/gameState";
import { getFlameTexture, getGlowTexture, getShipTexture } from "@/lib/pixelTextures";

export function Spaceship() {
  const groupRef = useRef<THREE.Group>(null);
  const flameRef = useRef<THREE.Mesh>(null);
  const trailRefs = useRef<THREE.Mesh[]>([]);
  const shipTexture = getShipTexture();
  const flameTexture = getFlameTexture();
  const glowTexture = getGlowTexture();

  useGameMovement(groupRef, flameRef, trailRefs, reducedMotion.value);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion.value) return;
    // tiny idle bob only when the engine is quiet
    const material = groupRef.current.children[0] as THREE.Mesh | undefined;
    if (material) material.position.y = Math.sin(state.clock.elapsedTime * 1.6) * 0.8;
  });

  return (
    <>
      <group ref={groupRef}>
        <group>
          <mesh>
            <planeGeometry args={[64, 64]} />
            <meshBasicMaterial
              map={shipTexture}
              transparent
              toneMapped={false}
              alphaTest={0.02}
            />
          </mesh>
          <mesh ref={flameRef} position={[0, -36, -1]}>
            <planeGeometry args={[16, 30]} />
            <meshBasicMaterial
              map={flameTexture}
              transparent
              opacity={0.6}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0, -2]} scale={2.2}>
            <planeGeometry args={[64, 64]} />
            <meshBasicMaterial
              map={glowTexture}
              transparent
              opacity={0.12}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* exhaust trail lives in world space, not inside the rotating ship group */}
      <group>
        {Array.from({ length: TRAIL_LENGTH }).map((_, index) => (
          <mesh
            key={index}
            ref={(node) => {
              if (node) trailRefs.current[index] = node;
            }}
            position={[0, 0, 1]}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              color={index % 3 === 0 ? "#7DD3FC" : "#2563EB"}
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default Spaceship;
