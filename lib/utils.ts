import manifest from "@/content/screens.generated.json"
export type ScreenKind = "full" | "desktop" | "mobile"
type Images = Partial<Record<ScreenKind, { width: number; height: number; blur: string }>>
const screens: Record<string, Images> = manifest
export function screenFor(slug: string, kind: ScreenKind) {
  return screens[slug]?.[kind]
}
