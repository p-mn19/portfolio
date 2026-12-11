"use client";

import PixelText from "@/components/PixelText";

/** Star-field fallback shown while the WebGL canvas initialises. */
export function LoadingScreen() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-ink-950">
      <div className="starfield-fallback absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-4">
        <PixelText text="CALIBRATING STAR CHARTS" scale={2} color="#7DD3FC" glow />
        <div className="h-1 w-56 overflow-hidden bg-cyan/10" role="progressbar" aria-label="Loading game">
          <div className="h-full w-1/3 animate-[loading_1.4s_ease-in-out_infinite] bg-gradient-to-r from-electric to-cyan" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice/40">
          Warming up the pixel engines
        </p>
      </div>
      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(320%);
          }
        }
      `}</style>
    </div>
  );
}

export default LoadingScreen;
