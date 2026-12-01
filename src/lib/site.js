// Public origin used for canonical URLs, Open Graph tags, and the sitemap.
// Override with SITE_URL at build time if the site moves to a custom domain.
const configured =
  typeof process !== "undefined" ? process.env?.SITE_URL : undefined;

export const SITE_URL = (configured || "https://portfo-e55.pages.dev").replace(
  /\/+$/,
  "",
);
export const DEFAULT_OG_IMAGE = "/og-image.png";

export function absoluteUrl(path) {
  return new URL(path, `${SITE_URL}/`).href;
}
