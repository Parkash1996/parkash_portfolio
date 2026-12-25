// Checks the production build: one H1, unique titles and descriptions within
// length limits, a self-referencing canonical, no localhost addresses, valid
// JSON-LD and no broken internal links. Run `npm run build` first.
import { spawn } from "node:child_process"

const address = process.env.NEXT_PUBLIC_SITE_URL?.trim()
if (!address || /localhost|127\.0\.0\.1/.test(address)) {
  console.error("Set NEXT_PUBLIC_SITE_URL to the public address before running seo:check.")
  process.exit(1)
}
const site: string = address
const port = 3455
const local = `http://127.0.0.1:${port}`
const decode = (text: string) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
const attr = (html: string, pattern: RegExp) => {
  const match = html.match(pattern)
  return match ? decode(match[1]) : null
}

async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    try {
      if ((await fetch(local + "/robots.txt")).ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 500))
  }
  throw Error("The production server did not start. Did `npm run build` run?")
}

async function main() {
  const server = spawn(`npx next start -p ${port} -H 127.0.0.1`, {
    shell: true,
    stdio: "ignore",
    env: process.env,
  })
  const problems: string[] = []
  const rows: Record<string, string | number>[] = []
  try {
    await waitForServer()
    const sitemap = await (await fetch(local + "/sitemap.xml")).text()
    const robots = await (await fetch(local + "/robots.txt")).text()
    if (!robots.includes(new URL("/sitemap.xml", site).href))
      problems.push("robots.txt does not point to the sitemap")
    const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
    if (!sitemap.includes(new URL("/", site).href))
      problems.push("sitemap URLs do not use NEXT_PUBLIC_SITE_URL")
    const titles = new Map<string, string>()
    const descriptions = new Map<string, string>()
    const linked = new Set<string>()
    const status = new Map<string, number>()
    for (const path of paths) {
      const response = await fetch(local + path)
      const html = await response.text()
      const fail = (message: string) => problems.push(`${path}: ${message}`)
      if (!response.ok) fail("status " + response.status)
      const h1 = (html.match(/<h1[\s>]/g) ?? []).length
      if (h1 !== 1) fail(`${h1} H1 elements`)
      const title = attr(html, /<title>(.*?)<\/title>/s) ?? ""
      const description = attr(html, /<meta name="description" content="([^"]*)"/) ?? ""
      const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/)
      if (!title) fail("no title")
      if (title.length > 60) fail(`title is ${title.length} characters`)
      if (!description) fail("no meta description")
      if (description.length > 160) fail(`description is ${description.length} characters`)
      if (titles.has(title)) fail("title repeats " + titles.get(title))
      if (descriptions.has(description))
        fail("description repeats " + descriptions.get(description))
      titles.set(title, path)
      descriptions.set(description, path)
      if (canonical?.replace(/\/$/, "") !== new URL(path, site).href.replace(/\/$/, ""))
        fail("canonical is " + canonical)
      if (/localhost|127\.0\.0\.1/.test(html)) fail("HTML mentions localhost")
      if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail("page is noindex")
      for (const [, json] of html.matchAll(
        /<script type="application\/ld\+json">(.*?)<\/script>/gs,
      ))
        try {
          JSON.parse(json)
        } catch {
          fail("JSON-LD does not parse")
        }
      for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
        const url = new URL(decode(href), site)
        if (url.origin !== new URL(site).origin) continue
        const target = url.pathname
        if (target !== path) linked.add(target)
        if (!status.has(target)) status.set(target, (await fetch(local + target)).status)
        if (status.get(target) !== 200) fail(`broken link to ${target} (${status.get(target)})`)
      }
      rows.push({ path, title: title.length, description: description.length, h1 })
    }
    for (const path of paths)
      if (path !== "/" && !linked.has(path)) problems.push(`${path}: no page links to it`)
  } finally {
    server.kill()
    if (process.platform === "win32" && server.pid)
      spawn("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore" })
  }
  console.table(rows)
  if (problems.length) {
    console.error(problems.join("\n"))
    process.exitCode = 1
  } else console.log(`SEO checks passed for ${rows.length} pages.`)
}
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
