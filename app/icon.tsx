import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Ícone: círculo vinho sobre off-white (elemento de identidade da direção de arte).
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F2F0EA",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 36, height: 36, borderRadius: 18, background: "#722F3D" }} />
      </div>
    ),
    size,
  );
}
