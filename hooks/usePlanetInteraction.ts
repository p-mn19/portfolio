"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { planets, type PlanetId } from "@/data/planets";
import { shipState } from "@/lib/gameState";
import { useGameStore } from "@/store/gameStore";
import { audio } from "@/lib/audio";

/**
 * Proximity sensor: checks once every ~120ms, and only touches the store when the
 * nearest planet actually changes.
 */
export function usePlanetInteraction() {
  const lastCheck = useRef(0);
  const lastId = useRef<PlanetId | null>(null);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (now - lastCheck.current < 0.12) return;
    lastCheck.current = now;

    const store = useGameStore.getState();
    if (store.phase !== "playing") return;

    let nearest: PlanetId | null = null;
    let nearestDistance = Number.POSITIVE_INFINITY;

    for (const planet of planets) {
      const dx = shipState.x - planet.position[0];
      const dy = shipState.y - planet.position[1];
      const distance = Math.hypot(dx, dy);
      if (distance < planet.interactRadius && distance < nearestDistance) {
        nearest = planet.id;
        nearestDistance = distance;
      }
    }

    if (nearest === lastId.current) return;
    lastId.current = nearest;

    store.setNearby(nearest);

    if (nearest && !store.discovered.includes(nearest)) {
      store.discover(nearest);
      audio.play("chime");
    }
  });
}

/** Used outside the canvas (mobile buttons / panel) to open the current target. */
export function interactWithNearest() {
  const store = useGameStore.getState();
  if (store.phase !== "playing") return;
  if (store.activePlanetId || store.helpOpen) return;
  if (store.nearbyPlanetId) store.openPlanet(store.nearbyPlanetId);
}
