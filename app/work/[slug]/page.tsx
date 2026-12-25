import { notFound } from "next/navigation"
import Link from "next/link"
import { featured } from "@/content/projects"
import { copy } from "@/content/site"
import { Tech } from "@/components/sections/Projects"
import { Resize } from "@/components/frame/Resize"
import { Preview, Screen } from "@/components/frame/Screen"
import { Icon } from "@/components/ui/Icons"
import { services } from "@/content/services"
import { meta, studyData } from "@/lib/seo"
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = featured.find((p) => p.slug === slug)
  if (!project) notFound()
  return meta("/work/" + slug, project.study.title, project.study.description)
}
export function generateStaticParams() {
  return featured.map(({ slug }) => ({ slug }))
}
export const dynamicParams = false
export default async function Study({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = featured.findIndex((p) => p.slug === slug)
  const project = featured[index]
  if (!project) notFound()
  const next = featured[(index + 1) % featured.length]
  const { study } = project
  const service = services.find((s) => s.slug === study.service)!
  const related = featured.find((p) => p.slug === study.related)!
  return (
    <article className="wrap page study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: studyData(project) }}
      />
      <h1>{study.h1}</h1>
      <p className="lead">{study.intro}</p>
      <Resize>
        <Preview project={project} eager dual />
      </Resize>
      <div className="details grid-page">
        <section>
          <h2>{copy.overview}</h2>
          {study.project.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {project.url && (
            <a
              className="text-link arrow"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.visit}
              <Icon name="upRight" />
            </a>
          )}
        </section>
        <div>
          <section>
            <h2>{copy.contribution}</h2>
            <p>{study.worked}</p>
            <ul className="bullets">
              {project.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{copy.tech}</h2>
            <p>{study.tech}</p>
            <Tech items={project.technologies} />
          </section>
          <section>
            <h2>{copy.relatedService}</h2>
            <p>
              <Link className="text-link" href={"/services/" + service.slug}>
                {service.h1}
              </Link>
            </p>
            <p>
              <Link className="text-link" href={"/work/" + related.slug}>
                {related.study.h1}
              </Link>
            </p>
          </section>
        </div>
      </div>
      <div className="comparison">
        <section>
          <h2>{copy.desktop}</h2>
          <Screen project={project} kind="full" />
        </section>
        <section>
          <h2>{copy.mobile}</h2>
          <Screen project={project} kind="mobile" />
        </section>
      </div>
      <div className="next-link">
        {copy.next}
        <Link className="display" data-study={next.slug} href={"/work/" + next.slug}>
          {next.name}
          <Icon name="right" size={40} />
        </Link>
      </div>
    </article>
  )
}
