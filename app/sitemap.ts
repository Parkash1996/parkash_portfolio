import type { MetadataRoute } from "next"
import { featured } from "@/content/projects"
import { absolute } from "@/lib/seo"
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work", "/about", ...featured.map((p) => "/work/" + p.slug)].map((path) => ({
    url: absolute(path),
  }))
}
