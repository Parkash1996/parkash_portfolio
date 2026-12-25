import type { NextConfig } from "next"
import { PHASE_PRODUCTION_BUILD } from "next/constants"
const dev = process.env.NODE_ENV === "development"
const policy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'" + (dev ? " 'unsafe-eval'" : ""),
  "connect-src 'self'" + (dev ? " ws: wss:" : ""),
].join("; ")
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: policy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ]
  },
}
export default function settings(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) {
    const site = process.env.NEXT_PUBLIC_SITE_URL?.trim()
    if (!site || /localhost|127\.0\.0\.1/.test(site))
      throw Error(
        "Set NEXT_PUBLIC_SITE_URL to the public address, e.g. https://parkash-portfolio.vercel.app",
      )
  }
  return config
}
