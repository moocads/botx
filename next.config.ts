import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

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
