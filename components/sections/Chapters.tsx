import Link from "next/link"
import Image from "next/image"
import { edition, services } from "@/content/folio"
import { jobs } from "@/content/experience"
import { person } from "@/content/site"
import { Clock } from "./ContactTools"
import { Icon } from "../ui/Icons"

export function Title({ lines, heading = false }: { lines: string[]; heading?: boolean }) {
  const Tag = heading ? "h1" : "h2"
  return (
    <Tag className="giant" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="line-mask" key={line}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
export function Cover() {
  const years = Array.from(
    { length: edition.year - edition.start + 1 },
    (_, i) => edition.start + i,
  )
  return (
    <section className="panel cover" id="cover">
      <div className="opening" aria-hidden="true">
        <div className="rolling-year">
          <div>
            {years.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
        </div>
        <span className="opening-caption">{edition.loading}</span>
        <div className="load-rule" />
      </div>
      <Title lines={person.name.split(" ")} heading />
      <p className="cover-role">{edition.hero}</p>
      <div className="location">
        <Clock />
      </div>
      <div className="tenure">
        {person.experience}
        <br />
        {edition.experience}
      </div>
      <a className="scroll-link" href="#intro">
        {edition.scroll}
      </a>
    </section>
  )
}
export function Portrait() {
  return (
    <div className="portrait">
      <Image
        src="/portrait.png"
        width={1080}
        height={1220}
        alt={person.name}
        sizes="(max-width:760px) 85vw,40vw"
      />
    </div>
  )
}
export function Introduction() {
  return (
    <section className="panel intro" id="intro">
      <h2 className="chapter">{edition.chapters[0]}</h2>
      <p className="aside-note">
        {edition.languages}
        <br />
        {person.languages.join(", ")}
      </p>
      <div className="right-column">
        <span className="micro">{edition.intro}</span>
        <p className="statement">{edition.bio}</p>
        <Portrait />
        <Link className="more-link" href="/about">
          {edition.about}
          <Icon name="right" size={23} />
        </Link>
      </div>
    </section>
  )
}
export function Practice() {
  return (
    <section className="panel practice" id="services">
      <div className="practice-intro">
        <h2 className="chapter">{edition.chapters[2]}</h2>
        <div className="practice-text">
          <span className="micro">{edition.practice}</span>
          <p className="statement">{person.headline}</p>
        </div>
      </div>
      {services.map(({ name, description, slug, view }, i) => (
        <Link href={"/work/" + slug} className="service" key={name}>
          <div aria-hidden="true" className={"service-art " + view + "-art"}>
            <Image
              src={`/work/${slug}/${view}.webp`}
              alt=""
              width={view === "mobile" ? 390 : 1440}
              height={view === "mobile" ? 844 : 900}
              sizes="(max-width:700px) 86vw,30vw"
            />
          </div>
          <span className="numeral" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{name}</h3>
          <p>{description}</p>
        </Link>
      ))}
    </section>
  )
}
export function Employers() {
  return (
    <section className="panel employers" id="experience">
      <h2 className="chapter">{edition.chapters[3]}</h2>
      <p className="aside-note micro">{edition.historyNote}</p>
      <div className="right-column">
        <span className="micro">{edition.history}</span>
        <div className="employer-list">
          {jobs.map((j, i) => (
            <Link href={"/about#job-" + i} key={j.employer}>
              <span>{j.employer.replace(" Pvt. Ltd.", "")}</span>
              <small>
                {j.title} · {j.dates}
              </small>
            </Link>
          ))}
        </div>
        <Link className="more-link" href="/about#experience">
          {edition.journey}
          <Icon name="right" size={23} />
        </Link>
      </div>
    </section>
  )
}
