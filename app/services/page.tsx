import Link from "next/link"
import { services } from "@/content/services"
import { pages, servicesPage } from "@/content/pages"
import { Icon } from "@/components/ui/Icons"
import { meta } from "@/lib/seo"
export const metadata = meta(
  "/services",
  pages["/services"].title,
  pages["/services"].description,
)
export default function Services() {
  return (
    <div className="wrap page">
      <h1>{servicesPage.h1}</h1>
      <p className="lead">{servicesPage.lead}</p>
      <section className="section service-list">
        {services.map((s) => (
          <div className="about-row" key={s.slug}>
            <h2>
              <Link href={"/services/" + s.slug}>
                {s.h1}
                <Icon name="right" />
              </Link>
            </h2>
            <p>{s.overview}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
