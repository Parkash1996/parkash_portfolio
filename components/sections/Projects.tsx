import Link from "next/link"
import Image from "next/image"
import { edition } from "@/content/folio"
import { featured, projects } from "@/content/projects"
import { Screen } from "../frame/Screen"
import { Icon } from "../ui/Icons"

export function Tech({ items }: { items: string[] }) {
  return (
    <ul className="tech">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

// Alternate desktop, product detail and phone views in the expanding work wall.
const wall = [
  ["life-aveda", "full"],
  ["jcbl-auto-moto", "desktop"],
  ["get-gambit", "mobile"],
  ["jcbl-batteries", "desktop"],
  ["lifesrota", "desktop"],
  ["jcbl-tyres", "desktop"],
  ["get-gambit", "desktop"],
  ["indian-big-bazaar", "mobile"],
  ["codeapp-technologies", "desktop"],
] as const
export function ProjectWall() {
  return (
    <section className="panel wall" id="gallery">
      <p className="wall-title" aria-hidden="true">
        {edition.gallery.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </p>
      <div className="mosaic">
        <div className="tiles-grid">
          {wall.map(([slug, kind]) => {
            const project = projects.find((p) => p.slug === slug)!
            const external = !("category" in project)
            return (
              <Link
                key={slug + kind}
                className={"tile tile-" + kind}
                href={external ? project.url : "/work/" + slug}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={(external ? "Visit the " : "See the ") + project.name + " project"}
                data-study={slug}
                data-image={slug}
              >
                <Image
                  src={`/work/${slug}/${kind}.webp`}
                  alt={
                    project.name + " home page on " + (kind === "mobile" ? "mobile" : "desktop")
                  }
                  fill
                  sizes="(max-width:700px) 44vw,50vw"
                />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export function Selected() {
  return (
    <section className="panel selection" id="selected">
      <h2 className="chapter">{edition.chapters[1]}</h2>
      <div className="work-window" aria-hidden="true">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d="M0 0L100 100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        </svg>
        {featured.map((project) => (
          <div key={project.slug} data-image={project.slug} className="work-shot">
            <Screen project={project} />
          </div>
        ))}
      </div>
      <div className="right-column">
        <span className="micro">{edition.selected}</span>
        <div className="project-index">
          {featured.map((p) => (
            <Link href={"/work/" + p.slug} data-study={p.slug} key={p.slug}>
              <span>
                {p.name}
                <small>{p.line}</small>
              </span>
              <Icon name="upRight" size={44} />
            </Link>
          ))}
        </div>
        <div className="selection-end">
          <p className="micro">{edition.note}</p>
          <Link href="/work" className="more-link">
            {edition.view}
            <Icon name="right" size={23} />
          </Link>
        </div>
      </div>
    </section>
  )
}
