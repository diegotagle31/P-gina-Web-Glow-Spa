import { ImageResponse } from "next/og";
import { business } from "@/data/business";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen de Open Graph generada dinámicamente (evita depender de un
// archivo binario). Sustitúyela por una fotografía de marca real
// creando tu propio public/og-image.jpg y usándolo aquí si lo prefieres.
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
          background: "linear-gradient(135deg, #2a221d 0%, #5c4f45 100%)",
          color: "#faf6ef",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontFamily: "Georgia, serif",
            letterSpacing: 8,
          }}
        >
          GLOW SPA
        </div>
        <div style={{ fontSize: 28, marginTop: 24, color: "#e9bfae" }}>
          {business.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
