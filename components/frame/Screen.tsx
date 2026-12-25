import { copy } from "@/content/site"
import { Dots } from "@/components/ui/Icons"
import type { Study, OtherProject } from "@/content/projects"
type Project = Study | OtherProject
export function Screen({
  project,
  kind = "desktop",
}: {
  project: Project
  kind?: "desktop" | "mobile" | "full"
}) {
  return (
    <div className={"screen " + kind}>
      <div className="placeholder">
        <strong className="display">{project.name}</strong>
        {copy.placeholder}
      </div>
    </div>
  )
}
export function Preview({ project, dual = false }: { project: Project; dual?: boolean }) {
  return (
    <div className="browser preview" data-image={project.slug}>
      <div className="chrome">
        <Dots />
        <span>{project.url ? new URL(project.url).hostname : copy.placeholder}</span>
      </div>
      <Screen project={project} />
      {dual && <Screen project={project} kind="mobile" />}
    </div>
  )
}
