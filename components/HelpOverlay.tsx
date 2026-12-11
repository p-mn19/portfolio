"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { planets } from "@/data/planets";
import { profile } from "@/data/profile";
import { useGameStore } from "@/store/gameStore";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import PixelText from "@/components/PixelText";

const SECTION_ANCHORS: Record<string, string> = {
  origin: "about",
  knowledge: "education",
  technology: "skills",
  mission: "experience",
  innovation: "projects",
  achievement: "achievements",
  communication: "contact",
};

export function HelpOverlay() {
  const helpOpen = useGameStore((state) => state.helpOpen);
  const setHelpOpen = useGameStore((state) => state.setHelpOpen);
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);
  const minimapOpen = useGameStore((state) => state.minimapOpen);
  const toggleMinimap = useGameStore((state) => state.toggleMinimap);
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(panelRef, helpOpen);

  return (
    <AnimatePresence>
      {helpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink-950/70"
            onClick={() => setHelpOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="pixel-frame pixel-corner scroll-blue relative max-h-[85dvh] w-full max-w-lg overflow-y-auto p-5 outline-none"
          >
            <div className="flex items-start justify-between">
              <div>
                <PixelText text="FLIGHT MANUAL" scale={2} color="#38BDF8" glow />
                <span id="help-title" className="sr-only">
                  Help and settings
                </span>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/55">
                  Controls, sound, and accessible navigation
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close help"
                className="grid h-8 w-8 place-items-center border border-cyan/30 text-ice/80 hover:border-cyan hover:text-soft"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-2 text-xs">
              {[
                ["W A S D / Arrows", "Move ship"],
                ["Shift", "Speed boost"],
                ["E or Space", "Interact with a planet"],
                ["ESC", "Close panel"],
                ["M", "Toggle mini-map"],
                ["H", "Open this manual"],
              ].map(([key, action]) => (
                <div key={key} className="flex flex-col border border-cyan/15 bg-ink-950/50 p-2">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-soft">{key}</dt>
                  <dd className="mt-1 text-[11px] text-ice/65">{action}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                className="border border-cyan/30 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice/80 transition-colors hover:border-cyan hover:text-soft"
              >
                Sound: {soundEnabled ? "on" : "off"}
              </button>
              <button
                type="button"
                onClick={toggleMinimap}
                aria-pressed={minimapOpen}
                className="border border-cyan/30 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice/80 transition-colors hover:border-cyan hover:text-soft"
              >
                Mini-map: {minimapOpen ? "on" : "off"}
              </button>
              <a
                href={profile.resume.pdfPath}
                download={profile.resume.fileName}
                className="border border-cyan/30 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ice/80 transition-colors hover:border-cyan hover:text-soft"
              >
                Download resume
              </a>
            </div>

            <div className="mt-5 border-t border-cyan/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice/45">
                Accessible menu — all sections as text
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {planets.map((planet) => (
                  <li key={planet.id}>
                    <Link
                      href={`/resume#${SECTION_ANCHORS[planet.id]}`}
                      className="flex items-baseline justify-between gap-2 border border-transparent px-2 py-1.5 text-xs text-ice/75 transition-colors hover:border-cyan/25 hover:bg-electric/10 hover:text-soft"
                    >
                      <span>{planet.section}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ice/35">
                        {planet.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/resume"
              className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-cyan underline decoration-cyan/30 underline-offset-4 hover:text-soft"
            >
              Skip the game — open the readable resume
            </Link>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default HelpOverlay;
