import Link from "next/link"
import { featured, more } from "@/content/projects"
import { copy } from "@/content/site"
import { Preview, Screen } from "@/components/frame/Screen"
import { Icon } from "@/components/ui/Icons"
export function Tech({ items }: { items: string[] }) {
  return (
    <ul className="tech">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}
export function Selected() {
  return (
    <section className="wrap selected section" id="selected">
      <div className="selected-stage">
        <div className="section-heading">
          <h2>{copy.selected}</h2>
          <Link className="text-link" href="/work">
            {copy.all}
            <Icon name="upRight" />
          </Link>
        </div>
        <div className="slides">
          {featured.map((project, i) => (
            <article className="feature grid-page" key={project.slug}>
              <div className="stage-screen">
                <Preview project={project} dual />
              </div>
              <div className="feature-copy">
                <span className="counter">
                  <b>{String(i + 1).padStart(2, "0")}</b> /{" "}
                  {String(featured.length).padStart(2, "0")}
                </span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <Tech items={project.technologies} />
                <Link
                  href={"/work/" + project.slug}
                  data-study={project.slug}
                  className="text-link arrow"
                >
                  {copy.study}
                  <Icon name="upRight" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="project-controls">
          {featured.map((p) => (
            <button
              type="button"
              className="project-control"
              key={p.slug}
              aria-label={copy.show + " " + p.name}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
export function More() {
  return (
    <section className="wrap section more">
      <h2>{copy.more}</h2>
      {more.map((p) => (
        <a className="row" target="_blank" rel="noopener noreferrer" key={p.slug} href={p.url}>
          <strong className="display">{p.name}</strong>
          <span>{p.summary}</span>
          <span>{p.company}</span>
          <Screen project={p} />
          <Icon name="upRight" />
        </a>
      ))}
    </section>
  )
}
