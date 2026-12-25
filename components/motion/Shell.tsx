"use client"
import { useRef } from "react"
import { usePathname } from "next/navigation"
import { gsap, media, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { useTransitions } from "./useTransitions"
import { bindBook, horizontal, openChapter } from "./book"
import { enter } from "./opening"
import { bindMobile, vertical } from "./mobile"
import { Pattern } from "@/components/stitch/Pattern"

export function Shell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const path = usePathname()
  const restore = useRef<number | null>(null)
  useTransitions(root, restore)
  useGSAP(
    (_, safe) => {
      if (!root.current || !safe) return
      const container = root.current
      const mm = gsap.matchMedia(container)
      const book = container.querySelector<HTMLElement>(".book")
      const rail = container.querySelector<HTMLElement>(".rail")!
      if (book) {
        mm.add(horizontal, () => bindBook(book, rail))
        mm.add(horizontal, () => enter(book, safe))
        mm.add(vertical, () => bindMobile(book, rail))
        mm.add(vertical, () => enter(book, safe))
      }
      const column = safe((event: Event) => {
        if (!(event.target instanceof HTMLTableCellElement)) return
        container.querySelectorAll(".highlight").forEach((c) => c.classList.remove("highlight"))
        if (event.type === "mouseover" || event.type === "focusin") {
          container
            .querySelectorAll(`tr > :nth-child(${event.target.cellIndex + 1})`)
            .forEach((c) => c.classList.add("highlight"))
        }
      })
      const names = ["mouseover", "mouseout", "focusin", "focusout"]
      names.forEach((n) => container.addEventListener(n, column))
      let disposed = false
      let frame = 0
      const refresh = safe(() => {
        if (disposed) return
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh()
          container.dataset.scrollTriggers = String(ScrollTrigger.getAll().length)
        })
      })
      const y = restore.current
      restore.current = null
      ScrollTrigger.refresh()
      if (y !== null) {
        window.scrollTo(0, y)
        ScrollTrigger.update()
        ScrollTrigger.getById("chapters")?.getTween()?.progress(1)
      } else if (location.hash && !openChapter(location.hash, true)) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
      }
      void import("./sections").then((module) => {
        if (disposed) return
        mm.add(media, ({ conditions }) =>
          module.animateSections(container, safe, Boolean(conditions?.reduce)),
        )
        refresh()
      })
      document.fonts.ready.then(refresh)
      if (!book) container.addEventListener("load", refresh, true)
      return () => {
        disposed = true
        cancelAnimationFrame(frame)
        mm.revert()
        names.forEach((n) => container.removeEventListener(n, column))
        container.removeEventListener("load", refresh, true)
      }
    },
    { scope: root, dependencies: [path], revertOnUpdate: true },
  )
  return (
    <div className="site" ref={root}>
      {children}
      <div className="wipe" aria-hidden="true">
        <Pattern seed="every-width" />
      </div>
    </div>
  )
}
