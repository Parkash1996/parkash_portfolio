import { more } from "../content/projects"
for (const project of more) {
  const fields = (["role", "technologies"] as const).filter((key) => {
    const field = project[key]
    return typeof field === "object" && "needsConfirmation" in field && field.needsConfirmation
  })
  if (fields.length) console.log("Please confirm", project.name, "–", fields.join(", "))
}
