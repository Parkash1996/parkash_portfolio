"use server"
import { headers } from "next/headers"
import { Resend } from "resend"
import { mailConfig } from "@/lib/env"
import { blank, allowed, validate, escapeHTML, type FormState } from "@/lib/validation"
import { form } from "@/content/form"

export async function sendMessage(_previous: FormState, data: FormData): Promise<FormState> {
  const { values, fields, errors } = validate(data)
  const error = (message: string): FormState => ({ values, errors, status: "error", message })
  if (!fields) return error(form.validation)
  const config = mailConfig()
  if (!config || data.get("website")) return error(form.failure)
  const start = Number(data.get("started"))
  if (!Number.isSafeInteger(start) || start <= 0 || Date.now() - start < 2500)
    return error(form.early)
  const request = await headers()
  const ip =
    request.get("x-real-ip") ?? request.get("x-forwarded-for")?.split(",")[0].trim() ?? "local"
  if (!allowed("ip:" + ip) || !allowed("email:" + fields.email.toLowerCase()))
    return error(form.limited)
  const body = [fields.name, fields.email, fields.project, fields.message]
    .map(escapeHTML)
    .join("\n\n")
  try {
    const { data: receipt, error: problem } = await new Resend(config.key).emails.send({
      from: config.from,
      to: config.to,
      replyTo: fields.email,
      subject: form.subject + " — " + fields.project,
      html: "<p>" + body.replaceAll("\n", "<br>") + "</p>",
    })
    if (problem || !receipt?.id) return error(form.failure)
    return { ...blank, status: "sent", message: form.success }
  } catch {
    return error(form.failure)
  }
}
