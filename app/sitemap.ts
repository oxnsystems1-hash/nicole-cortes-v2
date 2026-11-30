import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // /sobre-em-texto e as páginas de projeto entram nas próximas fases.
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
