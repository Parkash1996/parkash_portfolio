import type { MetadataRoute } from "next"
import { featured } from "@/content/projects"
import { services } from "@/content/services"
import { updated } from "@/content/pages"
import { absolute } from "@/lib/seo"
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about",
    "/work",
    "/services",
    ...services.map((s) => "/services/" + s.slug),
    ...featured.map((p) => "/work/" + p.slug),
  ].map((path) => ({ url: absolute(path), lastModified: updated }))
}
