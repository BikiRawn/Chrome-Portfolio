import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

// Edge runtime avoids a @vercel/og font-path resolution bug on Node (notably on
// Windows paths containing spaces).
export const runtime = "edge";
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0f0f11, #1a1c2b)",
          color: "#e9eaee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#7a7e89", textTransform: "uppercase" }}>
          Knowledge profile
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 12 }}>{SITE.name}</div>
        <div style={{ fontSize: 36, color: "#a5a8b2", marginTop: 8 }}>Software Engineer</div>
        <div style={{ fontSize: 24, color: "#7a7e89", marginTop: 32 }}>
          Full-stack systems · Cloud · AI · Founder of mono
        </div>
      </div>
    ),
    size,
  );
}
