import type { Metadata } from "next"
import { person } from "@/content/site"
import { skills } from "@/content/experience"
import type { Study } from "@/content/projects"
import { areaServed, type Service } from "@/content/services"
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
  return {
    metadataBase: siteURL,
    title: { absolute: title },
    description,
    alternates: { canonical: absolute(path) },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      images,
      url: absolute(path),
      title,
      description,
      siteName: person.name,
      locale: "en_IN",
    },
    twitter: { images, card: "summary_large_image", title, description },
  }
}
const personId = absolute("/#person")
const author = {
  "@type": "Person",
  "@id": personId,
  name: person.name,
  url: absolute("/"),
  jobTitle: "Web Designer and Frontend Developer",
  email: "mailto:" + person.email,
  telephone: person.phone,
  knowsLanguage: person.languages,
  knowsAbout: [
    ...skills.Frontend.slice(0, 5),
    ...skills["CMS and commerce"],
    "Figma",
    "Stripe",
    "Landing pages",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mohali",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
}
function crumbs(trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    })),
  }
}
function graph(nodes: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll(
    "<",
    "\\u003c",
  )
}
export function structured() {
  return graph([
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: person.name,
      url: absolute("/"),
      inLanguage: "en-IN",
      publisher: { "@id": personId },
    },
    author,
  ])
}
export function studyData(project: Study) {
  const path = "/work/" + project.slug
  return graph([
    {
      "@type": "CreativeWork",
      name: project.study.h1,
      headline: project.study.h1,
      description: project.study.description,
      url: absolute(path),
      ...(project.url ? { sameAs: project.url } : {}),
      creator: { "@id": personId },
      keywords: project.technologies.join(", "),
    },
    author,
    crumbs([
      ["Work", "/work"],
      [project.name, path],
    ]),
  ])
}
export function serviceData(service: Service) {
  const path = "/services/" + service.slug
  return graph([
    {
      "@type": "Service",
      name: service.h1,
      serviceType: service.name,
      description: service.description,
      url: absolute(path),
      provider: { "@id": personId },
      areaServed: areaServed.map((name) =>
        name === "India" ? { "@type": "Country", name } : { "@type": "City", name },
      ),
    },
    author,
    crumbs([
      ["Services", "/services"],
      [service.name, path],
    ]),
  ])
}
