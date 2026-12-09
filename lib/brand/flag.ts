/**
 * The new branding stays behind a flag until the public switch on 28 January 2027.
 * `NEW_BRANDING=on` turns it on early (previews, staging); `NEW_BRANDING=off` keeps it off
 * even after the date. Anything else follows the date. The logo files are not part of this:
 * the flag only chooses which look the page declares, through `data-branding` on <html>.
 */
export const NEW_BRANDING_FROM = new Date("2027-01-28T00:00:00Z");

export type Branding = "current" | "new";

export function activeBranding(now: Date = new Date(), flag: string | undefined = process.env.NEW_BRANDING): Branding {
  const setting = flag?.trim().toLowerCase();

  if (setting === "on") return "new";
  if (setting === "off") return "current";

  return now.getTime() >= NEW_BRANDING_FROM.getTime() ? "new" : "current";
}