import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { featured } from "../content/projects"
import { person } from "../content/site"
import { services } from "../content/services"

const paths = [
  "/",
  "/about",
  "/work",
  "/services",
  ...services.map((s) => "/services/" + s.slug),
  ...featured.map((p) => "/work/" + p.slug),
]
test("published pages have metadata, correct headers and no browser errors", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text())
  })
  page.on("pageerror", (e) => errors.push(e.message))
  for (const path of paths) {
    const res = await page.goto(path)
    expect(res?.status()).toBe(200)
    for (const name of [
      "content-security-policy",
      "x-content-type-options",
      "referrer-policy",
      "permissions-policy",
    ])
      expect(res?.headers()[name]).toBeTruthy()
    await expect(page.locator("h1")).toHaveCount(1)
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href")
    expect(new URL(canonical!).pathname).toBe(path)
    await expect(page.locator("meta[property='og:image']")).toHaveAttribute(
      "content",
      /opengraph-image/,
    )
    await expect(page.locator("[data-scroll-triggers]")).toHaveCount(1)
    expect(errors, path).toEqual([])
  }
  expect((await page.goto("/work/missing-project"))?.status()).toBe(404)
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible()
})
test("sitemap, robots, sharing images and structured data", async ({ request, page }) => {
  const map = await (await request.get("/sitemap.xml")).text()
  for (const path of paths.slice(1)) expect(map).toContain(path + "</loc>")
  expect(await (await request.get("/robots.txt")).text()).toContain("/sitemap.xml")
  for (const path of ["/opengraph-image", "/work/indian-big-bazaar/opengraph-image"])
    expect((await request.get(path)).headers()["content-type"]).toContain("image/png")
  for (const [path, type] of [
    ["/", "WebSite"],
    ["/work/indian-big-bazaar", "CreativeWork"],
    ["/services/shopify-developer-mohali", "Service"],
  ]) {
    await page.goto(path)
    const data = JSON.parse(
      await page.locator('script[type="application/ld+json"]').first().innerText(),
    )
    const types = data["@graph"].map((node: { "@type": string }) => node["@type"])
    expect(types).toContain(type)
    expect(types).toContain("Person")
  }
  await page.goto("/work/indian-big-bazaar")
  await expect(page.getByRole("link", { name: "Visit website" })).toHaveAttribute(
    "href",
    "https://indianbigbazzar.com/",
  )
})
test("work filtering follows links, refresh and Back", async ({ page }) => {
  await page.goto("/work")
  for (const [name, count] of [
    ["Shopify", 2],
    ["WordPress", 2],
    ["Frontend", 1],
    ["All", 9],
  ] as const) {
    await page.locator(".filters").getByText(name, { exact: true }).click()
    await expect(page).toHaveURL(
      "/work" + (name === "All" ? "" : "?filter=" + name.toLowerCase()),
    )
    await expect(page.locator("article:visible")).toHaveCount(count)
  }
  await page.goBack()
  await expect(page.locator("article:visible")).toHaveCount(1)
  await page.reload()
  await expect(page.locator("article:visible h2")).toHaveText("CareerOnDesk")
})
test("320px layout fits all routes", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 })
  for (const path of paths) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator("[data-scroll-triggers]")).toHaveCount(1)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320)
  }
})
test("axe finds no critical or serious violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const path of ["/", "/work", "/about", "/work/careerondesk", "/work/life-aveda"]) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page }).analyze()
    const serious = violations
      .filter((v) => ["serious", "critical"].includes(v.impact ?? ""))
      .map((v) => [v.id, v.nodes.slice(0, 3).map((node) => [node.target, node.failureSummary])])
    expect(serious, path).toEqual([])
  }
})
test("no JavaScript still exposes content and filters", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  })
  await page.goto("/")
  await expect(page.getByRole("heading", { name: new RegExp(person.name) })).toBeVisible()
  await expect(page.locator(".project-index a:visible")).toHaveCount(5)
  await page.locator('.plain-menu a[href="/work"]').click()
  await page.locator(".filters").getByText("Shopify").click()
  await expect(page.locator("article:visible")).toHaveCount(2)
  await page.close()
})
