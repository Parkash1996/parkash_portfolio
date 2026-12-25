import { gsap } from "@/lib/gsap"
export type Safe = ReturnType<typeof import("@gsap/react").useGSAP>["contextSafe"]
export function enter(book: HTMLElement, safe: Safe) {
  const select = gsap.utils.selector(book)
  const curtain = book.querySelector<HTMLElement>(".opening")!
  let skip = !!(location.hash || window.scrollY)
  try {
    skip ||= sessionStorage.getItem("folio-open") === "1"
  } catch {
    skip = true
  }
  if (skip) {
    curtain.style.display = "none"
    return
  }
  const count = select(".rolling-year span").length
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } })
  tl.from(".rolling-year", { y: -16, opacity: 0, duration: 0.34 }, 0)
    .to(
      select(".rolling-year>div"),
      { yPercent: (-100 * (count - 1)) / count, duration: 1.36 },
      0.04,
    )
    .from(select(".load-rule"), { scaleX: 0, duration: 1.56 }, 0)
    .to(
      select(".opening-caption"),
      { clipPath: "inset(0 0 100% 0)", y: 15, duration: 0.32 },
      1.55,
    )
    .to(select(".rolling-year"), { yPercent: -110, duration: 0.55 }, 1.7)
    .to(curtain, { yPercent: -100, duration: 0.9 }, 1.78)
    .from(
      select(".cover .line-mask>span"),
      { yPercent: 112, stagger: 0.09, duration: 0.92, ease: "expo.out" },
      2.23,
    )
    .from(
      select(".cover-role,.h1-sub,.location,.tenure,.scroll-link"),
      { clipPath: "inset(0% 0% 100% 0%)", y: 32, duration: 0.68, stagger: 0.045 },
      2.4,
    )
    .set(curtain, { display: "none" })
    .call(() => {
      try {
        sessionStorage.setItem("folio-open", "1")
      } catch {}
    })
  const skipOpening = safe(() => {
    if (tl.progress() < 1) tl.progress(1)
  })
  const scroll = safe(() => {
    if (window.scrollY > 5) skipOpening()
  })
  window.addEventListener("scroll", scroll, { passive: true })
  window.addEventListener("pointerdown", skipOpening)
  window.addEventListener("keydown", skipOpening)
  return () => {
    window.removeEventListener("scroll", scroll)
    window.removeEventListener("pointerdown", skipOpening)
    window.removeEventListener("keydown", skipOpening)
  }
}
