"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cameraState, reducedMotion } from "@/lib/gameState";
import {
  disposePixels,
  getDebrisTexture,
  getNebulaTexture,
  getStarTexture,
  mulberry32,
} from "@/lib/pixelTextures";
import { UNIVERSE_HEIGHT, UNIVERSE_WIDTH } from "@/data/planets";

/* ------------------------------------------------------------------ stars */

const STAR_COUNTS = [620, 380, 190];
const STAR_LAYERS = [
  { z: -420, size: 3.2, opacity: 0.5, parallax: 0.02 },
  { z: -300, size: 2.4, opacity: 0.75, parallax: 0.05 },
  { z: -180, size: 1.8, opacity: 1, parallax: 0.09 },
];

const STAR_TINTS = ["#E0F2FE", "#7DD3FC", "#38BDF8", "#2563EB", "#FFFFFF"];

function StarLayer({ index }: { index: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const config = STAR_LAYERS[index];
  const texture = useMemo(() => getStarTexture(), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);

  const instances = useMemo(() => {
    const rand = mulberry32(700 + index * 31);
    const spread = 1.45;
    const count = STAR_COUNTS[index];
    const matrices: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * UNIVERSE_WIDTH * spread;
      const y = (rand() - 0.5) * UNIVERSE_HEIGHT * spread;
      const scale = config.size * (0.6 + rand() * 0.8);
      dummy.position.set(x, y, 0);
      dummy.scale.setScalar(scale);
      dummy.rotation.z = Math.PI / 4 * Math.round(rand() * 3);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
      colors.push(
        new THREE.Color(STAR_TINTS[Math.floor(rand() * STAR_TINTS.length)])
      );
    }
    return { matrices, colors };
  }, [config.size, index]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    instances.matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    instances.colors.forEach((color, i) => mesh.setColorAt(i, color));
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [instances]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (groupRef.current) {
      const p = config.parallax * (reducedMotion.value ? 0.3 : 1);
      groupRef.current.position.set(
        cameraState.x * p,
        cameraState.y * p,
        0
      );
    }
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      if (!reducedMotion.value) {
        material.opacity =
          config.opacity * (0.82 + Math.sin(state.clock.elapsedTime * 1.2 + index) * 0.18);
      } else {
        material.opacity = config.opacity;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, config.z]}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, undefined, STAR_COUNTS[index]]}
        frustumCulled={false}
      >
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={config.opacity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}

export function StarField() {
  useEffect(() => () => disposePixels(), []);
  return (
    <group>
      {STAR_LAYERS.map((_, index) => (
        <StarLayer key={index} index={index} />
      ))}
    </group>
  );
}

/* ---------------------------------------------------------- asteroid field */

const ASTEROID_COUNT = 90;

function AsteroidField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const texture = useMemo(() => getDebrisTexture(), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seed = useMemo(() => {
    const rand = mulberry32(4242);
    return Array.from({ length: ASTEROID_COUNT }, () => ({
      x: (rand() - 0.5) * UNIVERSE_WIDTH * 0.94,
      y: (rand() - 0.5) * UNIVERSE_HEIGHT * 0.94,
      size: 7 + rand() * 13,
      spin: (rand() - 0.5) * 0.5,
      driftPhase: rand() * Math.PI * 2,
      driftSpeed: 0.2 + rand() * 0.5,
      rotation: rand() * Math.PI * 2,
      depth: -40 + rand() * 30,
    }));
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    seed.forEach((body, i) => {
      dummy.position.set(body.x, body.y, body.depth);
      dummy.scale.setScalar(body.size);
      dummy.rotation.set(0, 0, body.rotation);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [dummy, seed]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    seed.forEach((body, i) => {
      const bob = reducedMotion.value ? 0 : Math.sin(t * body.driftSpeed + body.driftPhase) * 6;
      dummy.position.set(body.x, body.y + bob, body.depth);
      dummy.scale.setScalar(body.size);
      dummy.rotation.set(0, 0, body.rotation + t * body.spin * (reducedMotion.value ? 0 : 1));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, ASTEROID_COUNT]}
      frustumCulled={false}
    >
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.55}
        depthWrite={false}
        alphaTest={0.05}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

/* ---------------------------------------------------------------- nebulae */

const NEBULA_LAYERS = [
  { x: -900, y: 300, size: 2600, seed: 12, opacity: 0.75, z: -520 },
  { x: 1200, y: -500, size: 3000, seed: 33, opacity: 0.6, z: -560 },
  { x: 200, y: 1000, size: 2200, seed: 71, opacity: 0.5, z: -500 },
  { x: -1500, y: -900, size: 2400, seed: 88, opacity: 0.55, z: -540 },
  { x: 300, y: 0, size: 3600, seed: 44, opacity: 0.35, z: -600 },
];

function Nebulae() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const p = reducedMotion.value ? 0.02 : 0.06;
    groupRef.current.position.set(cameraState.x * p, cameraState.y * p, 0);
  });

  return (
    <group ref={groupRef}>
      {NEBULA_LAYERS.map((layer) => (
        <NebulaPlane key={layer.seed} {...layer} />
      ))}
    </group>
  );
}

function NebulaPlane({
  x,
  y,
  size,
  seed,
  opacity,
  z,
}: {
  x: number;
  y: number;
  size: number;
  seed: number;
  opacity: number;
  z: number;
}) {
  const texture = useMemo(() => getNebulaTexture(seed), [seed]);
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const material = ref.current.material as THREE.MeshBasicMaterial;
    if (reducedMotion.value) {
      material.opacity = opacity;
      return;
    }
    material.opacity = opacity * (0.85 + Math.sin(state.clock.elapsedTime * 0.22 + seed) * 0.15);
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.04 + seed) * 0.05;
  });

  return (
    <mesh ref={ref} position={[x, y, z]}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------ grid vignette */

export function SpaceEnvironment() {
  return (
    <group>
      <Nebulae />
      <StarField />
      <AsteroidField />
    </group>
  );
}

export default SpaceEnvironment;
