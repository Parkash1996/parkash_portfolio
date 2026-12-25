export function mailConfig() {
  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim()
  return key && from && to ? { key, from, to } : null
}
// The production build refuses to run without a public address (see next.config.ts),
// so the localhost fallback only ever applies to `next dev`.
export const siteURL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
