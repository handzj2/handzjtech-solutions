import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

/**
 * Production sitemap — only genuine public routes from ROUTE_CONTRACT.
 * Absolute canonical URLs. No invented routes, no private paths.
 * lastModified is omitted because reliable per-page dates are not
 * established in the repository; Google will use crawl time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/solutions",
    "/products",
    "/projects",
    "/diagnostic",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
    "/disclaimer",
    "/accessibility",
  ];

  return routes.map((path) => ({
    url: `${siteOrigin}${path}`,
  }));
}
