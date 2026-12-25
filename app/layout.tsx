import { Anybody, Hanken_Grotesk } from "next/font/google"
import "./globals.css"
const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
})
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" })
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>{children}</body>
    </html>
  )
}
