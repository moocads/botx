import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// URLs from the previous botx.ca site that Google still has indexed.
// Delete an entry before publishing a real page at its source path.
const LEGACY_REDIRECTS = [
  ["/all-products", "/products"],
  ["/m-series", "/products/mt1"],
  ["/bg-series", "/products/pudu-bg1-series"],
  ["/et1-series", "/products/et1"],
  ["/mp-series", "/products/mp2000"],
  ["/industries", "/#industries"],
  ["/contact", "/book-demo"],
] as const;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.pudutech.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.puduhome.com",
        pathname: "/cdn/shop/files/**",
      },
      {
        protocol: "https",
        hostname: "*.s3.ca-central-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  partialPrefetching: true,
  redirects() {
    return LEGACY_REDIRECTS.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
