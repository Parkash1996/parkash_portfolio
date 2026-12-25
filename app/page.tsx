import { Hero } from "@/components/frame/Hero"
import { Selected, More } from "@/components/sections/Projects"
import { Tools } from "@/components/sections/Tools"
import { Experience } from "@/components/sections/Experience"
export default function Home() {
  return (
    <>
      <Hero />
      <Selected />
      <More />
      <Tools />
      <Experience />
    </>
  )
}
