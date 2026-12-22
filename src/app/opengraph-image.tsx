import { ImageResponse } from "next/og";

import { profile } from "@/features/portfolio/data/profile";

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: "52px 100px", background: "#fafafa", color: "#18181b" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18, width: "100%", border: "1px solid #d4d4d8", background: "white", padding: 56 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 72, height: 72, background: "#18181b", color: "#fafafa", fontSize: 32, fontWeight: 700 }}>
          {profile.monogram}
        </div>
        <div style={{ fontSize: 72, letterSpacing: -3, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ color: "#52525b", fontSize: 34 }}>{profile.role}</div>
        <div style={{ color: "#52525b", fontSize: 24 }}>{`${profile.city} · ${profile.workPreference}`}</div>
      </div>
    </div>,
    size,
  );
}
