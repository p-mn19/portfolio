/**
 * Audio for the game. Small effects and the engine hum are synthesized into WAV
 * buffers at runtime. The deep-space ambient loop comes from an optional file at
 * public/audio/deep-space.mp3, with the generated hum as fallback. Off until the
 * user turns sound on.
 */

import { Howl } from "howler";

type SoundName = "chime" | "open" | "close" | "hover" | "collect";

let soundEnabled = false;
let ambient: Howl | null = null;
let engine: Howl | null = null;
const cache = new Map<SoundName, Howl>();

/** Optional loop file. Put it at public/audio/deep-space.mp3. */
const AMBIENT_FILE = "/audio/deep-space.mp3";
const AMBIENT_FILE_VOLUME = 0.45;

let ambientFile: Howl | null = null;
let usingFile = false;
let fileProbe: Promise<boolean> | null = null;

function fileIsAvailable(): Promise<boolean> {
  if (!fileProbe) {
    fileProbe = fetch(AMBIENT_FILE, { method: "HEAD" })
      .then((response) => response.ok)
      .catch(() => false);
  }
  return fileProbe;
}

/** Swap the generated loop for the user's file as soon as it is there. */
async function preferFileAmbient() {
  if (usingFile || !soundEnabled) return;
  if (!(await fileIsAvailable()) || usingFile || !soundEnabled) return;

  const file = new Howl({
    src: [AMBIENT_FILE],
    loop: true,
    volume: 0,
    onloaderror: () => {
      file.unload();
      if (ambientFile === file) ambientFile = null;
      usingFile = false;
    },
  });

  ambientFile = file;
  usingFile = true;
  file.play();
  file.fade(0, AMBIENT_FILE_VOLUME, 1400);

  if (ambient) {
    const current = ambient.volume();
    ambient.fade(typeof current === "number" ? current : 0.42, 0, 1400);
  }
}

function encodeWav(samples: Float32Array, sampleRate: number): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, samples.length * 2, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }
  // base64 encode
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function synth(duration: number, render: (t: number, i: number, sr: number) => number, sampleRate = 22050) {
  const length = Math.floor(duration * sampleRate);
  const samples = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    samples[i] = render(t, i, sampleRate);
  }
  return encodeWav(samples, sampleRate);
}

function makeSound(name: SoundName): Howl {
  const existing = cache.get(name);
  if (existing) return existing;

  let src = "";
  if (name === "chime") {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    src = synth(1.5, (t) => {
      let v = 0;
      notes.forEach((freq, idx) => {
        const start = idx * 0.09;
        if (t < start) return;
        const local = t - start;
        const env = Math.exp(-local * 3.4);
        v += Math.sin(2 * Math.PI * freq * local) * env * 0.13;
        v += Math.sin(2 * Math.PI * freq * 2 * local) * env * 0.03;
      });
      return v;
    });
  } else if (name === "collect") {
    src = synth(0.7, (t) => {
      const env = Math.exp(-t * 5);
      return (
        (Math.sin(2 * Math.PI * 880 * t) * 0.14 + Math.sin(2 * Math.PI * 1318.5 * t) * 0.08) * env
      );
    });
  } else if (name === "open") {
    src = synth(0.35, (t) => {
      const env = Math.exp(-t * 9);
      return Math.sin(2 * Math.PI * (320 + t * 900) * t) * 0.16 * env;
    });
  } else if (name === "close") {
    src = synth(0.28, (t) => {
      const env = Math.exp(-t * 11);
      return Math.sin(2 * Math.PI * (520 - t * 700) * t) * 0.14 * env;
    });
  } else {
    src = synth(0.16, (t) => {
      const env = Math.exp(-t * 22);
      return Math.sin(2 * Math.PI * 760 * t) * 0.1 * env;
    });
  }

  const howl = new Howl({ src: [src], format: ["wav"], volume: name === "chime" ? 0.6 : 0.35 });
  cache.set(name, howl);
  return howl;
}

function makeAmbient(): Howl {
  if (ambient) return ambient;
  const sampleRate = 22050;
  const duration = 8;
  const notes = [110, 164.81, 220, 261.63];
  const src = synth(
    duration,
    (t) => {
      let v = 0;
      notes.forEach((freq, idx) => {
        const drift = 1 + Math.sin(t * 0.15 + idx) * 0.0015;
        const swell = 0.5 + 0.5 * Math.sin(t * (0.18 + idx * 0.03) + idx);
        v += Math.sin(2 * Math.PI * freq * drift * t) * 0.035 * swell;
      });
      // fade the loop edges so the seam is quiet
      const fade = Math.min(1, t / 1.2, (duration - t) / 1.2);
      return v * fade;
    },
    sampleRate
  );
  ambient = new Howl({ src: [src], format: ["wav"], loop: true, volume: 0.5 });
  return ambient;
}

function makeEngine(): Howl {
  if (engine) return engine;
  const duration = 3;
  const sampleRate = 22050;
  let noiseState = 0;
  const src = synth(
    duration,
    (t, i) => {
      // deterministic pseudo-noise + low hum
      noiseState = (noiseState * 16807) % 2147483647;
      const noise = (noiseState / 2147483647) * 2 - 1;
      const hum = Math.sin(2 * Math.PI * 58 * t) * 0.5 + Math.sin(2 * Math.PI * 116 * t) * 0.2;
      const fade = Math.min(1, t / 0.8, (duration - t) / 0.8);
      return (hum * 0.12 + noise * 0.02 * (i % 40 < 20 ? 1 : 0.5)) * fade;
    },
    sampleRate
  );
  engine = new Howl({ src: [src], format: ["wav"], loop: true, volume: 0.0 });
  return engine;
}

export const audio = {
  /** Called from a real user gesture. */
  unlock() {
    makeAmbient();
    makeEngine();
  },
  setEnabled(enabled: boolean) {
    soundEnabled = enabled;
    if (enabled) {
      audio.unlock();
      if (usingFile && ambientFile) {
        ambientFile.play();
        ambientFile.fade(0, AMBIENT_FILE_VOLUME, 800);
      } else {
        const loop = makeAmbient();
        loop.play();
        loop.fade(0, 0.42, 800);
        void preferFileAmbient();
      }
    } else {
      ambient?.pause();
      ambientFile?.pause();
      engine?.pause();
    }
  },
  isEnabled() {
    return soundEnabled;
  },
  /** engine hum follows the ship throttle; call only when the value changes a lot */
  setEngineIntensity(value: number) {
    if (!soundEnabled) return;
    const hum = makeEngine();
    if (!hum.playing()) hum.play();
    hum.volume(Math.min(0.22, value * 0.22));
  },
  play(name: SoundName) {
    if (!soundEnabled) return;
    makeSound(name)?.play();
  },
  setMuted(muted: boolean) {
    audio.setEnabled(!muted);
  },
  dispose() {
    cache.forEach((sound) => sound.unload());
    cache.clear();
    ambient?.unload();
    ambient = null;
    ambientFile?.unload();
    ambientFile = null;
    usingFile = false;
    fileProbe = null;
    engine?.unload();
    engine = null;
  },
};
