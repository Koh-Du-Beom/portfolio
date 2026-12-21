import { ImageResponse } from "next/og";
import { elevation } from "@/components/home/terrain";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function renderOpenGraphImage(title?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          color: "#f4f4f5",
          background: "radial-gradient(ellipse at center, #151c2a, #09090b 76%)",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630">
          {Array.from({ length: 52 }, (_, row) => {
            const z = row / 52;
            const path = Array.from({ length: 201 }, (_, i) => {
              const height = elevation(i / 100 - 1, z);
              return `${i === 0 ? "M" : "L"}${6 * i} ${Math.round(306 + 290 * z - 280 * height)}`;
            }).join("");
            return (
              <path key={row} d={path} fill="none" stroke="#c1daff"
                strokeWidth="1.5" opacity={.7 * Math.sin(Math.PI * z)} />
            );
          })}
        </svg>
        <div style={{ position: "absolute", top: 54, left: 64, display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: 34, fontWeight: 700 }}>Ko Du Beom</span>
          <span style={{ fontSize: 25, color: "#b4b8c2" }}>Software Engineer</span>
        </div>
        <div style={{ position: "absolute", top: 60, right: 64, fontSize: 24 }}>dubeom.com</div>
        {title && (
          <div style={{ position: "absolute", top: 108, left: 60, fontSize: 94, fontWeight: 700, letterSpacing: "-3px" }}>
            {title}
          </div>
        )}
      </div>
    ),
    size,
  );
}
