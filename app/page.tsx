import { Hero } from "@/components/frame/Hero"
import { Selected, More } from "@/components/sections/Projects"
import { Tools } from "@/components/sections/Tools"
import { Experience } from "@/components/sections/Experience"
import { meta, structured } from "@/lib/seo"
import { person } from "@/content/site"
export const metadata = meta("/", person.name + " — " + person.role, person.intro)
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structured() }} />
      <Hero />
      <Selected />
      <More />
      <Tools />
      <Experience />
    </>
  )
}
