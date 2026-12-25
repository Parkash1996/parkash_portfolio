import { featured, technologies } from "@/content/projects"
import { copy } from "@/content/site"
import { Tech } from "./Projects"
import Link from "next/link"
export function Tools() {
  return (
    <section className="wrap section tools">
      <h2 id="tool-heading">{copy.tools}</h2>
      <table aria-labelledby="tool-heading">
        <thead>
          <tr>
            <th scope="col">{copy.project}</th>
            {technologies.map((t) => (
              <th scope="col" key={t}>
                <span>{t}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {featured.map((p) => (
            <tr key={p.slug}>
              <th scope="row">
                <Link href={"/work/" + p.slug} data-study={p.slug}>
                  {p.name}
                </Link>
              </th>
              {technologies.map((t) => {
                const used = p.technologies.includes(t)
                return (
                  <td key={t} tabIndex={0}>
                    <span className="sr-only">{used ? copy.used : copy.unused}</span>
                    <span aria-hidden="true" className={used ? "diamond filled" : "diamond"} />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="tool-list">
        {featured.map((p) => (
          <div key={p.slug}>
            <h3>{p.name}</h3>
            <Tech items={p.technologies} />
          </div>
        ))}
      </div>
    </section>
  )
}
