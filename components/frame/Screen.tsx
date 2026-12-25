import Image from "next/image"
import { copy } from "@/content/site"
import { Dots } from "@/components/ui/Icons"
import { StitchPlaceholder } from "@/components/stitch/Pattern"
import { type ScreenKind, screenFor } from "@/lib/utils"
import type { Study, OtherProject } from "@/content/projects"
type Project = Study | OtherProject
export function Screen({
  project,
  kind = "desktop",
  eager = false,
}: {
  project: Project
  kind?: ScreenKind
  eager?: boolean
}) {
  const shot = screenFor(project.slug, kind)
  const alt = [
    project.name,
    copy.on,
    kind === "mobile" ? copy.mobile.toLowerCase() : copy.desktop.toLowerCase(),
  ].join(" ")
  return (
    <div className={"screen " + kind} tabIndex={kind === "full" && shot ? 0 : undefined}>
      {shot ? (
        <Image
          src={`/work/${project.slug}/${kind}.webp`}
          width={shot.width}
          height={shot.height}
          placeholder="blur"
          blurDataURL={shot.blur}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          sizes={kind === "mobile" ? "390px" : eager ? "90vw" : "(max-width: 760px) 90vw, 55vw"}
        />
      ) : (
        <StitchPlaceholder slug={project.slug} name={project.name} kind={kind} />
      )}
    </div>
  )
}
export function Preview({
  project,
  dual = false,
  eager = false,
}: {
  project: Project
  dual?: boolean
  eager?: boolean
}) {
  return (
    <div className="browser preview" data-image={project.slug}>
      <div className="chrome">
        <Dots />
        <span>
          {screenFor(project.slug, "desktop") && project.url
            ? new URL(project.url).hostname
            : copy.placeholder}
        </span>
      </div>
      <Screen project={project} eager={eager} />
      {dual && <Screen project={project} kind="mobile" />}
    </div>
  )
}
