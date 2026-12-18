/**
 * In-memory cache for generated pixel textures. All textures use nearest-neighbour
 * filtering and are shared between meshes. Call disposePixels() on full unmount.
 */

import * as THREE from "three";
import type { PlanetVisual } from "@/data/planets";

const cache = new Map<string, THREE.Texture>();

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(width: number, height = width) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

function toTexture(canvas: HTMLCanvasElement, key: string) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  cache.set(key, texture);
  return texture;
}

function cached(key: string, build: () => HTMLCanvasElement) {
  const existing = cache.get(key);
  if (existing) return existing;
  return toTexture(build(), key);
}

/* ------------------------------------------------------------------ ship */

export function getShipTexture(): THREE.Texture {
  return cached("ship", () => {
    const size = 32;
    const { canvas, ctx } = makeCanvas(size);
    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // hull silhouette (nose at top)
    rect(15, 1, 2, 3, "#E0F2FE");
    rect(14, 4, 4, 4, "#7DD3FC");
    rect(12, 8, 8, 6, "#38BDF8");
    rect(11, 12, 10, 8, "#2563EB");
    rect(10, 20, 12, 5, "#1D4ED8");
    rect(12, 25, 8, 4, "#0D1B3A");

    // wings
    rect(6, 14, 5, 9, "#2563EB");
    rect(4, 18, 3, 6, "#1D4ED8");
    rect(21, 14, 5, 9, "#2563EB");
    rect(25, 18, 3, 6, "#1D4ED8");
    rect(8, 21, 3, 2, "#38BDF8");
    rect(21, 21, 3, 2, "#38BDF8");

    // cockpit
    rect(14, 7, 4, 5, "#E0F2FE");
    rect(15, 8, 2, 4, "#7DD3FC");
    rect(15, 13, 2, 5, "#38BDF8");

    // panel dithering
    rect(12, 20, 1, 3, "#0D1B3A");
    rect(19, 20, 1, 3, "#0D1B3A");
    rect(13, 24, 6, 1, "#050B1E");

    // engine nacelles
    rect(12, 28, 3, 3, "#0D1B3A");
    rect(17, 28, 3, 3, "#0D1B3A");
    return canvas;
  });
}

export function getFlameTexture(): THREE.Texture {
  return cached("flame", () => {
    const size = 16;
    const { canvas, ctx } = makeCanvas(size);
    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };
    rect(5, 0, 6, 4, "#E0F2FE");
    rect(4, 4, 8, 5, "#7DD3FC");
    rect(3, 9, 10, 4, "#38BDF8");
    rect(5, 13, 6, 3, "#2563EB");
    rect(7, 1, 2, 12, "#FFFFFF");
    return canvas;
  });
}

/* --------------------------------------------------------------- planets */

