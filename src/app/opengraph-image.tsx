import { ImageResponse } from "next/og";

export const alt = "Tanaka Makaya, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#ffffff",
          display: "flex",
          padding: 48,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            border: "6px solid #111111",
            borderRadius: 48,
            padding: "0 72px",
            color: "#111111",
          }}
        >
          <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
            Tanaka Makaya
          </div>
          <div style={{ fontSize: 48, marginTop: 28 }}>
            Full-stack developer. Next.js, Angular, Django.
          </div>
          <div
            style={{
              marginTop: 40,
              display: "flex",
              alignSelf: "flex-start",
              background: "#ff6a1a",
              color: "#111111",
              fontSize: 32,
              fontWeight: 700,
              padding: "10px 24px",
              borderRadius: 14,
            }}
          >
            Open to work, remote worldwide
          </div>
        </div>
      </div>
    ),
    size,
  );
}
