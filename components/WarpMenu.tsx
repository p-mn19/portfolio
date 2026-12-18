"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Rocket, X } from "lucide-react";
import { planets, type PlanetDefinition } from "@/data/planets";
import { joystickState, keyState, shipState } from "@/lib/gameState";
import { audio } from "@/lib/audio";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useGameStore } from "@/store/gameStore";
import PixelText from "@/components/PixelText";

const WARP_DURATION = 700;

/** A quick destination picker for visitors who want to browse without flying. */
export function WarpMenu() {
  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState<PlanetDefinition | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const closePanel = useGameStore((state) => state.closePanel);

  useFocusTrap(panelRef, open);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const warpTo = (planet: PlanetDefinition) => {
    setOpen(false);
    closePanel();
    setDestination(planet);
    audio.play("open");

    // Stop any held input so the ship arrives and remains at the selected planet.
    keyState.forward = false;
    keyState.back = false;
    keyState.left = false;
    keyState.right = false;
    keyState.boost = false;
    joystickState.x = 0;
    joystickState.y = 0;
    joystickState.active = false;
    joystickState.boost = false;

    timerRef.current = window.setTimeout(() => {
      shipState.x = planet.position[0];
      shipState.y = planet.position[1];
      shipState.vx = 0;
      shipState.vy = 0;
      shipState.speed = 0;
      shipState.throttle = 0;
      shipState.boosting = false;

      const store = useGameStore.getState();
      store.setNearby(planet.id);
      store.discover(planet.id);
      audio.play("chime");
      setDestination(null);
      timerRef.current = null;
    }, WARP_DURATION);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute bottom-28 right-5 z-20 hidden items-center gap-2 border border-cyan bg-electric/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-soft shadow-glow transition-colors hover:bg-electric/45 lg:inline-flex"
      >
        <Rocket aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
        Jump Gate
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Jump Gate destinations"
        className="absolute right-3 top-[6.75rem] z-20 inline-flex h-8 w-8 items-center justify-center border border-cyan/40 bg-ink-950/75 text-ice transition-colors hover:border-cyan hover:text-soft lg:hidden"
      >
        <Rocket aria-hidden="true" className="h-3.5 w-3.5" />
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink-950/75"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="jump-gate-title"
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              className="pixel-frame pixel-corner relative w-full max-w-xl p-5 outline-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <PixelText text="JUMP GATE" scale={2} color="#38BDF8" glow />
                  <h2 id="jump-gate-title" className="sr-only">Jump Gate destinations</h2>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/60">
                    Select a planet to jump directly to its portfolio section
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Jump Gate destinations"
                  className="grid h-8 w-8 shrink-0 place-items-center border border-cyan/30 text-ice/80 transition-colors hover:border-cyan hover:text-soft"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {planets.map((planet) => (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => warpTo(planet)}
                    className="group flex items-center gap-3 border border-cyan/20 bg-ink-950/55 p-3 text-left transition-colors hover:border-cyan/60 hover:bg-electric/15"
                  >
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center border font-mono text-[10px] text-soft"
                      style={{ borderColor: planet.accent, boxShadow: `0 0 12px ${planet.accent}55` }}
                    >
                      {planet.index}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-soft group-hover:text-cyan">
                        {planet.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-ice/60">{planet.section}</span>
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {destination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-auto fixed inset-0 z-[60] overflow-hidden bg-ink-950"
            aria-live="polite"
            aria-label={`Jumping to ${destination.name}`}
          >
            <motion.div
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent 0 7%, rgba(125,211,252,0.95) 7.2% 7.5%, transparent 7.8% 14%)",
              }}
              initial={{ scaleX: 0.02, opacity: 0 }}
              animate={{ scaleX: [0.02, 1.8, 4], opacity: [0, 0.9, 0] }}
              transition={{ duration: WARP_DURATION / 1000, ease: "easeIn" }}
            />
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,242,254,0.95),rgba(56,189,248,0.35)_22%,rgba(5,11,30,0)_65%)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: WARP_DURATION / 1000 }}
            />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-cyan">Jumping to</p>
              <p className="mt-3 font-mono text-lg uppercase tracking-[0.2em] text-soft sm:text-2xl">
                {destination.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default WarpMenu;