export function getPlanetTexture(
  visual: PlanetVisual,
  seed: number,
  accent: string,
  secondary: string
): THREE.Texture {
  return cached(`planet-${visual}-${seed}`, () => {
    const size = 48;
    const { canvas, ctx } = makeCanvas(size);
    const rand = mulberry32(seed);
    const cx = 24;
    const cy = 24;
    const R = 21;

    const pixel = (x: number, y: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    };

    const inside = (x: number, y: number) =>
      (x - cx + 0.5) ** 2 + (y - cy + 0.5) ** 2 <= R * R;

    // base sphere with dithered shading
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!inside(x, y)) continue;
        const dx = (x - cx) / R;
        const dy = (y - cy) / R;
        const light = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 0.9);
        const lit = light - (dx * 0.35 + dy * 0.55);
        if (lit > 0.55) pixel(x, y, accent);
        else if (lit > 0.3) pixel(x, y, secondary);
        else if (lit > 0.12) pixel(x, y, "#0D1B3A");
        else pixel(x, y, "#08152E");
      }
    }

    const feature = (x: number, y: number, w: number, h: number, color: string) => {
      for (let dy = 0; dy < h; dy++)
        for (let dx = 0; dx < w; dx++) {
          const px = x + dx;
          const py = y + dy;
          if (inside(px, py)) pixel(px, py, color);
        }
    };

    if (visual === "ocean") {
      // continents + cloud bands
      for (let i = 0; i < 90; i++) {
        const x = 8 + Math.floor(rand() * 32);
        const y = 8 + Math.floor(rand() * 32);
        feature(x, y, 1 + Math.floor(rand() * 4), 1 + Math.floor(rand() * 2), "#7DD3FC");
      }
      feature(10, 16, 9, 2, "#E0F2FE");
      feature(26, 27, 8, 2, "#E0F2FE");
      feature(16, 34, 10, 1, "#7DD3FC");
    }

    if (visual === "ringed") {
      for (let y = 0; y < size; y++) {
        if (y % 4 === 0) feature(4, y, 40, 1, "#38BDF8");
      }
      feature(12, 12, 6, 3, "#E0F2FE");
      // ring
      ctx.strokeStyle = "#7DD3FC";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 23, 7, 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#2563EB";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 21, 5.5, 0.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (visual === "tech") {
      // lat/long grid
      for (let y = 6; y < 42; y += 6) {
        for (let x = 4; x < 44; x++) {
          if (inside(x, y)) pixel(x, y, "#0D1B3A");
        }
      }
      for (let x = 8; x < 42; x += 6) {
        for (let y = 4; y < 44; y++) {
          if (inside(x, y)) pixel(x, y, "#0D1B3A");
        }
      }
      for (let i = 0; i < 14; i++) {
        feature(10 + Math.floor(rand() * 28), 10 + Math.floor(rand() * 28), 2, 1, "#E0F2FE");
      }
      feature(14, 22, 20, 1, "#7DD3FC");
    }

    if (visual === "station") {
      // industrial plates and lights
      for (let y = 8; y < 42; y += 5) {
        for (let x = 6; x < 44; x += 5) {
          if (inside(x, y)) feature(x, y, 3, 3, "#0D1B3A");
        }
      }
      for (let i = 0; i < 22; i++) {
        const x = 10 + Math.floor(rand() * 28);
        const y = 10 + Math.floor(rand() * 28);
        if (inside(x, y)) pixel(x, y, rand() > 0.5 ? "#E0F2FE" : "#38BDF8");
      }
      feature(20, 20, 8, 2, "#7DD3FC");
      feature(22, 22, 4, 4, "#050B1E");
    }

    if (visual === "cluster") {
      // bright energetic patches
      for (let i = 0; i < 7; i++) {
        const x = 6 + Math.floor(rand() * 28);
        const y = 6 + Math.floor(rand() * 28);
        feature(x, y, 6, 4, i % 2 ? "#E0F2FE" : "#7DD3FC");
      }
      feature(18, 18, 4, 4, "#E0F2FE");
    }

    if (visual === "crystal") {
      // faceted shards
      const shards: [number, number, number][] = [
        [18, 8, 12],
        [14, 20, 8],
        [26, 18, 9],
        [20, 28, 10],
      ];
      for (const [x, y, h] of shards) {
        for (let i = 0; i < h; i++) {
          if (inside(x + i, y + i)) pixel(x + i, y + i, i % 2 ? "#7DD3FC" : "#38BDF8");
          if (inside(x - i * 0.2, y + i)) pixel(x, y + i, "#E0F2FE");
        }
      }
      for (let i = 0; i < 16; i++) {
        const x = 12 + Math.floor(rand() * 24);
        const y = 12 + Math.floor(rand() * 24);
        if (inside(x, y)) pixel(x, y, "#E0F2FE");
      }
    }

    if (visual === "hub") {
      // antenna rings
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (!inside(x, y)) continue;
          const d = Math.hypot(x - cx, y - cy);
          if (Math.abs(d - 9) < 0.6) pixel(x, y, "#38BDF8");
          if (Math.abs(d - 16) < 0.6) pixel(x, y, "#2563EB");
        }
      }
      feature(23, 14, 2, 20, "#0D1B3A");
      feature(15, 23, 18, 2, "#0D1B3A");
      feature(22, 22, 4, 4, "#E0F2FE");
    }

    // rim light bottom-right
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!inside(x, y)) continue;
        const d = Math.hypot(x - cx, y - cy);
        if (d > R - 1.4) pixel(x, y, "#E0F2FE");
      }
    }

    return canvas;
  });
}

/** Native canvas label texture for planet names. Keeping labels inside Three.js
 * avoids HTML portal roots inside the Canvas renderer. */
export function getPlanetLabelTexture(text: string, accent: string): THREE.Texture {
  const key = `planet-label-${text}-${accent}`;
  return cached(key, () => {
    const width = Math.max(160, text.length * 13 + 28);
    const height = 30;
    const { canvas, ctx } = makeCanvas(width, height);
    ctx.fillStyle = "rgba(5,11,30,0.78)";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.8;
    ctx.strokeRect(0.5, 0.5, width - 1, height - 1);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#E0F2FE";
    ctx.font = "bold 12px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.toUpperCase(), width / 2, height / 2 + 0.5);
    return canvas;
  });
}

