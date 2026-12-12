import { ImageResponse } from "next/og";

export const alt = "Akash Konakalla — Java Backend Developer & Software Engineer";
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
          background: "#080B12",
          color: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #60A5FA 0%, #8B5CF6 100%)",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AK
          </div>
          <div style={{ fontSize: 22, color: "#60A5FA", fontWeight: 600 }}>
            PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            Akash Konakalla
          </div>
          <div style={{ fontSize: 32, color: "#A3AEC2", fontWeight: 500 }}>
            Java Backend Developer &amp; Software Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: 20,
            color: "#34D399",
          }}
        >
          <span>Java</span>
          <span>·</span>
          <span>Spring Boot</span>
          <span>·</span>
          <span>REST APIs</span>
          <span>·</span>
          <span>MySQL</span>
          <span>·</span>
          <span>React.js</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
