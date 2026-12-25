"use client"
import { useActionState, useRef } from "react"
import { useFormStatus } from "react-dom"
import { form, projectTypes } from "@/content/form"
import { sendMessage } from "@/app/contact"
import type { FormState, Values } from "@/lib/validation"
import { Icon } from "@/components/ui/Icons"

function Send() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="button" disabled={pending}>
      {pending ? form.pending : form.submit}
      <Icon name="upRight" />
    </button>
  )
}
const initial: FormState = {
  status: "idle",
  message: "",
  values: { name: "", email: "", project: "", message: "" },
  errors: {},
}
export function ContactForm() {
  const [state, action] = useActionState(sendMessage, initial)
  const started = useRef<HTMLInputElement>(null)
  const props = (key: keyof Values) => ({
    id: "contact-" + key,
    name: key,
    defaultValue: state.values[key],
    required: true,
    "aria-invalid": !!state.errors[key],
    "aria-describedby": state.errors[key] ? "error-" + key : undefined,
  })
  function hint(key: keyof Values) {
    return (
      state.errors[key] && (
        <span className="error" id={"error-" + key}>
          {state.errors[key]}
        </span>
      )
    )
  }
  return (
    <form
      action={action}
      noValidate
      className="contact-form"
      onFocus={() => {
        if (started.current && !started.current.value)
          started.current.value = String(Date.now())
      }}
    >
      <input type="hidden" ref={started} name="started" />
      <label hidden>
        {form.website}
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        {form.name}
        <input {...props("name")} autoComplete="name" maxLength={100} />
        {hint("name")}
      </label>
      <label>
        {form.email}
        <input {...props("email")} type="email" autoComplete="email" maxLength={254} />
        {hint("email")}
      </label>
      <label>
        {form.project}
        <select {...props("project")}>
          <option value="">{form.choose}</option>
          {projectTypes.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        {hint("project")}
      </label>
      <label className="message">
        {form.message}
        <textarea {...props("message")} rows={5} maxLength={5000} />
        {hint("message")}
      </label>
      <Send />
      <p aria-live="polite" role="status">
        {state.message}
      </p>
    </form>
  )
}
