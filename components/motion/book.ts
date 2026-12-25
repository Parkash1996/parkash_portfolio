import { gsap, ScrollTrigger } from "@/lib/gsap"

// Distances are expressed in panel widths. The work wall occupies an extra
// stretch of scroll while its title opens and the photographs move forward.
const stops = {
  top: 0,
  cover: 0,
  intro: 1,
  gallery: 2.68,
  selected: 4.1,
  services: 5.1,
  experience: 6.8,
  contact: 7.8,
}
const duration = stops.contact
const chapters = [0, 1, 2.68, 4.1, 5.1, 5.72, 6.8, 7.8]
export const horizontal =
  "(min-width:960px) and (min-height:480px) and (pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)"

export function openChapter(hash: string, immediate = false) {
  const trigger = ScrollTrigger.getById("chapters")
  const key = hash.slice(1) as keyof typeof stops
  if (!trigger || !Object.hasOwn(stops, key)) return false
  const y = trigger.start + ((trigger.end - trigger.start) * stops[key]) / duration
  window.scrollTo(0, y)
  if (immediate) {
    ScrollTrigger.update()
    trigger.getTween()?.progress(1)
  }
  return true
}

export function bindBook(book: HTMLElement, rail: HTMLElement) {
  const track = book.querySelector<HTMLElement>(".book-track")!
  const select = gsap.utils.selector(book)
  const progress = rail.querySelector<HTMLElement>(".rail-progress")!
  const timeline = gsap.timeline({ defaults: { ease: "none" }, paused: true })
  timeline
    .to(track, { xPercent: -200, duration: 2 }, 0)
    .to(track, { xPercent: -670, duration: 4.7 }, 3.1)
    .from(select(".intro .statement"), { y: 60, opacity: 0, duration: 0.29 }, 0.63)
    .from(select(".intro .portrait"), { clipPath: "inset(0 100% 0 0)", duration: 0.27 }, 0.7)
    .to(select(".wall .wall-title span:first-child"), { x: "-46vw", duration: 0.52 }, 2.09)
    .to(select(".wall .wall-title span:last-child"), { x: "46vw", duration: 0.52 }, 2.09)
    .fromTo(
      select(".mosaic"),
      { clipPath: "inset(50% 50% 50% 50%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6 },
      2.09,
    )
    .fromTo(select(".tiles-grid"), { scale: 0.32 }, { scale: 1.06, duration: 0.88 }, 2.15)
    .from(
      select(".project-index a"),
      { clipPath: "inset(100% 0 0 0)", y: 40, duration: 0.18, stagger: 0.032 },
      3.71,
    )
    .from(select(".practice .statement"), { y: 50, opacity: 0, duration: 0.22 }, 4.5)
    .from(
      select(".employer-list a"),
      { clipPath: "inset(0 0 100% 0)", y: 65, duration: 0.22, stagger: 0.052 },
      6.39,
    )
    .from(
      select(".closing .line-mask>span"),
      { yPercent: 112, stagger: 0.07, duration: 0.33 },
      7.36,
    )
    .from(
      select(".closing .address,.closing .contact-links,.closing .to-top"),
      { opacity: 0, y: 16, duration: 0.23 },
      7.57,
    )
  let primed = false
  const railState = (ratio = timeline.progress()) => {
    const time = ratio * duration
    if (!primed && time > 0.65) {
      primed = true
      // The clipped gallery is offscreen until the two words separate.
      for (const image of book.querySelectorAll<HTMLImageElement>(".mosaic img"))
        image.loading = "eager"
    }
    const tone =
      time < 0.96
        ? "cover"
        : time < 1.96
          ? "intro"
          : time < 3.07
            ? "wall"
            : time < 5.06
              ? "selection"
              : time < 6.75
                ? "practice"
                : time < 7.76
                  ? "employers"
                  : "closing"
    if (rail.dataset.tone !== tone) rail.dataset.tone = tone
    progress.style.transform = `scaleY(${ratio})`
  }
  timeline.eventCallback("onUpdate", railState)
  railState()
  const trigger = ScrollTrigger.create({
    id: "chapters",
    animation: timeline,
    trigger: book,
    start: "top top",
    end: "bottom bottom",
    scrub: 0.62,
    invalidateOnRefresh: true,
    onRefresh: (self) => railState(self.progress),
  })
  const keys = (event: KeyboardEvent) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      document.querySelector("dialog[open]")
    )
      return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    const time = trigger.progress * duration
    const next =
      event.key === "ArrowRight"
        ? chapters.find((t) => t > time + 0.04)
        : chapters.findLast((t) => t < time - 0.04)
    if (next !== undefined) window.scrollTo(0, (trigger.end * next) / duration)
  }
  const focus = (event: FocusEvent) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible"))
      return
    const panel = event.target.closest<HTMLElement>(".panel")
    if (!panel) return
    if (event.target.closest(".service")) {
      const service = event.target.closest<HTMLElement>(".service")!
      const position = (service.offsetLeft + service.offsetWidth / 2) / track.offsetWidth
      window.scrollTo(
        0,
        (trigger.end * (5.1 + Math.min(0.7, Math.max(0, position - 0.5)))) / duration,
      )
    } else openChapter("#" + panel.id, true)
  }
  const jump = () => openChapter(location.hash)
  window.addEventListener("hashchange", jump)
  window.addEventListener("keydown", keys)
  book.addEventListener("focusin", focus)
  return () => {
    window.removeEventListener("hashchange", jump)
    window.removeEventListener("keydown", keys)
    book.removeEventListener("focusin", focus)
    delete rail.dataset.tone
    progress.style.removeProperty("transform")
  }
}
