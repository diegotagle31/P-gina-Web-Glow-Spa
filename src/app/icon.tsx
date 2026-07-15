import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon temporal generado con un monograma "G". Sustituir por el
// logotipo real de Glow Spa cuando esté disponible (basta con añadir
// un archivo public/favicon.ico o reemplazar este componente).
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2a221d",
          borderRadius: "50%",
          color: "#f3d9d0",
          fontSize: 36,
          fontFamily: "Georgia, serif",
        }}
      >
        G
      </div>
    ),
    { ...size }
  );
}
