"use client"
import { useRef } from "react"
import { gsap, useGSAP, Draggable, media, ScrollTrigger } from "@/lib/gsap"
import { copy } from "@/content/site"

export function Resize({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLElement>(null)
  useGSAP(
    (context, safe) => {
      if (!scope.current || !safe) return
      const root = scope.current
      const frame = root.querySelector<HTMLElement>(".hero-frame")!
      const name = root.querySelector("h1")!
      const output = root.querySelector<HTMLElement>("[data-readout]")!
      const handle = root.querySelector<HTMLElement>(".handle")!
      const reset = root.querySelector("button")!
      let max = root.clientWidth,
        current = max
      let start = current,
        intro: gsap.core.Timeline | undefined
      const resize = (width: number) => {
        const min = Math.min(320, max)
        current = gsap.utils.clamp(min, max, Math.round(width))
        frame.style.width = current === max ? "100%" : current + "px"
        output.textContent = String(current)
        handle.setAttribute("aria-valuemin", String(min))
        handle.setAttribute("aria-valuemax", String(max))
        handle.setAttribute("aria-valuenow", String(current))
        handle.setAttribute("aria-valuetext", current + " " + copy.pixels)
        const ratio = (current - min) / (max - min || 1)
        const weight = Math.round(600 - ratio * 300)
        name.style.fontVariationSettings = `"opsz" 144, "wght" ${weight}, "SOFT" ${Math.round(100 * (1 - ratio))}`
      }
      const stop = () => {
        intro?.kill()
        intro = undefined
      }
      const refresh = () => ScrollTrigger.refresh(true)
      const full = safe(() => {
        stop()
        resize(max)
        refresh()
      })
      const keys = safe((e: KeyboardEvent) => {
        const positions: Record<string, number> = {
          Home: 320,
          End: max,
          ArrowLeft: current - 16,
          ArrowDown: current - 16,
          ArrowRight: current + 16,
          ArrowUp: current + 16,
        }
        if (Object.hasOwn(positions, e.key)) {
          e.preventDefault()
          stop()
          resize(positions[e.key])
          refresh()
        }
      })
      const proxy = document.createElement("div")
      const [drag] = Draggable.create(proxy, {
        type: "x",
        trigger: handle,
        cursor: "ew-resize",
        activeCursor: "ew-resize",
        onPress: safe(() => {
          stop()
          start = current
        }),
        onDrag: safe(function (this: Draggable) {
          resize(start + 2 * (this.x - this.startX))
        }),
        onRelease: safe(refresh),
      })
      const observer = new ResizeObserver(
        safe(() => {
          if (root.clientWidth === max) return
          stop()
          const expanded = current === max
          max = root.clientWidth
          resize(expanded ? max : current)
        }),
      )
      observer.observe(root)
      reset.addEventListener("click", full)
      handle.addEventListener("dblclick", full)
      handle.addEventListener("keydown", keys)
      const mm = gsap.matchMedia()
      mm.add(media, ({ conditions }) => {
        stop()
        resize(max)
        if (conditions?.reduce || max <= 390 || location.hash || window.scrollY) return
        try {
          if (sessionStorage.getItem("opened")) return
          sessionStorage.setItem("opened", "1")
        } catch {
          return
        }
        const model = { width: 390 }
        resize(model.width)
        intro = gsap
          .timeline({ onUpdate: () => resize(model.width), onComplete: refresh })
          .to(model, { width: Math.min(max, 768), duration: 0.63 }, 0.12)
          .to(model, { width: max, duration: 0.77 }, 0.84)
      })
      return () => {
        stop()
        mm.revert()
        observer.disconnect()
        drag.kill()
        reset.removeEventListener("click", full)
        handle.removeEventListener("dblclick", full)
        handle.removeEventListener("keydown", keys)
      }
    },
    { scope },
  )
  return (
    <section className="wrap hero" ref={scope}>
      {children}
    </section>
  )
}
