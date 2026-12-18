"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetDefinition } from "@/data/planets";
import { planetById } from "@/data/planets";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { reducedMotion, shipState } from "@/lib/gameState";
import {
  getGlowTexture,
  getPlanetTexture,
  getRingTexture,
  getSatelliteTexture,
  getStarTexture,
} from "@/lib/pixelTextures";
import { useGameStore } from "@/store/gameStore";

type PlanetProps = {
  planet: PlanetDefinition;
  onSelect: (id: PlanetDefinition["id"]) => void;
};

function Satellite({
  orbitRadius,
  size,
  speed,
  phase,
  texture,
  tilt = 0,
}: {
  orbitRadius: number;
  size: number;
  speed: number;
  phase: number;
  texture: THREE.Texture;
  tilt?: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * (reducedMotion.value ? 0.2 : speed) + phase;
    ref.current.position.set(
      Math.cos(t) * orbitRadius,
      Math.sin(t) * orbitRadius * (0.55 + tilt * 0.05),
      4
    );
    ref.current.rotation.z = -t * 2;
  });

  return (
    <group ref={ref}>
      <mesh>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Orbiters({ planet }: { planet: PlanetDefinition }) {
  const satellite = useMemo(() => getSatelliteTexture(), []);
  const star = useMemo(() => getStarTexture(), []);

  const count =
    planet.visual === "cluster"
      ? Math.max(projects.length, 3)
      : planet.visual === "crystal"
        ? Math.max(achievements.length, 3)
        : planet.visual === "hub"
          ? 2
          : 3;

  const texture = planet.visual === "crystal" ? star : satellite;

  return (
    <group>
      {Array.from({ length: count }).map((_, index) => (
        <Satellite
          key={index}
          orbitRadius={planet.radius * (1.5 + (index % 2) * 0.32)}
          size={planet.visual === "crystal" ? 26 : 30}
          speed={0.35 + index * 0.08}
          phase={(index / count) * Math.PI * 2}
          texture={texture}
          tilt={index}
        />
      ))}
    </group>
  );
}

function StationStruts({ planet }: { planet: PlanetDefinition }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * (reducedMotion.value ? 0.02 : 0.12);
  });
  return (
    <group ref={ref}>
      {[0, 1, 2, 3].map((index) => (
        <mesh
          key={index}
          rotation={[0, 0, (index * Math.PI) / 2]}
          position={[0, 0, 2]}
        >
          <planeGeometry args={[planet.radius * 2.5, 10]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? "#38BDF8" : "#2563EB"}
            transparent
            opacity={0.55}
            toneMapped={false}
          />
        </mesh>
      ))}
      <mesh position={[0, 0, 1]}>
        <planeGeometry args={[planet.radius * 1.15, planet.radius * 1.15]} />
        <meshBasicMaterial
          color="#050B1E"
          transparent
          opacity={0.45}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function Planet({ planet, onSelect }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Mesh>(null);

  const nearby = useGameStore((state) => state.nearbyPlanetId === planet.id);
  const discovered = useGameStore((state) => state.discovered.includes(planet.id));
  const active = useGameStore((state) => state.activePlanetId === planet.id);

  const bodyTexture = useMemo(
    () => getPlanetTexture(planet.visual, planet.index * 17 + 3, planet.accent, planet.secondary),
    [planet.visual, planet.index, planet.accent, planet.secondary]
  );
  const glowTexture = useMemo(() => getGlowTexture(), []);
  const ringTexture = useMemo(() => getRingTexture(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const bob = reducedMotion.value ? 0 : Math.sin(t * 0.7 + planet.index) * 8;
    if (groupRef.current) {
      groupRef.current.position.set(
        planet.position[0],
        planet.position[1] + bob,
        0
      );
    }
    if (bodyRef.current && !reducedMotion.value) {
      const drift = Math.sin(t * 0.25 + planet.index) * 0.035;
      bodyRef.current.rotation.z = drift;
    }
    if (glowRef.current) {
      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      const base = nearby || active ? 0.55 : discovered ? 0.3 : 0.22;
      material.opacity = reducedMotion.value
        ? base
        : base + Math.sin(t * 1.4 + planet.index) * 0.06;
    }
    if (ringRef.current) {
      const visible = nearby || active;
      const material = ringRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(
        material.opacity,
        visible ? 0.75 : 0.12,
        0.08
      );
      if (!reducedMotion.value) {
        ringRef.current.rotation.z = t * 0.35;
        const pulse = visible ? 1 + Math.sin(t * 2.4) * 0.02 : 1;
        ringRef.current.scale.setScalar(pulse);
      }
    }
  });

  const distance = Math.hypot(
    shipState.x - planet.position[0],
    shipState.y - planet.position[1]
  );
  const labelVisible = nearby || (discovered && distance < planet.radius * 4.2);

  return (
    <group ref={groupRef} position={[planet.position[0], planet.position[1], 0]}>
      {/* interaction ring on the ground plane */}
      <mesh ref={ringRef} position={[0, 0, -6]}>
        <planeGeometry args={[planet.radius * 2.7, planet.radius * 2.7]} />
        <meshBasicMaterial
          map={ringTexture}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* atmosphere glow */}
      <mesh ref={glowRef} position={[0, 0, -4]}>
        <planeGeometry args={[planet.radius * 4.4, planet.radius * 4.4]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          opacity={0.25}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {planet.kind === "station" && <StationStruts planet={planet} />}

      {/* pixel body */}
      <mesh
        ref={bodyRef}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(planet.id);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
        }}
      >
        <planeGeometry args={[planet.radius * 2, planet.radius * 2]} />
        <meshBasicMaterial map={bodyTexture} transparent toneMapped={false} />
      </mesh>

      <Orbiters planet={planet} />

      {/* Html creates its own React root. Keep it mounted and hide its contents
          instead of mounting/unmounting it as proximity changes. */}
      <Html
        center
        position={[0, -planet.radius - 34, 0]}
        zIndexRange={[20, 0]}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          aria-hidden={!labelVisible}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            whiteSpace: "nowrap",
            transform: "translateZ(0)",
            opacity: labelVisible ? 1 : 0,
            visibility: labelVisible ? "visible" : "hidden",
          }}
        >
          <span
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: 11,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: nearby ? "#E0F2FE" : "#7DD3FC",
              background: "rgba(5,11,30,0.72)",
              border: `1px solid ${nearby ? "rgba(56,189,248,0.7)" : "rgba(56,189,248,0.25)"}`,
              padding: "3px 7px",
              textShadow: "0 0 8px rgba(56,189,248,0.6)",
            }}
          >
            {planet.index}. {planet.name}
          </span>
        </div>
      </Html>
    </group>
  );
}

export function PlanetList({
  onSelect,
}: {
  onSelect: (id: PlanetDefinition["id"]) => void;
}) {
  return (
    <group>
      {planetByIdList().map((planet) => (
        <Planet key={planet.id} planet={planet} onSelect={onSelect} />
      ))}
    </group>
  );
}

function planetByIdList(): PlanetDefinition[] {
  // kept separate so the canvas can render planets without importing the store shape
  const ids: PlanetDefinition["id"][] = [
    "origin",
    "knowledge",
    "technology",
    "mission",
    "innovation",
    "achievement",
    "communication",
  ];
  return ids
    .map((id) => planetById(id))
    .filter((planet): planet is PlanetDefinition => Boolean(planet));
}

export default Planet;
