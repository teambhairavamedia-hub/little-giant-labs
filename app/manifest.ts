import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

/* The web app manifest (served at /manifest.webmanifest): name and icons used when the site is added to a phone's
   home screen. Icons come from lib/brand.ts. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    icons: [
      { src: brand.icons.png192, sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: brand.icons.png512, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    theme_color: brand.themeColor,
    background_color: brand.iconBackground,
    display: "standalone",
  };
}
