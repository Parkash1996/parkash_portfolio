import type { Metadata } from "next"
import { person } from "@/content/site"
import type { Study } from "@/content/projects"
import { siteURL } from "./env"
export function absolute(path: string) {
  return new URL(path, siteURL).href
}
export function meta(path: string, title: string, description: string): Metadata {
  const images = [
    {
      url: absolute((path.startsWith("/work/") ? path : "") + "/opengraph-image"),
      width: 1200,
      height: 630,
      alt: title,
    },
  ]
  const label = path === "/" ? title : title + " — " + person.name
  return {
    metadataBase: siteURL,
    title: label,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      type: "website",
      images,
      url: absolute(path),
      title: label,
      description,
      siteName: person.name,
    },
    twitter: { images, card: "summary_large_image", title: label, description },
  }
}
const author = {
  "@type": "Person",
  "@id": absolute("/#person"),
  name: person.name,
  url: absolute("/"),
  jobTitle: person.role,
  email: person.email,
  knowsLanguage: person.languages,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mohali",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
}
export function structured(project?: Study) {
  const data = project
    ? {
        "@type": "CreativeWork",
        name: project.name,
        description: project.summary,
        url: absolute("/work/" + project.slug),
        sameAs: project.url,
        creator: author,
        keywords: project.technologies,
      }
    : author
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll(
    "<",
    "\\u003c",
  )
}
