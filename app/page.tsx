import { person } from "@/content/site"
export default function Home() {
  return (
    <main className="wrap">
      <h1>{person.name}</h1>
      <p>{person.headline}</p>
    </main>
  )
}
