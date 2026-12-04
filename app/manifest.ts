import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dainik Panchang",
    short_name: "Panchang",
    description:
      "Create, customize, and share daily panchang details including tithi, nakshatra, yog, karan, sunrise/sunset times, and more.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/icons/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
