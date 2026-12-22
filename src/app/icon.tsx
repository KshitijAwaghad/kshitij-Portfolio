import { ImageResponse } from "next/og";

import { profile } from "@/features/portfolio/data/profile";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#18181b",
        color: "#fafafa",
        fontSize: 15,
        fontWeight: 700,
      }}
    >
      {profile.monogram}
    </div>,
    size,
  );
}
