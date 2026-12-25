"use client"
import { useRef } from "react"
import { gsap, media, Flip, useGSAP, ScrollTrigger } from "@/lib/gsap"
export function WorkGrid({ children, filter }: { children: React.ReactNode; filter: string }) {
  const scope = useRef<HTMLDivElement>(null)
  const previous = useRef<ReturnType<typeof Flip.getState> | null>(null)
  useGSAP(
    (_, safe) => {
      if (!scope.current || !safe) return
      const container = scope.current
      const capture = safe((event: MouseEvent) => {
        if (
          event.target instanceof Element &&
          event.target.closest(".filters a") &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          previous.current = Flip.getState(container.querySelectorAll("article:not([hidden])"))
        }
      })
      container.addEventListener("click", capture, true)
      return () => container.removeEventListener("click", capture, true)
    },
    { scope },
  )
  useGSAP(
    () => {
      if (!scope.current) return
      if (previous.current) {
        Flip.from(previous.current, {
          targets: scope.current.querySelectorAll("article:not([hidden])"),
          duration: 0.6,
          scale: true,
          ease: "power3.out",
          prune: true,
        })
        previous.current = null
      }
      const holder = scope.current
      const mm = gsap.matchMedia(holder)
      mm.add(media, ({ conditions }) => {
        if (conditions?.reduce) return
        for (const frame of holder.querySelectorAll("article:not([hidden]) .preview")) {
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: frame, start: "top 97%", once: true },
          })
          timeline
            .from(frame, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.76 })
            .from(frame.querySelector(".screen > *"), { scale: 1.12, duration: 0.85 }, 0)
        }
      })
      ScrollTrigger.refresh(true)
      return () => mm.revert()
    },
    { scope, dependencies: [filter], revertOnUpdate: true },
  )
  return <div ref={scope}>{children}</div>
}
