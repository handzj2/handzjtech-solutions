import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

/**
 * Production robots.txt — allows crawling of public content,
 * references the sitemap, and does not block CSS/JS/assets.
 * There are no admin or authenticated routes in this application.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
    host: siteOrigin,
  };
}
