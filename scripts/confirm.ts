import { more } from "../content/projects"
for (const project of more) {
  const fields = (["role", "technologies"] as const).filter(
    (key) => project[key].needsConfirmation,
  )
  if (fields.length) console.log("Please confirm", project.name, "–", fields.join(", "))
}
