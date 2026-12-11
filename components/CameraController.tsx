"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  cameraState,
  reducedMotion,
  shipState,
} from "@/lib/gameState";

type CameraControllerProps = {
  mobile: boolean;
};

/**
 * Damped top-down follow camera. Ship stays near the centre, no jumps on resize.
 */
export function CameraController({ mobile }: CameraControllerProps) {
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const distance = useRef(mobile ? 820 : 640);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const camera = state.camera as THREE.PerspectiveCamera;

    const desiredDistance = mobile ? 820 : 640;
    distance.current += (desiredDistance - distance.current) * (1 - Math.exp(-4 * delta));

    const lookAheadX = shipState.vx * 0.16;
    const lookAheadY = shipState.vy * 0.16;
    const goalX = shipState.x + lookAheadX * (reducedMotion.value ? 0 : 1);
    const goalY = shipState.y + lookAheadY * (reducedMotion.value ? 0 : 1);

    const follow = reducedMotion.value ? 0.5 : 1 - Math.exp(-3.4 * delta);
    target.current.x += (goalX - target.current.x) * follow;
    target.current.y += (goalY - target.current.y) * follow;

    camera.position.set(target.current.x, target.current.y, distance.current);
    camera.lookAt(target.current.x, target.current.y, 0);

    cameraState.x = camera.position.x;
    cameraState.y = camera.position.y;
    cameraState.zoom = distance.current / 640;
  });

  return null;
}

export default CameraController;
