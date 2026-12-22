import type { MetadataRoute } from "next";
import { person } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name}, ${person.positioning}`,
    short_name: "mustari.my",
    description: person.description,
    start_url: "/",
    display: "browser",
    background_color: "#0a1a35",
    theme_color: "#0a1a35",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
