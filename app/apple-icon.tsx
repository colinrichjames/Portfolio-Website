import { ImageResponse } from "next/og"
import { GOLD, loadOgFonts } from "@/lib/og-assets"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const fonts = await loadOgFonts()
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: GOLD,
          fontFamily: "Inter",
          fontWeight: 700,
          fontSize: 92,
          letterSpacing: -3,
        }}
      >
        CJ
      </div>
    ),
    { ...size, fonts },
  )
}
