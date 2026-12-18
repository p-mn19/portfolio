"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { planetById } from "@/data/planets";
import { useGameStore } from "@/store/gameStore";

export function InteractionPrompt() {
  const nearbyPlanetId = useGameStore((state) => state.nearbyPlanetId);
  const activePlanetId = useGameStore((state) => state.activePlanetId);
  const helpOpen = useGameStore((state) => state.helpOpen);
  const planet = planetById(nearbyPlanetId);
  const visible = Boolean(planet) && !activePlanetId && !helpOpen;

  return (
    <AnimatePresence>
      {visible && planet && (
        <motion.div
          key={planet.id}
          initial={{ opacity: 0, y: 12, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 8, x: "-50%" }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute bottom-40 left-1/2 z-20 flex w-max max-w-[calc(100vw-2rem)] items-center gap-3 border border-cyan/60 bg-ink-950/85 px-3 py-2.5 backdrop-blur-[2px] sm:bottom-44 sm:px-4 lg:bottom-14"
          style={{ boxShadow: "0 0 30px rgba(56,189,248,0.28)" }}
        >
          <span className="relative grid h-8 w-8 place-items-center border border-cyan/50">
            <span
              className="absolute inset-0 animate-beacon-pulse bg-cyan/15"
              aria-hidden="true"
            />
            <Crosshair aria-hidden="true" className="relative h-4 w-4 text-cyan" />
          </span>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan/80">
              Signal detected
            </p>
            <p className="text-sm font-semibold text-soft">{planet.name}</p>
          </div>
          <div className="ml-1 border-l border-cyan/25 pl-3">
            <p className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.16em] text-ice/60">
              <span className="hidden lg:inline">
                Press <span className="text-soft">E</span> to explore
              </span>
              <span className="lg:hidden">Tap Interact</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ControlsHint() {
  const showControlsHint = useGameStore((state) => state.showControlsHint);
  const activePlanetId = useGameStore((state) => state.activePlanetId);

  if (!showControlsHint || activePlanetId) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, x: "-50%" }}
      animate={{ opacity: 1, y: 0, x: "-50%" }}
      className="pointer-events-none absolute left-1/2 top-32 z-20 flex w-max max-w-[calc(100vw-2rem)] items-center justify-center gap-2 whitespace-nowrap border border-cyan/30 bg-ink-950/80 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ice/75 sm:top-24 sm:px-4 sm:text-[10px] sm:tracking-[0.16em]"
    >
      <span className="hidden sm:inline">
        <span className="text-soft">WASD</span> move{" "}
        <span className="text-cyan/40">/</span> <span className="text-soft">Shift</span>{" "}
        boost <span className="text-cyan/40">/</span>{" "}
        <span className="text-soft">E</span> explore{" "}
        <span className="text-cyan/40">/</span> <span className="text-soft">ESC</span> close
      </span>
      <span className="sm:hidden">
        Drag to move <span className="text-cyan/40">/</span> Tap{" "}
        <span className="text-soft">Interact</span>
      </span>
    </motion.div>
  );
}

export default InteractionPrompt;
