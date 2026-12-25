import { Tools } from "@/components/sections/Tools"
import { WorkGrid } from "@/components/motion/WorkGrid"
import Link from "next/link"
import { projects, filters, readFilter } from "@/content/projects"
import { copy } from "@/content/site"
import { Preview } from "@/components/frame/Screen"
import { Icon } from "@/components/ui/Icons"
import { pages } from "@/content/pages"
import { meta } from "@/lib/seo"
export const metadata = meta("/work", pages["/work"].title, pages["/work"].description)
export default async function Work({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const value = (await searchParams).filter
  const filter = readFilter(typeof value === "string" ? value : null)
  return (
    <>
      <div className="wrap page">
        <h1>{copy.workTitle}</h1>
        <p className="lead">{copy.workLead}</p>
        <WorkGrid filter={filter}>
          <nav className="filters" aria-label={copy.filter}>
            {filters.map((f) => (
              <Link
                key={f}
                aria-current={filter === f ? "page" : undefined}
                href={f === "All" ? "/work" : "/work?filter=" + f.toLowerCase()}
                scroll={false}
              >
                {f}
              </Link>
            ))}
          </nav>
          <div className="cards">
            {projects.map((p) => {
              const featured = "category" in p
              const card = (
                <>
                  <Preview project={p} />
                  <div className="card-title">
                    <h2>{p.name}</h2>
                    <Icon name="upRight" />
                  </div>
                  <p>{p.summary}</p>
                  <strong>{featured ? p.category : p.company}</strong>
                </>
              )
              return (
                <article
                  key={p.slug}
                  hidden={filter !== "All" && (!featured || p.category !== filter)}
                  data-category={featured ? p.category : ""}
                >
                  {featured ? (
                    <Link href={"/work/" + p.slug} data-study={p.slug}>
                      {card}
                    </Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {card}
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </WorkGrid>
      </div>
      <Tools />
    </>
  )
}
