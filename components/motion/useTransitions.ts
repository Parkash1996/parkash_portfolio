"use client"
import { useRef, type RefObject } from "react"
import { usePathname, useRouter } from "next/navigation"
import { openChapter } from "./book"
import { gsap, Flip, useGSAP } from "@/lib/gsap"

type NodeRef = RefObject<HTMLDivElement | null>
export function useTransitions(root: NodeRef, restore: RefObject<number | null>) {
  const router = useRouter()
  const path = usePathname()
  const ghost = useRef<HTMLElement | null>(null)
  const last = useRef(path)
  const positions = useRef(new Map<string, number>())
  const travel = useRef(false)
  useGSAP(
    (_, safe) => {
      if (!root.current || !safe) return
      const container = root.current
      const wipe = container.querySelector<HTMLElement>(".wipe")!
      const initialRestoration = history.scrollRestoration
      history.scrollRestoration = "manual"
      const pop = safe(() => {
        if (location.pathname !== last.current) {
          positions.current.set(last.current, window.scrollY)
          restore.current = positions.current.get(location.pathname) ?? 0
          travel.current = true
        }
      })
      const click = safe((event: MouseEvent) => {
        if (
          event.button ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.defaultPrevented
        )
          return
        const link = event.target instanceof Element ? event.target.closest("a") : null
        if (
          link &&
          link.origin === location.origin &&
          link.pathname === location.pathname &&
          link.hash
        ) {
          const target = document.getElementById(link.hash.slice(1))
          if (target && openChapter(link.hash)) {
            event.preventDefault()
            if (location.hash !== link.hash) history.pushState(null, "", link.hash)
            target.tabIndex = -1
            target.focus({ preventScroll: true })
          }
          return
        }
        if (
          !link ||
          link.origin !== location.origin ||
          link.target ||
          link.hasAttribute("download") ||
          link.pathname === location.pathname
        )
          return
        positions.current.set(location.pathname, window.scrollY)
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const slug = link.dataset.study
        const source = slug
          ? (link.closest<HTMLElement>("[data-image]") ??
            container.querySelector<HTMLElement>(
              `.work-shot[data-image="${slug}"], .preview[data-image="${slug}"]`,
            ))
          : null
        const bounds = source?.getBoundingClientRect()
        if (
          source &&
          bounds &&
          bounds.width > 0 &&
          bounds.right > 0 &&
          bounds.left < innerWidth &&
          getComputedStyle(source).visibility === "visible" &&
          bounds.top < innerHeight &&
          bounds.bottom > 0
        ) {
          ghost.current?.remove()
          const image = document.createElement("div")
          image.append(...Array.from(source.childNodes).map((node) => node.cloneNode(true)))
          image.className = source.className
          image.setAttribute("aria-hidden", "true")
          image.removeAttribute("data-image")
          image.querySelector(".mobile")?.remove()
          image
            .querySelectorAll<HTMLElement>(".desktop,.chrome")
            .forEach((el) => (el.style.opacity = "1"))
          image.style.clipPath = "none"
          image.classList.add("project-flight")
          image.style.position = "fixed"
          image.style.visibility = "visible"
          Object.assign(image.style, {
            left: bounds.left + "px",
            top: bounds.top + "px",
            width: bounds.width + "px",
            height: bounds.height + "px",
          })
          container.appendChild(image)
          ghost.current = image
          gsap.delayedCall(1.6, () => image.remove())
          return
        }
        event.preventDefault()
        gsap
          .timeline({ overwrite: true })
          .fromTo(
            wipe,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.38, ease: "power3.inOut" },
          )
          .call(() => router.push(link.pathname + link.search + link.hash))
          .to(wipe, { clipPath: "inset(0 0 0 100%)", duration: 0.45, ease: "power3.inOut" })
      })
      container.addEventListener("click", click, true)
      window.addEventListener("popstate", pop)
      return () => {
        container.removeEventListener("click", click, true)
        window.removeEventListener("popstate", pop)
        history.scrollRestoration = initialRestoration
        ghost.current?.remove()
      }
    },
    { scope: root },
  )
  useGSAP(
    () => {
      if (path === last.current) return
      last.current = path
      if (!travel.current) {
        window.scrollTo(0, 0)
      }
      travel.current = false
      const image = ghost.current
      if (!image) return
      ghost.current = null
      const target = root.current?.querySelector<HTMLElement>(".study .preview")
      if (!target) {
        image.remove()
        return
      }
      Flip.fit(image, target, {
        scale: true,
        duration: 0.72,
        ease: "power3.inOut",
        onComplete: () => image.remove(),
      })
      return () => image.remove()
    },
    { scope: root, dependencies: [path], revertOnUpdate: true },
  )
}
