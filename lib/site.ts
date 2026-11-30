/**
 * Site-level SEO constants.
 * Single source for production origin and Search Console verification.
 *
 * GOOGLE SEARCH CONSOLE VERIFICATION
 * ----------------------------------
 * 1. In Google Search Console, choose the URL-prefix property for:
 *    https://handzjtech-solutions.vercel.app/
 * 2. Select the HTML tag verification method.
 * 3. Copy the content value of the meta tag Google shows, e.g.:
 *    <meta name="google-site-verification" content="PASTE_THIS_TOKEN" />
 * 4. Paste that token into GOOGLE_SITE_VERIFICATION below (or set the
 *    environment variable NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION and redeploy).
 * 5. Redeploy. Then click Verify in Search Console.
 *
 * Do not invent a token. Leave empty until the real value is available.
 */

export const siteOrigin = "https://handzjtech-solutions.vercel.app";

/**
 * Google site verification token (content attribute only).
 * Prefer the env var so the token is not committed if desired.
 */
export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  // Paste the real token from Google Search Console here when ready:
  "";
