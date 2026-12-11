"use client";

import { useEffect } from "react";
import { keyState, joystickState } from "@/lib/gameState";
import { useGameStore } from "@/store/gameStore";

const KEY_TO_ACTION: Record<string, keyof typeof keyState> = {
  KeyW: "forward",
  ArrowUp: "forward",
  KeyS: "back",
  ArrowDown: "back",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
  ShiftLeft: "boost",
  ShiftRight: "boost",
};

/**
 * Global keyboard controls. Writes to a mutable key object (no React renders) and
 * handles the discrete actions: interact, close, toggle map.
 */
export function useKeyboardControls() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) {
        const action = KEY_TO_ACTION[event.code];
        if (action) event.preventDefault();
        return;
      }

      const store = useGameStore.getState();
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (typing) return;

      const action = KEY_TO_ACTION[event.code];
      if (action) {
        keyState[action] = true;
        if (event.code.startsWith("Arrow")) event.preventDefault();
        return;
      }

      if (event.code === "Escape") {
        if (store.helpOpen) {
          store.setHelpOpen(false);
          return;
        }
        if (store.activePlanetId) store.closePanel();
        return;
      }

      if (event.code === "KeyM") {
        if (store.phase === "playing") store.toggleMinimap();
        return;
      }

      if (event.code === "KeyH" || event.code === "Slash") {
        if (store.phase === "playing") store.setHelpOpen(!store.helpOpen);
        return;
      }

      if (event.code === "KeyE" || event.code === "Space") {
        if (store.phase !== "playing") return;
        event.preventDefault();
        if (store.activePlanetId || store.helpOpen) return;
        if (store.nearbyPlanetId) store.openPlanet(store.nearbyPlanetId);
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      const action = KEY_TO_ACTION[event.code];
      if (action) keyState[action] = false;
    };

    const onBlur = () => {
      keyState.forward = false;
      keyState.back = false;
      keyState.left = false;
      keyState.right = false;
      keyState.boost = false;
      joystickState.active = false;
      joystickState.x = 0;
      joystickState.y = 0;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);
}
