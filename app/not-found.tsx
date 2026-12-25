import Link from "next/link"
import { copy } from "@/content/site"
import { Flower } from "@/components/ui/Icons"
export default function NotFound() {
  return (
    <div className="wrap page">
      <Flower />
      <h1>{copy.missing}</h1>
      <Link className="button" href="/">
        {copy.home}
      </Link>
    </div>
  )
}
