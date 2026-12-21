import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";

export const alt = "Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const p = getProfile();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0a0f1c", color: "#e8edf7" }}>
        <div style={{ fontSize: 28, color: "#5b9bff" }}>{p.location}</div>
        <div style={{ fontSize: 80, fontWeight: 700, marginTop: 16 }}>{p.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#a3afc5" }}>{p.headline}</div>
      </div>
    ),
    size,
  );
}
