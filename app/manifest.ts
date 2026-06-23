import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grow Wings Studio",
    short_name: "Grow Wings",
    description:
      "A thoughtful brand & digital design studio. Serious thinking, playful design.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F0E8",
    theme_color: "#F6F0E8",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
