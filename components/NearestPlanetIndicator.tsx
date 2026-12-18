"use client";

import { useEffect, useRef, useState } from "react";
import { Navigation } from "lucide-react";
import { planets, type PlanetId } from "@/data/planets";
import { shipState } from "@/lib/gameState";
import { useGameStore } from "@/store/gameStore";

/**
 * A screen-space compass that directs the pilot to the closest planet, even
 * when it is outside the camera view. It reads the shared per-frame ship state
 * without putting movement updates through React.
 */
export function NearestPlanetIndicator() {
  const arrowRef = useRef<SVGSVGElement>(null);
  const [targetId, setTargetId] = useState<PlanetId>(planets[0].id);
  const activePlanetId = useGameStore((state) => state.activePlanetId);
  const helpOpen = useGameStore((state) => state.helpOpen);
  const minimapOpen = useGameStore((state) => state.minimapOpen);

  useEffect(() => {
    let animationFrame = 0;
    let lastTargetId: PlanetId | null = null;

    const update = () => {
      let nearest = planets[0];
      let nearestDistance = Number.POSITIVE_INFINITY;

      for (const planet of planets) {
        const dx = planet.position[0] - shipState.x;
        const dy = planet.position[1] - shipState.y;
        const distance = dx * dx + dy * dy;
        if (distance < nearestDistance) {
          nearest = planet;
          nearestDistance = distance;
        }
      }

      const dx = nearest.position[0] - shipState.x;
      const dy = nearest.position[1] - shipState.y;
      // The icon points up at zero degrees; world +Y maps to screen up.
      const rotation = 90 - (Math.atan2(dy, dx) * 180) / Math.PI;
      if (arrowRef.current) arrowRef.current.style.transform = `rotate(${rotation}deg)`;

      if (nearest.id !== lastTargetId) {
        lastTargetId = nearest.id;
        setTargetId(nearest.id);
      }
      animationFrame = window.requestAnimationFrame(update);
    };

    animationFrame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  if (activePlanetId || helpOpen || minimapOpen) return null;
  const target = planets.find((planet) => planet.id === targetId) ?? planets[0];

  return (
    <div className="pointer-events-none absolute left-1/2 top-20 z-20 -translate-x-1/2 sm:top-5">
      <div className="flex items-center gap-2 border border-cyan/35 bg-ink-950/75 px-2.5 py-1.5 backdrop-blur-[2px]">
        <Navigation
          ref={arrowRef}
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-cyan transition-transform duration-150"
        />
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ice/65">
          Nearest: <span className="text-soft">{target.name}</span>
        </span>
      </div>
    </div>
  );
}

export default NearestPlanetIndicator;
