"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Download, Map, Volume2, VolumeX, CircleHelp, X } from "lucide-react";
import { profile } from "@/data/profile";
import { planets, planetById } from "@/data/planets";
import { useGameStore } from "@/store/gameStore";
import PixelText from "@/components/PixelText";
import MiniMap from "@/components/MiniMap";
import WarpMenu from "@/components/WarpMenu";

export function ResumeButton({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <a
      href={profile.resume.pdfPath}
      download={profile.resume.fileName}
      className={`inline-flex items-center gap-2 border border-cyan/45 bg-electric/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-soft transition-colors hover:border-cyan hover:bg-electric/35 ${className}`}
    >
      <Download aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
      {compact ? "CV" : profile.resume.label}
    </a>
  );
}

export function GameHUD() {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const toggleMinimap = useGameStore((state) => state.toggleMinimap);
  const minimapOpen = useGameStore((state) => state.minimapOpen);
  const setHelpOpen = useGameStore((state) => state.setHelpOpen);
  const nearbyPlanetId = useGameStore((state) => state.nearbyPlanetId);
  const activePlanetId = useGameStore((state) => state.activePlanetId);
  const exitToIntro = useGameStore((state) => state.exitToIntro);
  const discovered = useGameStore((state) => state.discovered);
  const visited = useGameStore((state) => state.visited);

  const currentPlanet = planetById(activePlanetId ?? nearbyPlanetId);
  const progress = Math.round((discovered.length / planets.length) * 100);

  return (
    <>
      {/* name plate */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 sm:left-5 sm:top-5">
        <div className="border-l-2 border-cyan/70 bg-ink-950/55 py-2 pl-3 pr-4 backdrop-blur-[2px]">
          <PixelText
            text="POORNIMA MENON"
            scale={2}
            color="#E0F2FE"
            glow
            as="h1"
            className="leading-none"
          />
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ice/70 sm:text-[10px]">
            Software Developer | AI Engineer
          </p>
        </div>
      </div>

      {/* action buttons */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 sm:right-5 sm:top-5 sm:gap-2">
        <button
          type="button"
          onClick={exitToIntro}
          aria-label="Back to the intro screen"
          className="inline-flex h-9 items-center justify-center gap-1.5 border border-cyan/40 bg-ink-950/70 px-2 text-ice transition-colors hover:border-cyan hover:text-soft sm:px-2.5"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] sm:inline">
            Intro
          </span>
        </button>
        <ResumeButton compact className="hidden sm:inline-flex" />
        <a
          href={profile.resume.pdfPath}
          download={profile.resume.fileName}
          aria-label="Download resume"
          className="inline-flex h-9 w-9 items-center justify-center border border-cyan/40 bg-ink-950/70 text-ice transition-colors hover:border-cyan hover:text-soft sm:hidden"
        >
          <Download aria-hidden="true" className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          aria-pressed={soundEnabled}
          className="inline-flex h-9 w-9 items-center justify-center border border-cyan/40 bg-ink-950/70 text-ice transition-colors hover:border-cyan hover:text-soft"
        >
          {soundEnabled ? (
            <Volume2 aria-hidden="true" className="h-4 w-4" />
          ) : (
            <VolumeX aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setHelpOpen(true)}
          aria-label="Help and settings"
          className="inline-flex h-9 w-9 items-center justify-center border border-cyan/40 bg-ink-950/70 text-ice transition-colors hover:border-cyan hover:text-soft"
        >
          <CircleHelp aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      {/* controls guide */}
      <div className="pointer-events-none absolute bottom-5 left-5 z-20 hidden lg:block">
        <div className="border border-cyan/20 bg-ink-950/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ice/60 backdrop-blur-[2px]">
          <span className="text-ice/85">W A S D</span> Move
          <span className="mx-2 text-cyan/30">/</span>
          <span className="text-ice/85">Shift</span> Boost
          <span className="mx-2 text-cyan/30">/</span>
          <span className="text-ice/85">E</span> Interact
          <span className="mx-2 text-cyan/30">/</span>
          <span className="text-ice/85">ESC</span> Close
        </div>
      </div>

      <WarpMenu />

      {/* Mobile keeps the detailed status card out of the flight area. The map
          opens in a dedicated layer instead, so it cannot collide with prompts. */}
      <div className="absolute right-3 top-[4.25rem] z-20 lg:hidden">
        <button
          type="button"
          onClick={toggleMinimap}
          aria-pressed={minimapOpen}
          aria-label="Toggle mini-map"
          className="inline-flex h-8 w-8 items-center justify-center border border-cyan/40 bg-ink-950/75 text-ice transition-colors hover:border-cyan hover:text-soft"
        >
          <Map aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>

      <AnimatePresence>
        {minimapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 grid place-items-center bg-ink-950/55 p-4 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className="relative border border-cyan/35 bg-ink-950/95 p-3 shadow-[0_0_32px_rgba(56,189,248,0.2)]"
            >
              <button
                type="button"
                onClick={toggleMinimap}
                aria-label="Close mini-map"
                className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center border border-cyan/30 text-ice/70 transition-colors hover:border-cyan hover:text-soft"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              <MiniMap />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* status */}
      <div className="absolute bottom-5 right-5 z-20 hidden flex-col items-end gap-2 lg:flex">
        <AnimatePresence>
          {minimapOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18 }}
            >
              <MiniMap />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="min-w-[190px] border border-cyan/25 bg-ink-950/70 px-3 py-2 backdrop-blur-[2px]">
          <div className="flex items-center justify-between gap-3">
            <span className="hud-label">Location</span>
            <span className="max-w-[140px] truncate font-mono text-[10px] uppercase tracking-[0.1em] text-soft">
              {currentPlanet ? currentPlanet.name : "Deep Space"}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <span className="hud-label">Discovered</span>
            <span className="font-mono text-[10px] text-soft">
              {discovered.length}/{planets.length}
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full bg-cyan/10">
            <div
              className="h-full bg-gradient-to-r from-electric to-cyan transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ice/40">
              Explored {progress}% · Logs {visited.length}
            </span>
            <button
              type="button"
              onClick={toggleMinimap}
              aria-pressed={minimapOpen}
              aria-label="Toggle mini-map"
              className="pointer-events-auto inline-flex h-6 w-6 items-center justify-center border border-cyan/30 text-ice/70 transition-colors hover:border-cyan hover:text-soft"
            >
              <Map aria-hidden="true" className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default GameHUD;
