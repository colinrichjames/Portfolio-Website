import { readFile } from "node:fs/promises"
import { join } from "node:path"

export async function loadOgFonts() {
  const dir = join(process.cwd(), "assets/fonts")
  const [bold, medium] = await Promise.all([
    readFile(join(dir, "Inter-Bold.woff")),
    readFile(join(dir, "Inter-Medium.woff")),
  ])
  return [
    { name: "Inter", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: medium, weight: 500 as const, style: "normal" as const },
  ]
}

export async function loadPortraitDataUri() {
  const buf = await readFile(join(process.cwd(), "public/images/og-headshot.jpg"))
  return `data:image/jpeg;base64,${buf.toString("base64")}`
}

export const GOLD = "#B3A369"
export const NAVY = "#003057"
