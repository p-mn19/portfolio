"use client";

import { useEffect, useRef } from "react";
import { planets, UNIVERSE_HEIGHT, UNIVERSE_WIDTH } from "@/data/planets";
import { shipState } from "@/lib/gameState";
import { useGameStore } from "@/store/gameStore";

const MAP_WIDTH = 200;
const MAP_HEIGHT = 148;

/**
 * Canvas mini-map. Draws on its own animation frame and reads the store with
 * getState() — it never subscribes to per-frame updates.
 */
export function MiniMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frame = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = MAP_WIDTH * dpr;
    canvas.height = MAP_HEIGHT * dpr;
    context.scale(dpr, dpr);

    const toMapX = (x: number) => ((x + UNIVERSE_WIDTH / 2) / UNIVERSE_WIDTH) * MAP_WIDTH;
    const toMapY = (y: number) => MAP_HEIGHT - ((y + UNIVERSE_HEIGHT / 2) / UNIVERSE_HEIGHT) * MAP_HEIGHT;

    let last = 0;
    const draw = (time: number) => {
      frame.current = requestAnimationFrame(draw);
      if (time - last < 60) return;
      last = time;

      const { discovered, nearbyPlanetId, visited } = useGameStore.getState();

      context.clearRect(0, 0, MAP_WIDTH, MAP_HEIGHT);
      context.fillStyle = "rgba(5,11,30,0.85)";
      context.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

      // grid
      context.strokeStyle = "rgba(56,189,248,0.08)";
      context.lineWidth = 1;
      for (let x = 0; x < MAP_WIDTH; x += 25) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, MAP_HEIGHT);
        context.stroke();
      }
      for (let y = 0; y < MAP_HEIGHT; y += 25) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(MAP_WIDTH, y);
        context.stroke();
      }

      // planets
      planets.forEach((planet) => {
        const x = toMapX(planet.position[0]);
        const y = toMapY(planet.position[1]);
        const isDiscovered = discovered.includes(planet.id);
        const isNearby = nearbyPlanetId === planet.id;
        const isVisited = visited.includes(planet.id);

        if (isNearby) {
          context.strokeStyle = "rgba(56,189,248,0.55)";
          context.beginPath();
          context.arc(x, y, 8, 0, Math.PI * 2);
          context.stroke();
        }

        context.beginPath();
        context.arc(x, y, isVisited ? 3.4 : 3, 0, Math.PI * 2);
        context.fillStyle = isVisited ? planet.accent : "rgba(8,21,46,1)";
        context.fill();
        context.strokeStyle = isDiscovered ? planet.accent : "rgba(56,189,248,0.35)";
        context.lineWidth = 1;
        context.stroke();

        if (isVisited) {
          context.fillStyle = "#E0F2FE";
          context.fillRect(x - 1, y - 1, 2, 2);
        }
      });

      // ship
      const sx = toMapX(shipState.x);
      const sy = toMapY(shipState.y);
      context.save();
      context.translate(sx, sy);
      // World-space Y points up, but canvas Y points down. Reverse the world
      // rotation so the map marker faces the same direction as the ship.
      context.rotate(-shipState.angle);
      context.fillStyle = "#E0F2FE";
      context.beginPath();
      context.moveTo(0, -5);
      context.lineTo(3.5, 4);
      context.lineTo(0, 2);
      context.lineTo(-3.5, 4);
      context.closePath();
      context.fill();
      context.restore();

      context.strokeStyle = "rgba(56,189,248,0.4)";
      context.strokeRect(0.5, 0.5, MAP_WIDTH - 1, MAP_HEIGHT - 1);
    };

    frame.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  return (
    <div className="pointer-events-none">
      <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-ice/50">
        <span>Star map</span>
        <span>M</span>
      </div>
      <canvas
        ref={canvasRef}
        style={{ width: MAP_WIDTH, height: MAP_HEIGHT }}
        className="border border-cyan/30 bg-ink-950/80"
        role="img"
        aria-label="Mini-map of the universe showing planets you have explored"
      />
    </div>
  );
}

export default MiniMap;
