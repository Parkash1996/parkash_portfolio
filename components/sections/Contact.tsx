import { person, copy } from "@/content/site"
import { edition } from "@/content/folio"
import { mailConfig } from "@/lib/env"
import { ContactForm } from "./ContactForm"
import { ContactTools, FormDialog } from "./ContactTools"
import { Title } from "./Chapters"
export function Contact() {
  return (
    <footer id="contact" className="panel closing">
      <Title lines={edition.closing} />
      <div className="contact-links">
        {person.showPhone && (
          <a href={"tel:" + person.phone.replaceAll(" ", "")}>{person.phone}</a>
        )}
        {person.socials.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
        <ContactTools />
        {mailConfig() && (
          <FormDialog>
            <ContactForm />
          </FormDialog>
        )}
      </div>
      <div className="address">
        <span className="micro">{edition.mail}</span>
        <a href={"mailto:" + person.email}>{person.email}</a>
      </div>
      <a href="#top" className="micro to-top">
        {copy.top} ↑
      </a>
    </footer>
  )
}
