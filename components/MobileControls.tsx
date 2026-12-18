"use client";

import { useCallback, useRef } from "react";
import { joystickState } from "@/lib/gameState";

/**
 * Pixel-art virtual joystick for touch devices. Writes a vector into shared state —
 * no React renders while dragging.
 */
export function MobileControls({ onInteract, nearby }: { onInteract: () => void; nearby: boolean }) {
  const padRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const activePointer = useRef<number | null>(null);

  const updateFromPointer = useCallback((clientX: number, clientY: number) => {
    const pad = padRef.current;
    const knob = knobRef.current;
    if (!pad || !knob) return;
    const rect = pad.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radius = rect.width / 2;
    let dx = (clientX - centerX) / radius;
    let dy = (clientY - centerY) / radius;
    const magnitude = Math.hypot(dx, dy);
    if (magnitude > 1) {
      dx /= magnitude;
      dy /= magnitude;
    }
    joystickState.x = dx;
    joystickState.y = -dy;
    joystickState.active = true;
    joystickState.boost = magnitude > 0.92;
    const travel = Math.min(radius * 0.62, radius * magnitude);
    const angle = Math.atan2(dy, dx);
    // Keep the knob's own centre anchored to the pad centre while it moves.
    // Setting `transform` directly otherwise replaces Tailwind's -50% centring
    // transform and makes the knob appear offset on touch devices.
    knob.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * travel}px, ${Math.sin(angle) * travel}px)`;
  }, []);

  const release = useCallback(() => {
    activePointer.current = null;
    joystickState.x = 0;
    joystickState.y = 0;
    joystickState.active = false;
    joystickState.boost = false;
    if (knobRef.current) knobRef.current.style.transform = "translate(-50%, -50%)";
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-4 pb-5 lg:hidden">
      <div
        ref={padRef}
        role="group"
        aria-label="Movement joystick"
        className="pointer-events-auto relative h-32 w-32 touch-none select-none border-2 border-cyan/40 bg-ink-950/70"
        style={{
          boxShadow: "0 0 0 2px rgba(5,11,30,0.8), inset 0 0 24px rgba(37,99,235,0.35)",
          clipPath:
            "polygon(0 8px, 8px 8px, 8px 0, calc(100% - 8px) 0, calc(100% - 8px) 8px, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 8px calc(100% - 8px), 0 calc(100% - 8px))",
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          activePointer.current = event.pointerId;
          updateFromPointer(event.clientX, event.clientY);
        }}
        onPointerMove={(event) => {
          if (activePointer.current !== event.pointerId) return;
          updateFromPointer(event.clientX, event.clientY);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        <span className="absolute left-1/2 top-1 h-1 w-1 -translate-x-1/2 bg-cyan/50" />
        <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 bg-cyan/50" />
        <span className="absolute left-1 top-1/2 h-1 w-1 -translate-y-1/2 bg-cyan/50" />
        <span className="absolute right-1 top-1/2 h-1 w-1 -translate-y-1/2 bg-cyan/50" />
        <div
          ref={knobRef}
          className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 border-2 border-cyan/70 bg-gradient-to-br from-electric/70 to-ink-900"
          style={{
            boxShadow: "0 0 16px rgba(56,189,248,0.5)",
            transform: "translate(-50%, -50%)",
          }}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-mono text-[8px] uppercase tracking-[0.2em] text-ice/40">
          Move
        </span>
      </div>

      <button
        type="button"
        onClick={onInteract}
        className={`pointer-events-auto grid h-24 w-24 touch-none select-none place-items-center border-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
          nearby
            ? "border-cyan bg-electric/40 text-soft"
            : "border-cyan/30 bg-ink-950/70 text-ice/50"
        }`}
        style={{
          boxShadow: nearby
            ? "0 0 24px rgba(56,189,248,0.45), inset 0 0 20px rgba(56,189,248,0.25)"
            : "inset 0 0 20px rgba(37,99,235,0.2)",
          clipPath:
            "polygon(0 8px, 8px 8px, 8px 0, calc(100% - 8px) 0, calc(100% - 8px) 8px, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 8px calc(100% - 8px), 0 calc(100% - 8px))",
        }}
        aria-label={nearby ? "Interact with nearby planet" : "Interact"}
      >
        <span className="flex flex-col items-center gap-1">
          <span
            className={`h-6 w-6 border-2 ${nearby ? "border-soft" : "border-ice/40"}`}
            style={{ borderRadius: 2 }}
            aria-hidden="true"
          />
          Interact
        </span>
      </button>
    </div>
  );
}

export default MobileControls;
