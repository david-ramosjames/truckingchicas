import type { MetadataRoute } from "next";
import { SITE_URL, SITEMAP_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: SITEMAP_URL,
    host: SITE_URL,
  };
}
