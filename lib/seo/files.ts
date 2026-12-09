import "server-only";

import { SeoFetchError, seoFetch, seoPrimaryOrigin } from "@/lib/seo/api";

const PUBLIC_CACHE = "public, max-age=300";
const FILE_TAG = "seo-files";
const FILE_REVALIDATE_SECONDS = 3600;

type ProxyOptions = {
  contentType: string;
  /** Served with 200 when the backend is unavailable; without it the route answers 503. */
  fallback?: () => string;
};

/**
 * Serves a backend-generated SEO file (sitemap, robots, llms) to crawlers.
 * The upstream copy is cached under the `seo-files` tag, which the backend
 * revalidates after it regenerates the files. Route handlers using this
 * export `revalidate = 0` so the outage fallback still runs per request.
 */
export async function proxySeoFile(file: string, { contentType, fallback }: ProxyOptions): Promise<Response> {
  try {
    const upstream = await seoFetch(`/public/seo/files/${file}`, {
      headers: { Accept: "*/*" },
      next: { tags: [FILE_TAG], revalidate: FILE_REVALIDATE_SECONDS },
    });

    return new Response(await upstream.text(), {
      headers: { "Content-Type": contentType, "Cache-Control": PUBLIC_CACHE },
    });
  } catch (error) {
    if (error instanceof SeoFetchError && error.status === 404) {
      return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }

    if (fallback) {
      return new Response(fallback(), {
        headers: { "Content-Type": contentType, "Cache-Control": "no-store" },
      });
    }

    return new Response("Temporarily unavailable", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "300" },
    });
  }
}

/** Marketing IA fallbacks when the API is down. */
const FALLBACK_PAGES = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it Works" },
  { href: "/players", label: "Players" },
  { href: "/parents", label: "Parents" },
  { href: "/clubs", label: "Clubs" },
  { href: "/founding-clubs", label: "Founding Clubs" },
  { href: "/grassroots", label: "Grassroots" },
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

/** Sitemap for API outages: the home page only, so crawlers never see an error body or a guessed URL. */
export function fallbackSitemap(): string {
  const origin = seoPrimaryOrigin();
  const urls = FALLBACK_PAGES.map(({ href }) => `  <url><loc>${origin}${href}</loc></url>`);

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/** llms.txt for API outages: the home page only. */
export function fallbackLlms(): string {
  const origin = seoPrimaryOrigin();

  return [
    `# ${new URL(origin).host}`,
    "",
    "## Pages",
    "",
    ...FALLBACK_PAGES.map(({ href, label }) => `- [${label}](${origin}${href})`),
    "",
  ].join("\n");
}

/** AI training crawlers asked to stay away (keep in step with config/seo.php in the API). */
export const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "PerplexityBot",
  "Bytespider",
  "Amazonbot",
  "Applebot-Extended",
  "cohere-ai",
  "Meta-ExternalAgent",
  "Diffbot",
] as const;

/** Safe robots.txt for API outages: keeps private areas out without blocking the site. */
export function fallbackRobots(): string {
  const origin = seoPrimaryOrigin();

  return [
    "User-agent: *",
    "Allow: /api/storage/",
    "Allow: /og",
    "Disallow: /admin",
    "Disallow: /api/",
    "Allow: /",
    "",
    // The same AI crawler block the backend writes, so an API outage never opens the site to them.
    ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
    "Disallow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}
