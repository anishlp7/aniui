import { ImageResponse } from "next/og";

// Next's opengraph-image convention — Next generates the <meta property="og:image">
// tag and serves this route at /opengraph-image. Replaces the previous broken
// reference to /og.png (which 404'd), so Twitter/Slack/LinkedIn share cards render.
export const runtime = "edge";
export const alt = "AniUI — Beautiful React Native Components";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 128, fontWeight: 800, letterSpacing: -4, display: "flex" }}>
          AniUI
        </div>
        <div
          style={{
            fontSize: 44,
            marginTop: 24,
            color: "#a1a1aa",
            textAlign: "center",
            display: "flex",
          }}
        >
          Beautiful React Native Components
        </div>
        <div
          style={{
            fontSize: 28,
            marginTop: 48,
            color: "#71717a",
            display: "flex",
          }}
        >
          Copy. Paste. Ship.
        </div>
      </div>
    ),
    { ...size }
  );
}
