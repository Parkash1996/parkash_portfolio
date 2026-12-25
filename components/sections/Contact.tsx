import { mailConfig } from "@/lib/env"
import { ContactForm } from "./ContactForm"
import { person, copy } from "@/content/site"
import { Icon, Flower } from "@/components/ui/Icons"
import { ContactTools, Clock } from "./ContactTools"
export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>{copy.contact}</h2>
        <div className="address">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <ContactTools />
        </div>
        {person.showPhone && (
          <a className="text-link" href={`tel:${person.phone.replaceAll(" ", "")}`}>
            {person.phone}
          </a>
        )}
        {person.socials.map((s) => (
          <a
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
            key={s.url}
            href={s.url}
          >
            {s.label}
          </a>
        ))}
        {mailConfig() && <ContactForm />}
        <div className="footer-row">
          <Flower />
          <Clock />
          <a className="text-link" href="#top">
            {copy.top}
            <Icon name="up" size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
