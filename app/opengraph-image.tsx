import { ImageResponse } from "next/og"
import { GOLD, loadOgFonts, loadPortraitDataUri } from "@/lib/og-assets"

export const alt = "Colin James: Product leader building enterprise AI platforms people trust"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const metrics = [
  { from: "38", to: "1", label: "intake processes" },
  { from: "", to: "16,000", label: "engineers served" },
  { from: "9", to: "4.5 mo", label: "idea to implementation" },
]

function Arrow() {
  return (
    <div style={{ display: "flex", alignItems: "center", height: 48, margin: "0 12px", paddingTop: 4 }}>
      <svg width="30" height="22" viewBox="0 0 30 22">
        <path d="M2 11h22M17 4l8 7-8 7" stroke={GOLD} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default async function OpengraphImage() {
  const [fonts, portrait] = await Promise.all([loadOgFonts(), loadPortraitDataUri()])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #05080f 0%, #0b1220 55%, #001a33 100%)",
          fontFamily: "Inter",
          color: "#f5f5f4",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 500, color: GOLD, letterSpacing: 6, textTransform: "uppercase" }}>
              Colin James
            </div>
            <div style={{ marginTop: 22, fontSize: 56, fontWeight: 700, lineHeight: 1.08, maxWidth: 740 }}>
              Product leader building enterprise AI platforms people trust.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 18, fontWeight: 500, color: "#a8a29e", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
            Unified Front Door, AT&T
          </div>
          <div style={{ display: "flex", gap: 18 }}>
            {metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "18px 22px",
                  borderRadius: 18,
                  border: `2px solid rgba(179,163,105,0.45)`,
                  background: "rgba(255,255,255,0.03)",
                  minWidth: 210,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", height: 48, fontSize: 40, fontWeight: 700, color: GOLD }}>
                  {m.from ? (
                    <>
                      <span>{m.from}</span>
                      <Arrow />
                      <span>{m.to}</span>
                    </>
                  ) : (
                    <span>{m.to}</span>
                  )}
                </div>
                <div style={{ marginTop: 6, fontSize: 20, fontWeight: 500, color: "#a8a29e" }}>{m.label}</div>
              </div>
            ))}
          </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", marginLeft: 40 }}>
          <img
            src={portrait}
            width={300}
            height={300}
            style={{
              borderRadius: 9999,
              border: `6px solid ${GOLD}`,
              objectFit: "cover",
              boxShadow: "0 0 60px rgba(179,163,105,0.35)",
            }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
