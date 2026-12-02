import { ImageResponse } from "next/og";

export const alt =
  "Sudenas Baygın — Computer Engineering Student & Software Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #160c28 0%, #24163d 48%, #1a102e 100%)",
          color: "#f8fafc",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#e9d5ff",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#e879f9",
            }}
          />
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              background:
                "linear-gradient(90deg, #93c5fd 0%, #d8b4fe 50%, #f9a8d4 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Sudenas Baygın
          </div>
          <div
            style={{
              fontSize: 30,
              color: "rgba(248, 250, 252, 0.85)",
              fontWeight: 500,
            }}
          >
            Computer Engineering Student & Software Developer
          </div>
          <div
            style={{
              fontSize: 22,
              color: "rgba(226, 214, 248, 0.72)",
              maxWidth: 880,
              lineHeight: 1.45,
            }}
          >
            Full-stack web development, backend systems, artificial
            intelligence, image analysis, and intelligent systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 20,
            color: "rgba(216, 180, 254, 0.85)",
          }}
        >
          <div>Next.js · FastAPI · Python · PostgreSQL · AI</div>
          <div>Sivas, Türkiye</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
