import { notFound } from "next/navigation"
import Link from "next/link"
import { services } from "@/content/services"
import { featured } from "@/content/projects"
import { person } from "@/content/site"
import { meta, serviceData } from "@/lib/seo"
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}
export const dynamicParams = false
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()
  return meta("/services/" + service.slug, service.title, service.description)
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()
  const [lead, ...rest] = service.intro
  return (
    <article className="wrap page service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceData(service) }}
      />
      <h1>{service.h1}</h1>
      <p className="lead">{lead}</p>
      {rest.map((text) => (
        <p className="lead" key={text}>
          {text}
        </p>
      ))}
      <section className="section">
        <h2>{service.included.heading}</h2>
        {service.included.items.map(([name, text]) => (
          <div className="about-row" key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <section className="section">
        <h2>{service.process.heading}</h2>
        <ol className="steps">
          {service.process.steps.map(([name, text], i) => (
            <li className="about-row" key={name}>
              <h3>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")} </span>
                {name}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section">
        <h2>{service.projects.heading}</h2>
        <p className="lead">{service.projects.text}</p>
        <ul className="link-list">
          {service.projects.links.map(([target, label]) => {
            const study = featured.find((p) => p.slug === target)
            return (
              <li key={target}>
                <Link
                  className="text-link arrow"
                  href={study ? "/work/" + study.slug : target}
                  data-study={study?.slug}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
      <section className="section">
        <h2>Questions people ask</h2>
        {service.faqs.map(([question, answer]) => (
          <div className="about-row" key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </section>
      <section className="section">
        <h2>{service.cta.heading}</h2>
        <p className="lead">{service.cta.text}</p>
        <ul className="link-list">
          <li>
            <a className="text-link" href={"mailto:" + person.email}>
              Email me at {person.email}
            </a>
          </li>
          <li>
            <a className="text-link" href={"tel:" + person.phone.replaceAll(" ", "")}>
              Call me on {person.phone}
            </a>
          </li>
        </ul>
      </section>
    </article>
  )
}
