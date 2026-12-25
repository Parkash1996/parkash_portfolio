import { horizontal } from "./book"
import { gsap, SplitText } from "@/lib/gsap"
import type { Safe } from "./opening"
export function animateSections(root: HTMLElement, safe: Safe, reduce: boolean) {
  const select = gsap.utils.selector(root)
  const clean: (() => void)[] = []
  function reveal(el: HTMLElement, target: HTMLElement) {
    const show = safe(() => {
      gsap.set(target, { visibility: "visible" })
      if (!reduce)
        gsap.fromTo(
          target,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.48, overwrite: true },
        )
      else target.style.clipPath = "none"
    })
    const hide = safe(() => {
      if (!reduce)
        gsap.to(target, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.36,
          overwrite: true,
          onComplete: () => {
            target.style.visibility = "hidden"
          },
        })
      else target.style.visibility = "hidden"
    })
    el.addEventListener("pointerenter", show)
    el.addEventListener("focus", show)
    el.addEventListener("pointerleave", hide)
    el.addEventListener("blur", hide)
    clean.push(() => {
      el.removeEventListener("pointerenter", show)
      el.removeEventListener("pointerleave", hide)
      el.removeEventListener("focus", show)
      el.removeEventListener("blur", hide)
      target.style.removeProperty("visibility")
      target.style.removeProperty("clip-path")
    })
  }
  const previews = select(".work-shot")
  select(".project-index a").forEach((el, i) => reveal(el, previews[i]))
  if (matchMedia(horizontal).matches)
    select(".service").forEach((el) =>
      reveal(el, el.querySelector<HTMLElement>(".service-art")!),
    )
  if (!reduce) {
    for (const heading of select(".section h2,.details h2,.comparison h2")) {
      const split = SplitText.create(heading, {
        type: "lines",
        autoSplit: true,
        mask: "lines",
        aria: "auto",
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: heading, start: "top 94%", once: true },
          })
        },
      })
      clean.push(() => split.revert())
    }
    const diamonds = select(".filled")
    if (diamonds.length)
      gsap.from(diamonds, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: (i, el) => {
          const cell = el.parentElement as HTMLTableCellElement
          return (cell.cellIndex + (cell.parentElement as HTMLTableRowElement).rowIndex) * 0.05
        },
        scrollTrigger: {
          trigger: root.querySelector(".tools table"),
          start: "top 85%",
          once: true,
        },
      })
    const line = root.querySelector(".jobs mask line")
    if (line)
      gsap.from(line, {
        drawSVG: "0%",
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector(".jobs"),
          start: "top 78%",
          end: "bottom 75%",
          scrub: true,
        },
      })
    for (const preview of select(".comparison .screen")) {
      const inner = preview.querySelector("img,.placeholder")
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: preview, start: "top 95%", once: true },
      })
      reveal.from(preview, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.82 })
      if (inner) reveal.from(inner, { scale: 1.12, duration: 0.86 }, 0)
    }
  }
  return () => clean.forEach((fn) => fn())
}
