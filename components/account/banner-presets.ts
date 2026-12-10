/** The ready-made banners. Keys match App\Support\BannerPresets on the API. */
export const BANNER_PRESETS = [
  { key: "midnight", label: "Midnight", className: "bg-gradient-to-br from-[#0b2646] via-[#1b2a6b] to-[#3222c2]" },
  { key: "pitch", label: "Pitch", className: "bg-gradient-to-br from-[#063b2a] via-[#0f6b45] to-[#2fa36b]" },
  { key: "sunrise", label: "Sunrise", className: "bg-gradient-to-br from-[#7a2d12] via-[#d9541e] to-[#f5a524]" },
  { key: "ocean", label: "Ocean", className: "bg-gradient-to-br from-[#06324a] via-[#0a6a9c] to-[#38b6d8]" },
  { key: "crimson", label: "Crimson", className: "bg-gradient-to-br from-[#3b0a1a] via-[#8f1537] to-[#d6336c]" },
  { key: "slate", label: "Slate", className: "bg-gradient-to-br from-[#111827] via-[#334155] to-[#64748b]" },
] as const;

export const DEFAULT_BANNER = BANNER_PRESETS[0].className;

export const bannerClass = (preset: string | null | undefined) =>
  BANNER_PRESETS.find((item) => item.key === preset)?.className ?? DEFAULT_BANNER;
