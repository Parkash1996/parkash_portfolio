import { share } from "@/lib/share"
import { featured } from "@/content/projects"
import { notFound } from "next/navigation"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export function generateStaticParams() {
  return featured.map(({ slug }) => ({ slug }))
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = featured.find((p) => p.slug === slug)
  if (!project) notFound()
  return share(project.name)
}
