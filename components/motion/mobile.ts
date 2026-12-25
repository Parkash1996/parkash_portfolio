import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"

// Touch and narrow screens read the book top to bottom. Each chapter keeps the
// desktop vocabulary (masked lines, the opening wall, stacked practice cards)
// but is driven by vertical scroll instead of the horizontal track.
export const vertical = [
  "(max-width:959px)",
  "(max-height:479px)",
  "(pointer:coarse)",
  "(hover:none)",
]
  .map((q) => "(prefers-reduced-motion:no-preference) and " + q)
  .join(", ")

export function bindMobile(book: HTMLElement, rail: HTMLElement) {
  const select = gsap.utils.selector(book)
  const progress = rail.querySelector<HTMLElement>(".rail-progress")
  const splits: SplitText[] = []
  book.dataset.motion = "mobile"

  // Cover drifts up and dims as the first chapter slides over it.
  gsap.to(select(".cover > :not(.opening)"), {
    yPercent: -18,
    opacity: 0.25,
    ease: "none",
    scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: true },
  })

  // Statements rise line by line, as in the reference.
  for (const text of select(".intro .statement, .practice .statement")) {
    const split = SplitText.create(text, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      aria: "auto",
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: text, start: "top 88%", once: true },
        }),
    })
    splits.push(split)
  }
  for (const label of select(".chapter, .right-column > .micro, .practice-text .micro"))
    gsap.from(label, {
      clipPath: "inset(0 0 100% 0)",
      y: 18,
      duration: 0.6,
      scrollTrigger: { trigger: label, start: "top 92%", once: true },
    })

  // Portrait opens from the bottom while the photograph settles.
  const portrait = book.querySelector(".intro .portrait")
  if (portrait) {
    gsap.fromTo(
      portrait,
      { clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: portrait, start: "top 95%", end: "top 45%", scrub: 0.5 },
      },
    )
    gsap.fromTo(
      portrait.querySelector("img"),
      { scale: 1.25 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: portrait,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    )
  }

  // THE / WORK part while the wall of screens grows between them.
  const wall = book.querySelector<HTMLElement>(".wall")
  if (wall) {
    for (const image of wall.querySelectorAll<HTMLImageElement>("img")) image.loading = "eager"
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wall,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      })
      .to(select(".wall .wall-title span:first-child"), { yPercent: -235 }, 0)
      .to(select(".wall .wall-title span:last-child"), { yPercent: 235 }, 0)
      .fromTo(
        select(".mosaic"),
        { clipPath: "inset(50% 50% 50% 50%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85 },
        0,
      )
      .fromTo(select(".tiles-grid"), { scale: 0.42 }, { scale: 1, duration: 1 }, 0)
      .to(select(".wall .wall-title"), { opacity: 0, duration: 0.25 }, 0.75)
  }

  // Lists step in one row at a time.
  for (const list of select(".project-index, .employer-list"))
    gsap.from(list.children, {
      yPercent: 70,
      opacity: 0,
      duration: 0.7,
      stagger: 0.07,
      scrollTrigger: { trigger: list, start: "top 85%", once: true },
    })

  // Practice cards stack: each one sinks back as the next slides over it.
  const services = select(".service")
  services.forEach((card, i) => {
    const art = card.querySelector(".service-art img")
    if (art)
      gsap.fromTo(
        art,
        { yPercent: 12, scale: 1.08 },
        {
          yPercent: -6,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true },
        },
      )
    const next = services[i + 1]
    if (next)
      gsap.to(card, {
        scale: 0.9,
        filter: "brightness(0.45)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top 50%", end: "top top", scrub: true },
      })
  })

  // Experience: the row under the reading line is highlighted.
  for (const row of select(".employer-list a"))
    ScrollTrigger.create({
      trigger: row,
      start: "top 58%",
      end: "bottom 58%",
      toggleClass: "is-active",
    })

  // Closing lines rise into place.
  const closing = book.querySelector(".closing")
  if (closing)
    gsap
      .timeline({ scrollTrigger: { trigger: closing, start: "top 70%", once: true } })
      .from(closing.querySelectorAll(".line-mask>span"), {
        yPercent: 112,
        stagger: 0.09,
        duration: 0.9,
        ease: "expo.out",
      })
      .from(
        closing.querySelectorAll(".address,.contact-links,.to-top"),
        { opacity: 0, y: 18, duration: 0.6, stagger: 0.06 },
        0.35,
      )

  // Created last so their positions include the pinned wall's spacing.
  // The header takes the tone of whichever chapter sits beneath it.
  const tones: [string, string][] = [
    [".cover", "cover"],
    [".intro", "intro"],
    [".wall", "wall"],
    [".selection", "selection"],
    [".practice", "practice"],
    [".employers", "employers"],
    [".closing", "closing"],
  ]
  for (const [selector, tone] of tones) {
    const panel = book.querySelector(selector)
    if (!panel) continue
    ScrollTrigger.create({
      trigger: panel,
      start: "top 8%",
      end: "bottom 8%",
      onToggle: (self) => {
        if (self.isActive) rail.dataset.tone = tone
      },
    })
  }
  rail.dataset.tone = "cover"
  if (progress)
    ScrollTrigger.create({
      trigger: book,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (progress.style.transform = `scaleX(${self.progress})`),
    })

  return () => {
    splits.forEach((s) => s.revert())
    delete book.dataset.motion
    delete rail.dataset.tone
    progress?.style.removeProperty("transform")
  }
}
