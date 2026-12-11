"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { planets, type PlanetId } from "@/data/planets";
import { Planet } from "@/components/Planet";
import { Spaceship } from "@/components/Spaceship";
import { CameraController } from "@/components/CameraController";
import { SpaceEnvironment } from "@/components/SpaceEnvironment";
import { usePlanetInteraction } from "@/hooks/usePlanetInteraction";
import { useGameStore } from "@/store/gameStore";
import { audio } from "@/lib/audio";
import { disposePixels } from "@/lib/pixelTextures";
import { reducedMotion, shipState } from "@/lib/gameState";

function ProximitySensor() {
  usePlanetInteraction();
  return null;
}

function ResponsiveCamera() {
  const size = useThree((state) => state.size);
  const [mobile, setMobile] = useState(size.width < 820);

  useEffect(() => {
    setMobile(size.width < 820);
  }, [size.width]);

  return <CameraController mobile={mobile} />;
}

function Scene() {
  const openPlanet = useGameStore((state) => state.openPlanet);
  const handleSelect = useCallback(
    (id: PlanetId) => {
      audio.play("open");
      openPlanet(id);
    },
    [openPlanet]
  );

  return (
    <>
      <color attach="background" args={["#050B1E"]} />
      <SpaceEnvironment />
      {planets.map((planet) => (
        <Planet key={planet.id} planet={planet} onSelect={handleSelect} />
      ))}
      <Spaceship />
      <ResponsiveCamera />
      <ProximitySensor />
    </>
  );
}

export default function GameCanvas() {
  useEffect(() => {
    reducedMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      reducedMotion.value = event.matches;
    };
    query.addEventListener("change", onChange);

    // reset the shared ship state whenever the canvas mounts
    shipState.x = 0;
    shipState.y = 0;
    shipState.vx = 0;
    shipState.vy = 0;
    shipState.angle = 0;
    shipState.targetAngle = 0;
    shipState.throttle = 0;

    // development-only handle for testing panel content without long flights
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __universeShip?: typeof shipState }).__universeShip = shipState;
    }

    return () => {
      query.removeEventListener("change", onChange);
      disposePixels();
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      }}
      camera={{ position: [0, 0, 640], fov: 50, near: 10, far: 4000 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NoToneMapping;
        gl.setClearColor("#050B1E");
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
