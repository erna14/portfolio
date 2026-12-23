import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://erna-berbic.vercel.app/sitemap.xml",
    host: "https://erna-berbic.vercel.app",
  };
}
