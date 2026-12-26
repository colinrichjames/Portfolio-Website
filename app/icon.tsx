import { ImageResponse } from "next/og"
import { GOLD, loadOgFonts } from "@/lib/og-assets"

export const size = { width: 64, height: 64 }
export const contentType = "image/png"

export default async function Icon() {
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
          borderRadius: 14,
          color: GOLD,
          fontFamily: "Inter",
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: -1,
        }}
      >
        CJ
      </div>
    ),
    { ...size, fonts },
  )
}
