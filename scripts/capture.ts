import { chromium, type Browser, type Page } from "@playwright/test"
import sharp from "sharp"
import { mkdir, writeFile } from "node:fs/promises"
import { projects } from "../content/projects"
import previous from "../content/screens.generated.json"

const screens = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
type View = keyof typeof screens
type Recordings = Partial<
  Record<View | "full", { width: number; height: number; blur: string }>
>
const manifest: Record<string, Recordings> = { ...previous }
async function visit(page: Page, url: string) {
  const response = await page.goto(url, { waitUntil: "load", timeout: 45000 })
  if (!response?.ok()) throw Error("HTTP " + response?.status())
  await page.waitForTimeout(4000)
  const title = await page.title()
  const sample =
    title + " " + (await page.locator("body").innerText({ timeout: 3000 })).slice(0, 500)
  if (
    !sample.trim() ||
    /just a moment|checking your browser|verify (that )?you are human|access denied|captcha|not found|site can.t be reached|internal server error|forbidden|bad gateway|security check|temporarily unavailable|domain (is )?for sale|^error\b/i.test(
      sample,
    )
  )
    throw Error("Check or error page: " + title)
  await page.evaluate(async () => {
    let node = document.elementFromPoint(innerWidth / 2, innerHeight / 2)
    while (
      node &&
      !(
        node.clientHeight >= innerHeight * 0.8 &&
        node.scrollHeight > node.clientHeight &&
        /auto|scroll/.test(getComputedStyle(node).overflowY)
      )
    )
      node = node.parentElement
    const scrollBox = node ?? document.documentElement
    if (scrollBox !== document.documentElement) scrollBox.setAttribute("data-page-scroll", "")
    const max = scrollBox.scrollHeight
    for (let y = 0; y < max; y += innerHeight * 0.8) {
      scrollBox.scrollTo({ top: y, behavior: "instant" })
      await new Promise((resolve) => setTimeout(resolve, 180))
    }
    scrollBox.scrollTo({ top: 0, behavior: "instant" })
    await document.fonts.ready
  })
  await page.waitForTimeout(800)
}
async function record(browser: Browser, slug: string, url: string, view: View) {
  const page = await browser.newPage({ viewport: screens[view] })
  page.setDefaultTimeout(45000)
  try {
    await visit(page, url)
    const dir = "public/work/" + slug
    await mkdir(dir, { recursive: true })
    async function save(kind: View | "full", image: Buffer) {
      const { width, height } = await sharp(image)
        .webp({ quality: 87 })
        .toFile(dir + "/" + kind + ".webp")
      const tiny = await sharp(image)
        .resize({ width: 12, height: 18, fit: "inside" })
        .webp()
        .toBuffer()
      manifest[slug] ??= {}
      manifest[slug][kind] = {
        width,
        height,
        blur: "data:image/webp;base64," + tiny.toString("base64"),
      }
    }
    await save(view, await page.screenshot({ animations: "disabled" }))
    if (view === "desktop") {
      const height = await page.evaluate(() =>
        Math.min(
          (document.querySelector("[data-page-scroll]") ?? document.documentElement)
            .scrollHeight,
          5000,
        ),
      )
      await save(
        "full",
        await page.screenshot({
          animations: "disabled",
          fullPage: true,
          style:
            "html:has([data-page-scroll]),body:has([data-page-scroll]),[data-page-scroll]{height:auto!important;max-height:none!important;overflow:visible!important}",
          clip: { x: 0, y: 0, width: 1440, height },
        }),
      )
    }
    return "Saved"
  } catch (error) {
    const reason = String(error).split("\n")[0]
    console.warn(slug, view, reason)
    return reason
  } finally {
    await page.close()
  }
}
async function main() {
  const browser = await chromium.launch()
  const slugs = process.argv.slice(2)
  const todo = projects.filter((p) => p.url && (!slugs.length || slugs.includes(p.slug)))
  const results: Record<string, Record<View, string>> = {}
  async function worker() {
    for (let project = todo.shift(); project; project = todo.shift()) {
      const { slug, url } = project
      if (!url) continue
      console.log("Capturing", slug)
      const desktop = await record(browser, slug, url, "desktop")
      const mobile = await record(browser, slug, url, "mobile")
      results[slug] = { desktop, mobile }
    }
  }
  try {
    await Promise.all([worker(), worker()])
  } finally {
    await browser.close()
  }
  await writeFile("content/screens.generated.json", JSON.stringify(manifest, null, 2) + "\n")
  console.table(results)
}
main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
