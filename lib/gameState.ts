/**
 * Mutable per-frame game state.
 * Nothing in this file triggers a React render — the render loop reads and writes
 * these plain objects, and only meaningful events are synced to the store.
 */

export const UNIVERSE_PADDING = 220;

export const shipState = {
  x: 0,
  y: 0,
  /** smoothed facing angle in radians (0 = nose up) */
  angle: 0,
  /** target facing angle, snapped to 8 directions */
  targetAngle: 0,
  vx: 0,
  vy: 0,
  speed: 0,
  throttle: 0,
  boosting: false,
};

export type KeyState = {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  boost: boolean;
};

export const keyState: KeyState = {
  forward: false,
  back: false,
  left: false,
  right: false,
  boost: false,
};

/** virtual joystick vector from the mobile controls, -1..1 */
export const joystickState = {
  x: 0,
  y: 0,
  active: false,
  boost: false,
};

export const reducedMotion = {
  value: false,
};

/** shared camera position, written by CameraController, read by parallax layers */
export const cameraState = {
  x: 0,
  y: 0,
  zoom: 1,
};

export const TRAIL_LENGTH = 18;

export const clampToUniverse = (x: number, y: number, width: number, height: number) => {
  const halfW = width / 2 - UNIVERSE_PADDING;
  const halfH = height / 2 - UNIVERSE_PADDING;
  return {
    x: Math.max(-halfW, Math.min(halfW, x)),
    y: Math.max(-halfH, Math.min(halfH, y)),
  };
};