/* ------------------------------------------------------- sprites / clouds */

export function getStarTexture(): THREE.Texture {
  return cached("star", () => {
    const size = 8;
    const { canvas, ctx } = makeCanvas(size);
    ctx.fillStyle = "#E0F2FE";
    ctx.fillRect(3, 0, 2, 8);
    ctx.fillRect(0, 3, 8, 2);
    ctx.fillStyle = "#38BDF8";
    ctx.fillRect(3, 3, 2, 2);
    return canvas;
  });
}

export function getGlowTexture(): THREE.Texture {
  return cached("glow", () => {
    const size = 64;
    const { canvas, ctx } = makeCanvas(size);
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(224,242,254,0.95)");
    grad.addColorStop(0.22, "rgba(56,189,248,0.55)");
    grad.addColorStop(0.55, "rgba(37,99,235,0.20)");
    grad.addColorStop(1, "rgba(5,11,30,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return canvas;
  });
}

export function getNebulaTexture(seed: number): THREE.Texture {
  return cached(`nebula-${seed}`, () => {
    const size = 512;
    const { canvas, ctx } = makeCanvas(size);
    const rand = mulberry32(seed);
    const center = size / 2;

    const base = ctx.createRadialGradient(center, center, 10, center, center, center);
    base.addColorStop(0, "rgba(56,189,248,0.24)");
    base.addColorStop(0.45, "rgba(37,99,235,0.13)");
    base.addColorStop(1, "rgba(5,11,30,0)");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    // soft cloud puffs — smooth edges so the texture does not read as huge pixels
    for (let i = 0; i < 46; i++) {
      const angle = rand() * Math.PI * 2;
      const distance = Math.sqrt(rand()) * (center - 40);
      const x = center + Math.cos(angle) * distance;
      const y = center + Math.sin(angle) * distance;
      const radius = 22 + rand() * 74;
      const puff = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const bright = rand() > 0.55;
      puff.addColorStop(
        0,
        bright ? "rgba(125,211,252,0.075)" : "rgba(37,99,235,0.075)"
      );
      puff.addColorStop(1, "rgba(5,11,30,0)");
      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    return canvas;
  });
}

export function getDebrisTexture(): THREE.Texture {
  return cached("debris", () => {
    const size = 12;
    const { canvas, ctx } = makeCanvas(size);
    const rand = mulberry32(99);
    for (let i = 0; i < 26; i++) {
      const x = 1 + Math.floor(rand() * 10);
      const y = 1 + Math.floor(rand() * 10);
      ctx.fillStyle = rand() > 0.5 ? "#2563EB" : "#7DD3FC";
      ctx.fillRect(x, y, 1 + Math.floor(rand() * 2), 1);
    }
    ctx.fillStyle = "#0D1B3A";
    ctx.fillRect(3, 3, 4, 3);
    return canvas;
  });
}

export function getSatelliteTexture(): THREE.Texture {
  return cached("satellite", () => {
    const size = 16;
    const { canvas, ctx } = makeCanvas(size);
    const rect = (x: number, y: number, w: number, h: number, c: string) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    rect(6, 6, 4, 4, "#7DD3FC");
    rect(7, 7, 2, 2, "#E0F2FE");
    rect(1, 7, 4, 2, "#2563EB");
    rect(11, 7, 4, 2, "#2563EB");
    rect(7, 2, 2, 3, "#38BDF8");
    return canvas;
  });
}

/**
 * Turn a circle outline into a pixel-art ring (used for the interaction glow).
 */
export function getRingTexture(): THREE.Texture {
  return cached("ring", () => {
    const size = 256;
    const { canvas, ctx } = makeCanvas(size);
    const center = size / 2;
    // crisp ticked orbit ring — thin lines at this resolution stay pixel-sized
    ctx.strokeStyle = "rgba(125,211,252,0.9)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      const start = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(center, center, center - 6, start, start + Math.PI / 24);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(56,189,248,0.30)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(center, center, center - 18, 0, Math.PI * 2);
    ctx.stroke();
    return canvas;
  });
}

export function disposePixels() {
  cache.forEach((texture) => texture.dispose());
  cache.clear();
}
