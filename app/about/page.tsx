import { existsSync } from "node:fs"
import { join } from "node:path"
import { person, copy } from "@/content/site"
import { skills, education } from "@/content/experience"

import { Tech } from "@/components/sections/Projects"
import { Portrait } from "@/components/sections/Chapters"
import { Experience } from "@/components/sections/Experience"
import { Contact } from "@/components/sections/Contact"
import { Icon } from "@/components/ui/Icons"
import Link from "next/link"
import { pages } from "@/content/pages"
import { meta } from "@/lib/seo"
export const metadata = meta("/about", pages["/about"].title, pages["/about"].description)
export default function About() {
  const cv = "/parkash-pathania-resume.pdf"
  return (
    <>
      <div className="wrap page about">
        <div className="grid-page about-intro">
          <div>
            <h1>{copy.about}</h1>
            {copy.aboutText.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              <Link className="text-link" href="/services">
                See the web design services I offer
              </Link>
              {" · "}
              <Link className="text-link" href="/work">
                Browse my web design portfolio
              </Link>
            </p>
            {existsSync(join(process.cwd(), "public", cv)) && (
              <a href={cv} className="button" download>
                {copy.cv}
                <Icon name="down" />
              </a>
            )}
          </div>
          <Portrait />
        </div>
        <section className="section">
          <h2>{copy.skills}</h2>
          {Object.entries(skills).map(([category, items]) => (
            <div className="about-row" key={category}>
              <h3>{category}</h3>
              <Tech items={items} />
            </div>
          ))}
        </section>
        <section className="section">
          <h2>{copy.education}</h2>
          {education.map((e) => (
            <div className="about-row" key={e.course}>
              <h3>{e.course}</h3>
              <div>
                <strong>{e.school}</strong>
                <p>{e.dates}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="section">
          <h2>{copy.languages}</h2>
          <Tech items={person.languages} />
        </section>
      </div>
      <Experience />
      <Contact />
    </>
  )
}
