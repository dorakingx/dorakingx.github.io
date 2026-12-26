import type { Metadata, Viewport } from "next";
import { translations, type Locale } from "@/data/translations";

export const portfolioViewport: Viewport = {
  themeColor: "#0c100f",
  colorScheme: "dark"
};

export function portfolioMetadata(locale: Locale): Metadata {
  const title = "Doraking — Quantum Developer";
  const { description, hero } = translations[locale];

  return {
    metadataBase: new URL("https://doraking.xyz"),
    title,
    description,
    alternates: { canonical: "/" },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" }
      ],
      shortcut: "/favicon.ico"
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: "/",
      images: [{ url: "/images/doraking.webp", width: 416, height: 416, alt: hero.avatarAlt }]
    },
    twitter: { card: "summary", title, description, images: ["/images/doraking.webp"] }
  };
}
