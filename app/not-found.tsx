import Link from "next/link"
import { copy } from "@/content/site"

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>{copy.missing}</h1>
      <Link className="button" href="/">
        {copy.home}
      </Link>
    </div>
  )
}
