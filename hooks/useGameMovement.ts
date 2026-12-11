"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  clampToUniverse,
  joystickState,
  keyState,
  shipState,
  TRAIL_LENGTH,
} from "@/lib/gameState";
import { UNIVERSE_HEIGHT, UNIVERSE_WIDTH } from "@/data/planets";
import { audio } from "@/lib/audio";

const MAX_SPEED = 330;
const BOOST_SPEED = 600;
const ACCEL_RATE = 7.5;
const BRAKE_RATE = 5.5;
const TURN_RATE = 11;

type TrailPoint = { x: number; y: number; life: number };

/**
 * One movement loop for the whole ship. Reads mutable key state, integrates with
 * delta time, writes straight to the Three.js objects — never to React state.
 */
export function useGameMovement(
  groupRef: RefObject<THREE.Group | null>,
  flameRef: RefObject<THREE.Mesh | null>,
  trailRefs: RefObject<THREE.Mesh[]>,
  reducedMotion: boolean
) {
  const trail = useRef<TrailPoint[]>(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0, life: 0 }))
  );
  const lastEmit = useRef(0);
  const lastAudio = useRef(0);
  const lastAudioValue = useRef(-1);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    let inputX = (keyState.right ? 1 : 0) - (keyState.left ? 1 : 0);
    let inputY = (keyState.forward ? 1 : 0) - (keyState.back ? 1 : 0);

    if (joystickState.active) {
      inputX += joystickState.x;
      inputY += joystickState.y;
    }

    const magnitude = Math.hypot(inputX, inputY);
    if (magnitude > 1) {
      inputX /= magnitude;
      inputY /= magnitude;
    }

    const boosting = keyState.boost || joystickState.boost;
    const maxSpeed = boosting ? BOOST_SPEED : MAX_SPEED;
    const hasInput = magnitude > 0.08;

    const desiredX = inputX * maxSpeed;
    const desiredY = inputY * maxSpeed;
    const rate = hasInput ? ACCEL_RATE : BRAKE_RATE;
    const blend = 1 - Math.exp(-rate * delta);

    shipState.vx += (desiredX - shipState.vx) * blend;
    shipState.vy += (desiredY - shipState.vy) * blend;

    // hard stop under a threshold so the ship never creeps
    if (!hasInput && Math.hypot(shipState.vx, shipState.vy) < 4) {
      shipState.vx = 0;
      shipState.vy = 0;
    }

    shipState.boosting = boosting && hasInput;
    shipState.speed = Math.hypot(shipState.vx, shipState.vy);
    shipState.throttle = Math.min(1, shipState.speed / MAX_SPEED);

    if (hasInput) {
      // 8-direction pixel-friendly facing, angled from the input vector
      const raw = Math.atan2(inputY, inputX) - Math.PI / 2;
      shipState.targetAngle = Math.round(raw / (Math.PI / 4)) * (Math.PI / 4);
    }

    // shortest-path angle smoothing
    let diff = shipState.targetAngle - shipState.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const turnBlend = 1 - Math.exp(-TURN_RATE * delta);
    shipState.angle += diff * turnBlend;

    shipState.x += shipState.vx * delta;
    shipState.y += shipState.vy * delta;

    const clamped = clampToUniverse(shipState.x, shipState.y, UNIVERSE_WIDTH, UNIVERSE_HEIGHT);
    if (clamped.x !== shipState.x) shipState.vx = 0;
    if (clamped.y !== shipState.y) shipState.vy = 0;
    shipState.x = clamped.x;
    shipState.y = clamped.y;

    group.position.set(shipState.x, shipState.y, 6);
    group.rotation.z = shipState.angle;
    void reducedMotion;

    // engine flame
    if (flameRef.current) {
      const flicker = 0.82 + Math.sin(state.clock.elapsedTime * 26) * 0.18;
      const length = (0.35 + shipState.throttle * 0.95) * flicker;
      flameRef.current.scale.set(1, Math.max(0.1, length), 1);
      const material = flameRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.25 + shipState.throttle * 0.7;
    }

    // exhaust trail
    const now = state.clock.elapsedTime;
    const emitInterval = shipState.boosting ? 0.016 : 0.035;
    if (shipState.throttle > 0.05 && now - lastEmit.current > emitInterval) {
      lastEmit.current = now;
      const points = trail.current;
      const tail = points.pop();
      if (tail) {
        tail.x = shipState.x + Math.sin(shipState.angle) * 26;
        tail.y = shipState.y - Math.cos(shipState.angle) * 26;
        tail.life = 1;
        points.unshift(tail);
      }
    }

    const meshes = trailRefs.current ?? [];
    for (let i = 0; i < meshes.length; i++) {
      const mesh = meshes[i];
      const point = trail.current[i];
      if (!mesh || !point) continue;
      point.life = Math.max(0, point.life - delta * 1.8);
      mesh.position.set(point.x, point.y, 1);
      const size = (0.35 + point.life * 0.65) * (shipState.boosting ? 16 : 12);
      mesh.scale.setScalar(Math.max(0.001, size));
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = point.life * (reducedMotion ? 0.18 : 0.55);
    }

    // engine hum — only push a change when it is worth hearing
    if (now - lastAudio.current > 0.25) {
      lastAudio.current = now;
      const value = Math.round(shipState.throttle * 4) / 4;
      if (value !== lastAudioValue.current) {
        lastAudioValue.current = value;
        audio.setEngineIntensity(value);
      }
    }
  });
}
