// Fails when a source file uses a purple / indigo-ish colour. The brand is logo green (#0E8A4F) with navy (#0B1D33) and white.
import { readdirSync, readFileSync } from "node:fs"
import { join, relative, sep } from "node:path"

const ROOTS = ["app", "components", "lib"]
const SKIP = ["svg" + sep + "generated"]
const BANNED = [/\b(?:indigo|violet|purple|fuchsia)-\d{2,3}\b/g]
const ALLOWED_HEX = new Set(["#6366f1"].slice(0, 0))

function hue([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  const l = (max + min) / 2
  if (d === 0) return { h: 0, s: 0 }
  const s = d / (1 - Math.abs(2 * l - 1))
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return { h: (h * 60 + 360) % 360, s }
}

function rgb(hex) {
  const v = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c).join("") : hex.slice(1, 7)
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16))
}

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (SKIP.some((s) => path.includes(s))) continue
    if (entry.isDirectory()) yield* walk(path)
    else if (/\.(tsx?|css)$/.test(entry.name)) yield path
  }
}

const problems = []
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const text = readFileSync(file, "utf8")
    for (const re of BANNED) for (const m of text.matchAll(re)) problems.push(`${relative(".", file)}: ${m[0]}`)
    for (const m of text.matchAll(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/g)) {
      const { h, s } = hue([+m[1], +m[2], +m[3]])
      if (s > 0.15 && h >= 245 && h <= 320) problems.push(`${relative(".", file)}: ${m[0]}) (purple/indigo hue ${Math.round(h)})`)
    }
    for (const m of text.matchAll(/#[0-9a-fA-F]{6}(?![0-9a-fA-F])|#[0-9a-fA-F]{3}(?![0-9a-fA-F])/g)) {
      const hex = m[0].toLowerCase()
      if (ALLOWED_HEX.has(hex)) continue
      const { h, s } = hue(rgb(hex))
      if (s > 0.15 && h >= 245 && h <= 320) problems.push(`${relative(".", file)}: ${m[0]} (purple/indigo hue ${Math.round(h)})`)
    }
  }
}

if (problems.length) {
  console.error("Off-brand colours found (use the logo green / navy tokens):\n" + problems.join("\n"))
  process.exit(1)
}
console.log("Brand colours OK: no purple or indigo in app, components or lib.")
