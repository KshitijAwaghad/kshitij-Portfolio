import { ImageResponse } from "next/og";

import { profile } from "@/features/portfolio/data/profile";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ size: "192" }, { size: "512" }];
}

export async function GET(_request: Request, { params }: { params: Promise<{ size: string }> }) {
  const size = Number((await params).size);
  if (size !== 192 && size !== 512) return new Response(null, { status: 404 });

  return new ImageResponse(
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%",
      background: "#18181b", color: "#fafafa", fontSize: size * 0.34, fontWeight: 700,
    }}>
      {profile.monogram}
    </div>,
    { width: size, height: size },
  );
}
