/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    // Serve AVIF first, WebP as fallback — both are far smaller than PNG/JPG
    formats: ["image/avif", "image/webp"],
    // Aggressive caching — static brand images don't change
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    // Allow SVG files (logo kit uses SVG assets)
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Compress all responses with gzip/brotli
  compress: true,

  // Aggressive static asset caching headers
  async headers() {
    return [
      {
        // Brand images, icons, screenshots — immutable for 1 year
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/projects/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Favicons and PWA icons
        source: "/:file(favicon.*|icon.*|apple-touch-icon.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
