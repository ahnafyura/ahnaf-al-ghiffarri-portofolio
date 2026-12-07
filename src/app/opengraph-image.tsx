import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} | portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(120deg, #1d4ed8 0%, #3b82f6 55%, #38bdf8 100%)",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", opacity: 0.7 }}>Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 24, fontSize: 36 }}>{profile.headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
