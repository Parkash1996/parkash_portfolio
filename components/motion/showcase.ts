import { gsap, ScrollSmoother } from "@/lib/gsap"
import type { Safe } from "./sections"

// Layout coordinates stay stable while the frame and scroll wrapper transform.
function point(element: HTMLElement) {
  let x = 0,
    y = 0
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    x += node.offsetLeft
    y += node.offsetTop
  }
  return { x, y }
}
function dock(root: HTMLElement, stage: HTMLElement) {
  const hero = root.querySelector<HTMLElement>(".hero-frame")!
  const target = stage.querySelector<HTMLElement>(".stage-screen")!
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root.querySelector(".hero"),
      start: "top top",
      endTrigger: stage,
      end: "center center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
  const first = target.querySelector(".preview")
  timeline
    .fromTo(
      first,
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.27 },
      0.73,
    )
    .from(target.querySelector(".desktop > *"), { scale: 1.12, duration: 0.27 }, 0.73)
    .from(stage.querySelector(".section-heading"), { opacity: 0, duration: 0.14 }, 0.86)
    .to(
      hero,
      {
        transformOrigin: "0 0",
        x: () => point(target).x - point(hero).x,
        y: () => point(target).y - point(hero).y,
        scaleX: () => target.offsetWidth / hero.offsetWidth,
        scaleY: () => target.offsetHeight / hero.offsetHeight,
        duration: 1,
      },
      0,
    )
    .to(hero, { opacity: 0, duration: 0.25 }, 0.75)
    .to(root.querySelector(".hero-note"), { opacity: 0, duration: 0.16 }, 0)
}
export function pinProjects(root: HTMLElement, stage: HTMLElement, safe: Safe) {
  stage.classList.add("pinned")
  const slides = Array.from(stage.querySelectorAll<HTMLElement>(".feature"))
  const buttons = Array.from(stage.querySelectorAll<HTMLButtonElement>(".project-control"))
  const count = slides.length
  dock(root, stage)
  let active = -1
  const activate = (index: number) => {
    if (active === index) return
    active = index
    slides.forEach((el, i) => {
      el.inert = i !== index
      buttons[i].setAttribute("aria-pressed", String(i === index))
    })
  }
  activate(0)
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "center center",
      end: () => "+=" + innerHeight * 1.2 * count,
      pin: true,
      scrub: 0.35,
      invalidateOnRefresh: true,
      snap: {
        inertia: false,
        snapTo: (p: number) => {
          const t = p * count
          const nearest = Math.round(t)
          return nearest > 0 && nearest < count && Math.abs(t - nearest) < 0.13
            ? (nearest + 0.13) / count
            : p
        },
        delay: 0.18,
        duration: { min: 0.18, max: 0.42 },
        ease: "power2.out",
      },
      onUpdate: (self) =>
        activate(Math.min(count - 1, Math.floor(self.progress * count + 0.04))),
    },
  })
  const handlers = slides.map((slide, i) => {
    const preview = slide.querySelector<HTMLElement>(".preview")!
    const mobile = preview.querySelector<HTMLElement>(".mobile")!
    const screen = preview.querySelector<HTMLElement>(".desktop")!
    const inner = screen.firstElementChild!
    const content = slide.querySelector(".feature-copy")
    if (i > 0) {
      tl.from(slide, { autoAlpha: 0, duration: 0.14 }, i - 0.12).from(
        content,
        { y: 34, duration: 0.24 },
        i - 0.1,
      )
      tl.fromTo(
        preview,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.19 },
        i - 0.12,
      ).from(inner, { scale: 1.12, duration: 0.24 }, i - 0.12)
    }
    tl.to(
      preview,
      {
        clipPath: () => {
          const inset = 50 - (50 * mobile.offsetWidth) / preview.offsetWidth
          return `inset(0% ${inset}% 0% ${inset}%)`
        },
        duration: 0.38,
      },
      i + 0.31,
    )
      .to([screen, preview.querySelector(".chrome")], { opacity: 0, duration: 0.17 }, i + 0.49)
      .from(mobile, { opacity: 0, duration: 0.19 }, i + 0.49)
      .from(mobile.firstElementChild, { scale: 1.12, duration: 0.25 }, i + 0.46)
    if (i < count - 1) tl.to(slide, { autoAlpha: 0, duration: 0.13 }, i + 0.83)
    const go = safe(() => {
      const st = tl.scrollTrigger!
      const y = st.start + ((st.end - st.start) * (i + 0.22)) / count
      const smoother = ScrollSmoother.get()
      if (smoother) smoother.scrollTo(y, true)
      else window.scrollTo(0, y)
    })
    buttons[i].addEventListener("click", go)
    return go
  })
  tl.to({}, { duration: 0.29 }, count - 0.29)
  return () => {
    stage.classList.remove("pinned")
    slides.forEach((el, i) => {
      el.inert = false
      buttons[i].removeEventListener("click", handlers[i])
    })
  }
}
