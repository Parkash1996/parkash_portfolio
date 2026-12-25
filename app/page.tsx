import { Cover, Introduction, Practice, Employers } from "@/components/sections/Chapters"
import { ProjectWall, Selected } from "@/components/sections/Projects"
import { Contact } from "@/components/sections/Contact"
import { meta, structured } from "@/lib/seo"
import { person } from "@/content/site"
export const metadata = meta("/", person.name + " — " + person.role, person.intro)
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structured() }} />
      <div className="book">
        <div className="book-viewport">
          <div className="book-track">
            <Cover />
            <Introduction />
            <ProjectWall />
            <Selected />
            <Practice />
            <Employers />
            <Contact />
          </div>
        </div>
      </div>
    </>
  )
}
