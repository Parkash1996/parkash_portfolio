"use client"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
import { SplitText } from "gsap/SplitText"
import { Flip } from "gsap/Flip"
import { Draggable } from "gsap/Draggable"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Flip,
  Draggable,
  DrawSVGPlugin,
)
gsap.defaults({ ease: "power3.out", duration: 0.65 })
export const media = {
  desktop: "(min-width: 1024px) and (pointer: fine) and (hover: hover)",
  small: "(max-width: 1023px), (pointer: coarse), (hover: none)",
  reduce: "(prefers-reduced-motion: reduce)",
}
export { gsap, useGSAP, ScrollTrigger, ScrollSmoother, SplitText, Flip, Draggable }
