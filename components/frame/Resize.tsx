"use client"
import { useRef } from "react"
import { Icon } from "@/components/ui/Icons"
import { gsap, useGSAP, Draggable, ScrollTrigger } from "@/lib/gsap"
import { copy } from "@/content/site"

export function Resize({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLElement>(null)
  useGSAP(
    (context, safe) => {
      if (!scope.current || !safe) return
      const root = scope.current
      const frame = root.querySelector<HTMLElement>(".hero-frame")!
      const output = root.querySelector<HTMLElement>("[data-readout]")!
      const handle = root.querySelector<HTMLElement>(".handle")!
      const reset = root.querySelector("button")!
      let max = root.clientWidth,
        current = max
      let start = current
      const resize = (width: number) => {
        const min = Math.min(320, max)
        current = gsap.utils.clamp(min, max, Math.round(width))
        frame.style.width = current === max ? "100%" : current + "px"
        output.textContent = String(current)
        handle.setAttribute("aria-valuemin", String(min))
        handle.setAttribute("aria-valuemax", String(max))
        handle.setAttribute("aria-valuenow", String(current))
        handle.setAttribute("aria-valuetext", current + " " + copy.pixels)
      }
      const refresh = () => ScrollTrigger.refresh(true)
      const full = safe(() => {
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
          const expanded = current === max
          max = root.clientWidth
          resize(expanded ? max : current)
        }),
      )
      observer.observe(root)
      reset.addEventListener("click", full)
      handle.addEventListener("dblclick", full)
      handle.addEventListener("keydown", keys)
      resize(max)
      return () => {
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
    <section className="resizer" ref={scope}>
      <div className="hero-frame">
        {children}
        <div
          className="handle"
          role="slider"
          aria-label={copy.resize}
          tabIndex={0}
          aria-valuenow={320}
        >
          <Icon name="width" />
        </div>
      </div>
      <div className="measure">
        <span>
          {copy.drag} · <span data-readout /> {copy.unit}
        </span>
        <button type="button" aria-label={copy.reset}>
          <Icon name="reset" />
        </button>
      </div>
    </section>
  )
}
