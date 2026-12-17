export const GA_PLACEHOLDER_ID = "GA_MEASUREMENT_ID";

export const preventIndexing =
  process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

export const siteConfig = {
  name: "BotX Robotics",
  legalName: "Service Robotics Solution Ltd.",
  shortName: "BOTX",
  url: "https://www.botx.ca",
  ogImage: "/images/home-slider/pudu-et-series.jpg",
  gaMeasurementId:
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? GA_PLACEHOLDER_ID,
  bookDemoPath: "/book-demo",
  contact: {
    email: "info@botx.ca",
  },
  nav: [
    { key: "products", href: "/products" },
    { key: "industries", href: "/#industries" },
    { key: "about", href: "/about" },
  ],
} as const;

export type NavKey = (typeof siteConfig.nav)[number]["key"];
