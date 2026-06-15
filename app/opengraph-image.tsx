import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.title;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B3D2E",
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(201,162,39,0.35), transparent 40%), radial-gradient(circle at 80% 80%, rgba(201,162,39,0.25), transparent 45%)",
          color: "#FAF7F0",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "4px solid #C9A227",
            fontSize: 56,
            fontWeight: 700,
            marginBottom: 32,
            letterSpacing: 2,
          }}
        >
          YR
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: 1 }}>{siteConfig.name}</div>
        <div
          style={{
            fontSize: 24,
            marginTop: 20,
            color: "#E3C567",
            textAlign: "center",
            maxWidth: 900,
            padding: "0 40px",
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
