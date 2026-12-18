"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { useKeyboardControls } from "@/hooks/useKeyboardControls";
import { interactWithNearest } from "@/hooks/usePlanetInteraction";
import { audio } from "@/lib/audio";
import StartScreen from "@/components/StartScreen";
import GameHUD from "@/components/GameHUD";
import InteractionPrompt, { ControlsHint } from "@/components/InteractionPrompt";
import PlanetInfoPanel from "@/components/PlanetInfoPanel";
import MobileControls from "@/components/MobileControls";
import NearestPlanetIndicator from "@/components/NearestPlanetIndicator";
import HelpOverlay from "@/components/HelpOverlay";
import LoadingScreen from "@/components/LoadingScreen";

const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

export default function HomePage() {
  useKeyboardControls();

  const phase = useGameStore((state) => state.phase);
  const start = useGameStore((state) => state.start);
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const showControlsHint = useGameStore((state) => state.showControlsHint);
  const hideControlsHint = useGameStore((state) => state.hideControlsHint);
  const activePlanetId = useGameStore((state) => state.activePlanetId);
  const nearbyPlanetId = useGameStore((state) => state.nearbyPlanetId);
  const helpOpen = useGameStore((state) => state.helpOpen);

  useEffect(() => {
    audio.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    if (!showControlsHint) return;
    const timeout = window.setTimeout(() => hideControlsHint(), 6000);
    return () => window.clearTimeout(timeout);
  }, [showControlsHint, hideControlsHint]);

  useEffect(() => {
    return () => {
      audio.dispose();
    };
  }, []);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-ink-950">
      <a href="/resume" className="skip-link">
        Skip the game and read the resume as text
      </a>

      <div className="starfield-fallback absolute inset-0" aria-hidden="true" />
      <GameCanvas />

      {/* vignette keeps the HUD readable over the stars */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(5,11,30,0) 45%, rgba(5,11,30,0.65) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 z-10">
        {phase === "playing" && (
          <>
            <GameHUD />
            <NearestPlanetIndicator />
            <InteractionPrompt />
            <ControlsHint />
            <MobileControls
              onInteract={interactWithNearest}
              nearby={Boolean(nearbyPlanetId)}
            />
          </>
        )}
      </div>

      <AnimatePresence>
        {phase === "start" && <StartScreen key="start" onStart={start} />}
      </AnimatePresence>

      <PlanetInfoPanel />
      <HelpOverlay />

      {/* screen-reader only game state announcement */}
      <p className="sr-only" aria-live="polite">
        {helpOpen
          ? "Help open"
          : activePlanetId
            ? `Panel open`
            : nearbyPlanetId
              ? `Near ${nearbyPlanetId} planet. Press E to explore.`
              : "Flying through deep space"}
      </p>

      <noscript>
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink-950 p-8 text-center">
          <div>
            <p className="text-lg text-soft">This portfolio is an interactive space game.</p>
            <Link href="/resume" className="mt-4 inline-block text-cyan underline">
              Open the readable resume instead
            </Link>
          </div>
        </div>
      </noscript>
    </main>
  );
}
