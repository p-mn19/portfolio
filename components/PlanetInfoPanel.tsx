"use client";

import { Suspense, useRef } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { planetById, type PlanetId } from "@/data/planets";
import { useGameStore } from "@/store/gameStore";
import { audio } from "@/lib/audio";
import PixelText from "@/components/PixelText";
import { useFocusTrap } from "@/hooks/useFocusTrap";

const PANELS = {
  origin: dynamic(() => import("@/components/panels/AboutPanel")),
  knowledge: dynamic(() => import("@/components/panels/EducationPanel")),
  technology: dynamic(() => import("@/components/panels/SkillsPanel")),
  mission: dynamic(() => import("@/components/panels/ExperiencePanel")),
  innovation: dynamic(() => import("@/components/panels/ProjectsPanel")),
  achievement: dynamic(() => import("@/components/panels/AchievementsPanel")),
  communication: dynamic(() => import("@/components/panels/ContactPanel")),
} satisfies Record<PlanetId, unknown>;

function PanelSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="h-4 w-2/3 animate-pulse bg-electric/20" />
      <div className="h-3 w-full animate-pulse bg-electric/10" />
      <div className="h-3 w-5/6 animate-pulse bg-electric/10" />
      <div className="h-24 w-full animate-pulse bg-electric/10" />
    </div>
  );
}

export function PlanetInfoPanel() {
  const activePlanetId = useGameStore((state) => state.activePlanetId);
  const closePanel = useGameStore((state) => state.closePanel);
  const planet = planetById(activePlanetId);

  return (
    <AnimatePresence>
      {planet && (
        <PanelOverlay
          key={planet.id}
          id={planet.id}
          name={planet.name}
          section={planet.section}
          tagline={planet.tagline}
          accent={planet.accent}
          index={planet.index}
          onClose={closePanel}
        />
      )}
    </AnimatePresence>
  );
}

function PanelOverlay({
  id,
  name,
  section,
  tagline,
  accent,
  index,
  onClose,
}: {
  id: PlanetId;
  name: string;
  section: string;
  tagline: string;
  accent: string;
  index: number;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, true);
  const Content = PANELS[id];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-ink-950/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="planet-panel-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 320, damping: 30, mass: 0.7 }}
        className="pixel-frame pixel-corner relative flex max-h-[88dvh] w-full max-w-3xl flex-col outline-none"
        style={{ borderColor: `${accent}66` }}
      >
        <header className="shrink-0 border-b border-cyan/20 px-4 py-3.5 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className="grid h-6 w-6 place-items-center border font-mono text-[10px]"
                  style={{ borderColor: `${accent}66`, color: accent }}
                >
                  {String(index).padStart(2, "0")}
                </span>
                <PixelText
                  text={name.toUpperCase()}
                  scale={2}
                  color={accent}
                  glow
                  className="text-cyan"
                />
              </div>
              <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ice/50">
                <span className="text-soft/80">{section}</span>
                <span aria-hidden="true">{"//"}</span>
                <span>{tagline}</span>
              </p>
              <span id="planet-panel-title" className="sr-only">
                {name} — {section}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                audio.play("close");
                onClose();
              }}
              aria-label="Close panel"
              className="grid h-9 w-9 shrink-0 place-items-center border border-cyan/30 bg-ink-950/60 text-ice/80 transition-colors hover:border-cyan hover:text-soft"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="scroll-blue min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
          <Suspense fallback={<PanelSkeleton />}>
            <Content />
          </Suspense>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-cyan/15 px-4 py-2.5 sm:px-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/40">
            ESC or click outside to close
          </span>
          <button
            type="button"
            onClick={() => {
              audio.play("close");
              onClose();
            }}
            className="border border-cyan/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/70 transition-colors hover:border-cyan/60 hover:text-soft"
          >
            Return to space
          </button>
        </footer>
      </motion.div>
    </div>
  );
}

export default PlanetInfoPanel;
