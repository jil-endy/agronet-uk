import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AgroNet UK — Farm to Table Marketplace",
    short_name: "AgroNet UK",
    description: "Fresh, traceable produce direct from British farms to your door.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#1A3C2B",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  }
}
