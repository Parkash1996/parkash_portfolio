"use client"
import { useRef } from "react"
import { usePathname } from "next/navigation"
import { gsap, media, ScrollTrigger, ScrollSmoother, useGSAP } from "@/lib/gsap"
import { Pattern } from "@/components/stitch/Pattern"
import { useTransitions } from "./useTransitions"

export function Shell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const path = usePathname()
  const restore = useRef<number | null>(null)
  useTransitions(root, restore)
  useGSAP(
    (_, safe) => {
      if (!safe || !root.current) return
      const container = root.current
      const mm = gsap.matchMedia(container)
      mm.add(media, ({ conditions }) => {
        if (!conditions?.desktop || conditions.reduce || navigator.maxTouchPoints > 0) return
        const smoother = ScrollSmoother.create({
          wrapper: container.querySelector<HTMLElement>(".smooth-wrap")!,
          content: container.querySelector<HTMLElement>(".smooth-body")!,
          smooth: 1.2,
        })
        // Reconcile isolated wheel or history jumps after the smoothing window.
        let settle = 0
        const sync = safe(() => {
          clearTimeout(settle)
          settle = window.setTimeout(() => {
            if (Math.abs(window.scrollY - smoother.scrollTop()) > 2) {
              smoother.scrollTop(window.scrollY)
              ScrollTrigger.update()
            }
          }, 1250)
        })
        window.addEventListener("scroll", sync, { passive: true })
        return () => {
          clearTimeout(settle)
          window.removeEventListener("scroll", sync)
          smoother.kill()
        }
      })
      const handle = safe((event: MouseEvent) => {
        const cell = event.target instanceof Element ? event.target.closest("td,th") : null
        container.querySelectorAll(".highlight").forEach((c) => c.classList.remove("highlight"))
        if (cell instanceof HTMLTableCellElement) {
          container
            .querySelectorAll(`tr > :nth-child(${cell.cellIndex + 1})`)
            .forEach((c) => c.classList.add("highlight"))
        }
      })
      const tableEvent = safe((event: Event) => {
        if (event.target instanceof Element && event.target.closest("table"))
          handle(event as MouseEvent)
      })
      const clear = safe((event: Event) => {
        if (event.target instanceof Element && event.target.closest("table"))
          container
            .querySelectorAll(".highlight")
            .forEach((c) => c.classList.remove("highlight"))
      })
      const listeners = {
        mouseover: tableEvent,
        focusin: tableEvent,
        focusout: clear,
        mouseout: clear,
      }
      for (const [name, fn] of Object.entries(listeners)) container.addEventListener(name, fn)
      return () => {
        mm.revert()
        for (const [name, fn] of Object.entries(listeners))
          container.removeEventListener(name, fn)
      }
    },
    { scope: root },
  )

  useGSAP(
    (_, safe) => {
      if (!safe || !root.current) return
      const container = root.current
      const mm = gsap.matchMedia(container)
      let disposed = false
      let raf = 0
      const refresh = safe(() => {
        if (disposed) return
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          ScrollTrigger.refresh()
          container.dataset.scrollTriggers = String(ScrollTrigger.getAll().length)
        })
      })
      const mount = (module: typeof import("./sections")) => {
        if (disposed) return
        mm.add(media, ({ conditions }) => {
          if (!conditions || conditions.reduce) return
          return module.animateSections(
            container,
            Boolean(conditions.desktop) && !navigator.maxTouchPoints,
            safe,
          )
        })
        ScrollTrigger.refresh()
        const hash = location.hash.slice(1)
        const target = hash && document.getElementById(hash)
        const y = restore.current
        restore.current = null
        const smoother = ScrollSmoother.get()
        if (y !== null) {
          if (smoother) smoother.scrollTop(y)
          else window.scrollTo(0, y)
        } else if (target) {
          if (smoother) smoother.scrollTo(target, false, "top top")
          else target.scrollIntoView()
        }
        refresh()
      }
      void import("./sections").then(mount)
      document.fonts.ready.then(refresh)
      container.addEventListener("load", refresh, true)
      return () => {
        disposed = true
        mm.revert()
        cancelAnimationFrame(raf)
        container.removeEventListener("load", refresh, true)
      }
    },
    { scope: root, dependencies: [path], revertOnUpdate: true },
  )
  return (
    <div ref={root}>
      <div className="smooth-wrap">
        <div className="smooth-body">{children}</div>
      </div>
      <div className="wipe" aria-hidden="true">
        <Pattern seed="every-width" />
      </div>
    </div>
  )
}
