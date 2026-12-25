import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"
import { pinProjects } from "./showcase"
export type Safe = ReturnType<typeof import("@gsap/react").useGSAP>["contextSafe"]

export function animateSections(root: HTMLElement, desktop: boolean, safe: Safe) {
  const select = gsap.utils.selector(root)
  const cleanup: (() => void)[] = []
  const stage = root.querySelector<HTMLElement>(".selected-stage")
  if (desktop && stage) cleanup.push(pinProjects(root, stage, safe))
  for (const heading of select(".section h2, .details h2, .comparison h2, footer h2")) {
    const split = SplitText.create(heading, {
      type: "lines",
      autoSplit: true,
      mask: "lines",
      linesClass: "line",
      aria: "auto",
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 115,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: heading, start: "top 94%", once: true },
        })
      },
    })
    cleanup.push(() => split.revert())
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
  for (const preview of select(
    desktop
      ? ".study .preview, .comparison .screen"
      : ".study .preview, .comparison .screen, .feature .preview",
  )) {
    const inner = preview.querySelector("img,.placeholder")
    const reveal = gsap.timeline({
      scrollTrigger: { trigger: preview, start: "top 95%", once: true },
    })
    reveal.from(preview, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.82 })
    if (inner) reveal.from(inner, { scale: 1.12, duration: 0.86 }, 0)
  }
  const email = root.querySelector<HTMLElement>(".address a")!
  const hover = safe(() => {
    gsap.to(email, {
      fontVariationSettings: '"wght" 600, "SOFT" 95',
      duration: 0.45,
      overwrite: true,
    })
  })
  const leave = safe(() => {
    gsap.to(email, {
      fontVariationSettings: '"wght" 350, "SOFT" 30',
      duration: 0.45,
      overwrite: true,
    })
  })
  email.addEventListener("mouseenter", hover)
  email.addEventListener("mouseleave", leave)
  email.addEventListener("focus", hover)
  email.addEventListener("blur", leave)
  ScrollTrigger.sort()
  return () => {
    cleanup.forEach((fn) => fn())
    email.removeEventListener("mouseenter", hover)
    email.removeEventListener("mouseleave", leave)
    email.removeEventListener("focus", hover)
    email.removeEventListener("blur", leave)
  }
}
