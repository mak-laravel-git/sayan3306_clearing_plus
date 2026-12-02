import "server-only";

import { brand as brandFallback, type LogoDisplayMode } from "@/content/site";
import { formatMediaUrl } from "@/lib/media/media-url";
import { seoFetch } from "@/lib/seo/api";

export type { LogoDisplayMode };

export type PublicSettings = {
  name: string;
  short_name: string;
  tagline: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  logo_display_mode: LogoDisplayMode;
  registration_enabled: boolean;
};

const fallback: PublicSettings = {
  name: brandFallback.name,
  short_name: brandFallback.name,
  tagline: brandFallback.tagline ?? null,
  logo_url: null,
  favicon_url: null,
  logo_display_mode: brandFallback.displayMode ?? "logo_text",
  registration_enabled: true,
};

function normalizeMode(value: unknown): LogoDisplayMode {
  return value === "logo" || value === "text" || value === "logo_text" ? value : fallback.logo_display_mode;
}

export async function fetchPublicSettings(): Promise<PublicSettings> {
  try {
    // Saving general settings calls updateTag("seo"), which drops this entry.
    const response = await seoFetch("/public/settings", {
      next: { revalidate: 300, tags: ["seo"] },
    });
    const body = (await response.json()) as { data?: { settings?: Partial<PublicSettings> } };
    const settings = body.data?.settings;
    if (!settings) return fallback;

    return {
      name: settings.name || fallback.name,
      short_name: settings.short_name || settings.name || fallback.short_name,
      tagline:
        typeof settings.tagline === "string"
          ? settings.tagline.trim() || null
          : settings.tagline === null
            ? null
            : fallback.tagline,
      logo_url: formatMediaUrl(settings.logo_url),
      favicon_url: formatMediaUrl(settings.favicon_url),
      logo_display_mode: normalizeMode(settings.logo_display_mode),
      registration_enabled: settings.registration_enabled !== false,
    };
  } catch {
    return fallback;
  }
}
