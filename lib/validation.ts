import { z } from "zod"
import { form, projectTypes } from "@/content/form"
const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, form.invalidName)
    .max(100, form.invalidName)
    .regex(/^[^\r\n]+$/, form.invalidName),
  email: z
    .string()
    .trim()
    .max(254, form.invalidEmail)
    .pipe(z.email({ error: form.invalidEmail })),
  project: z.enum(projectTypes, { error: form.invalidProject }),
  message: z.string().trim().min(10, form.invalidMessage).max(5000, form.invalidMessage),
})
export type Values = Record<keyof z.infer<typeof schema>, string>
export type FormState = {
  status: "idle" | "error" | "sent"
  message: string
  values: Values
  errors: Partial<Values>
}
export const blank: FormState = {
  status: "idle",
  message: "",
  values: { name: "", email: "", message: "", project: "" },
  errors: {},
}
export function validate(data: FormData) {
  const values = { ...blank.values }
  for (const key of Object.keys(values) as (keyof Values)[])
    values[key] = String(data.get(key) ?? "")
  const result = schema.safeParse(values)
  const errors: Partial<Values> = {}
  if (!result.success)
    for (const issue of result.error.issues)
      errors[issue.path[0] as keyof Values] ??= issue.message
  return { values, errors, fields: result.data }
}
export function escapeHTML(str: string) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}
export function allowed(key: string, now = Date.now()) {
  for (const [id, entry] of attempts) if (entry.expires <= now) attempts.delete(id)
  if (!attempts.has(key) && attempts.size >= 5000) return false
  const entry = attempts.get(key) ?? { count: 0, expires: now + 10 * 60 * 1000 }
  attempts.set(key, entry)
  return ++entry.count <= 5
}
const attempts = new Map<string, { count: number; expires: number }>()
