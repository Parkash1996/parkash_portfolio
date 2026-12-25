import { share } from "@/lib/share"
import { person } from "@/content/site"
export const alt = person.name
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export default function Image() {
  return share(person.name)
}
