"use client"
import { copy } from "@/content/site"
export default function ErrorView({ reset }: { reset: () => void }) {
  return (
    <div className="wrap page">
      <h1>{copy.error}</h1>
      <button className="button" onClick={reset}>
        {copy.retry}
      </button>
    </div>
  )
}
