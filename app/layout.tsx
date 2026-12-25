import { Fraunces, Hanken_Grotesk } from "next/font/google"
import { Header } from "@/components/ui/Header"
import { Contact } from "@/components/sections/Contact"
import { copy } from "@/content/site"
import { Shell } from "@/components/motion/Shell"
import { siteURL } from "@/lib/env"
export const metadata = { metadataBase: siteURL }
import "./globals.css"
import "./hero.css"
import "./work.css"
import "./sections.css"
import "./motion.css"
const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-display",
  display: "swap",
})
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" })
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <a tabIndex={0} href="#main" className="skip">
          {copy.skip}
        </a>
        <Shell>
          <Header />
          <main tabIndex={-1} id="main">
            {children}
          </main>
          <Contact />
        </Shell>
      </body>
    </html>
  )
}
