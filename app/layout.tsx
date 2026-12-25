import { Header } from "@/components/ui/Header"
import { copy } from "@/content/site"
import { Shell } from "@/components/motion/Shell"
import { siteURL } from "@/lib/env"
import "./globals.css"
import "./work.css"
import "./sections.css"
import "./folio.css"
import "./chapters.css"
import "./mobile.css"

export const metadata = { metadataBase: siteURL }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/PPEditorialOld-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PPNeueMontreal-Book.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <a tabIndex={0} href="#main" className="skip">
          {copy.skip}
        </a>
        <Shell>
          <Header />
          <main tabIndex={-1} id="main">
            {children}
          </main>
        </Shell>
      </body>
    </html>
  )
}
