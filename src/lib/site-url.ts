/**
 * The public address of the site, e.g. "https://example.com", or null until one
 * is configured. Set SITE_URL at the host; Vercel's own production address is
 * used when it is missing. Nothing is guessed: without an address the canonical
 * link and sitemap entries are left out, because wrong ones are worse than none.
 */
function resolveSiteUrl() {
  const configured = (process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "").trim();
  if (!configured) return null;
  return new URL(/^https?:\/\//.test(configured) ? configured : `https://${configured}`).origin;
}

export const siteUrl = resolveSiteUrl();

/** Absolute once the address is known, and safe for file names with spaces. */
export const absoluteUrl = (path: string) => (siteUrl ? new URL(path, siteUrl).href : encodeURI(path));
