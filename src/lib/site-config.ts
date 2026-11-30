export const GA_PLACEHOLDER_ID = "GA_MEASUREMENT_ID";

export const siteConfig = {
  name: "BotX Robotics",
  shortName: "BOTX",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://botx.ca",
  ogImage: "/images/home-slider/pudu-et-series.jpg",
  gaMeasurementId:
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? GA_PLACEHOLDER_ID,
  contactUrl: "https://botx.ca/contact",
  contact: {
    phoneDisplay: "1888888888",
    phoneHref: "tel:1888888888",
    email: "info@botx.com",
  },
  nav: [
    { key: "products", href: "/#products" },
    { key: "industries", href: "/#industries" },
    { key: "about", href: "/about" },
  ],
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ],
} as const;

export type NavKey = (typeof siteConfig.nav)[number]["key"];
