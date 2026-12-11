"use client";

/**
 * Hand-authored pixel-art ship for the start screen, drawn as SVG squares so it
 * stays crisp at every size. Mirrors the in-game sprite.
 */
export function PixelShip({ size = 192 }: { size?: number }) {
  const rects: [number, number, number, number, string][] = [
    [15, 1, 2, 3, "#E0F2FE"],
    [14, 4, 4, 4, "#7DD3FC"],
    [12, 8, 8, 6, "#38BDF8"],
    [11, 12, 10, 8, "#2563EB"],
    [10, 20, 12, 5, "#1D4ED8"],
    [12, 25, 8, 4, "#0D1B3A"],
    [6, 14, 5, 9, "#2563EB"],
    [4, 18, 3, 6, "#1D4ED8"],
    [21, 14, 5, 9, "#2563EB"],
    [25, 18, 3, 6, "#1D4ED8"],
    [8, 21, 3, 2, "#38BDF8"],
    [21, 21, 3, 2, "#38BDF8"],
    [14, 7, 4, 5, "#E0F2FE"],
    [15, 8, 2, 4, "#7DD3FC"],
    [15, 13, 2, 5, "#38BDF8"],
    [12, 20, 1, 3, "#0D1B3A"],
    [19, 20, 1, 3, "#0D1B3A"],
    [13, 24, 6, 1, "#050B1E"],
    [12, 28, 3, 3, "#0D1B3A"],
    [17, 28, 3, 3, "#0D1B3A"],
  ];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-beacon-pulse"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.35), rgba(5,11,30,0) 62%)",
        }}
      />
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel-art spaceship"
        className="relative animate-flicker"
        style={{ filter: "drop-shadow(0 0 14px rgba(56,189,248,0.45))" }}
      >
        {rects.map(([x, y, w, h, fill], index) => (
          <rect key={index} x={x} y={y} width={w} height={h} fill={fill} />
        ))}
        {/* engine exhaust */}
        <rect className="engine-flame" x="13" y="29" width="2" height="3" fill="#38BDF8" />
        <rect className="engine-flame" x="17" y="29" width="2" height="3" fill="#7DD3FC" />
        <rect className="engine-flame" x="9" y="30" width="2" height="2" fill="#2563EB" />
        <rect className="engine-flame" x="21" y="30" width="2" height="2" fill="#2563EB" />
      </svg>
      <style jsx>{`
        .engine-flame {
          animation: flicker-flame 0.28s steps(2) infinite alternate;
          transform-origin: 50% 0;
        }
        @keyframes flicker-flame {
          from {
            transform: scaleY(0.7);
            opacity: 0.65;
          }
          to {
            transform: scaleY(1.5);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .engine-flame {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default PixelShip;
