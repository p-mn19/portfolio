"use client";

import { create } from "zustand";
import type { PlanetId } from "@/data/planets";

export type GamePhase = "start" | "playing";

type GameStore = {
  phase: GamePhase;
  activePlanetId: PlanetId | null;
  nearbyPlanetId: PlanetId | null;
  discovered: PlanetId[];
  visited: PlanetId[];
  soundEnabled: boolean;
  minimapOpen: boolean;
  helpOpen: boolean;
  showControlsHint: boolean;
  introSeen: boolean;
  start: () => void;
  exitToIntro: () => void;
  openPlanet: (id: PlanetId) => void;
  closePanel: () => void;
  setNearby: (id: PlanetId | null) => void;
  discover: (id: PlanetId) => void;
  toggleSound: () => void;
  toggleMinimap: () => void;
  setHelpOpen: (open: boolean) => void;
  hideControlsHint: () => void;
  reset: () => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  phase: "start",
  activePlanetId: null,
  nearbyPlanetId: null,
  discovered: [],
  visited: [],
  soundEnabled: false,
  minimapOpen: false,
  helpOpen: false,
  showControlsHint: false,
  introSeen: false,
  start: () => {
    if (get().phase === "playing") return;
    set({ phase: "playing", showControlsHint: true, introSeen: true });
  },
  exitToIntro: () =>
    set({
      phase: "start",
      activePlanetId: null,
      helpOpen: false,
      minimapOpen: false,
      showControlsHint: false,
    }),
  openPlanet: (id) => {
    const { visited } = get();
    set({
      activePlanetId: id,
      visited: visited.includes(id) ? visited : [...visited, id],
      helpOpen: false,
    });
  },
  closePanel: () => set({ activePlanetId: null }),
  setNearby: (id) => {
    if (get().nearbyPlanetId === id) return;
    set({ nearbyPlanetId: id });
  },
  discover: (id) => {
    const { discovered } = get();
    if (discovered.includes(id)) return;
    set({ discovered: [...discovered, id] });
  },
  toggleSound: () => set({ soundEnabled: !get().soundEnabled }),
  toggleMinimap: () => set({ minimapOpen: !get().minimapOpen }),
  setHelpOpen: (open) => set({ helpOpen: open }),
  hideControlsHint: () => set({ showControlsHint: false }),
  reset: () =>
    set({
      phase: "start",
      activePlanetId: null,
      nearbyPlanetId: null,
      discovered: [],
      visited: [],
      minimapOpen: false,
      helpOpen: false,
      showControlsHint: false,
    }),
}));
