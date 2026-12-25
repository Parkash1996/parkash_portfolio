import { test, expect, type Page } from "@playwright/test"

async function skipOpening(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("folio-open", "1"))
  await page.goto("/")
  await expect(page.locator(".rail")).toHaveAttribute("data-tone", "cover")
}

test("ten navigations leave one book and a stable trigger count", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await skipOpening(page)
  const count = page.locator(".site")
  await expect(count).toHaveAttribute("data-scroll-triggers", "1")
  let about: string | null = null
  for (let i = 0; i < 5; i++) {
    await page.locator(".menu-toggle").click()
    await page.locator('dialog a[href="/about"]').click()
    await expect(page).toHaveURL("/about")
    await expect(page.locator(".book")).toHaveCount(0)
    await expect(count).toHaveAttribute("data-scroll-triggers", /^[2-9]|^\d\d/)
    about ??= await count.getAttribute("data-scroll-triggers")
    await expect(count).toHaveAttribute("data-scroll-triggers", about!)
    await page.locator(".brand").click()
    await expect(page).toHaveURL("/#top")
    await expect(page.locator(".book")).toHaveCount(1)
    await expect(count).toHaveAttribute("data-scroll-triggers", "1")
  }
  expect(errors).toEqual([])
})

test("the opening can be skipped, and the menu and arrow keys reach each chapter", async ({
  page,
}) => {
  await page.goto("/")
  const rail = page.locator(".rail")
  await expect(rail).toHaveAttribute("data-tone", "cover")
  await page.keyboard.press("ArrowRight")
  await expect(page.locator(".opening")).toBeHidden()
  await expect(rail).toHaveAttribute("data-tone", "intro")
  await expect(page.locator(".portrait img")).toBeInViewport()
  await page.keyboard.press("ArrowLeft")
  await expect(rail).toHaveAttribute("data-tone", "cover")
  await page.locator(".scroll-link").click()
  await expect(page).toHaveURL("/#intro")
  await expect(rail).toHaveAttribute("data-tone", "intro")
  await page.locator(".menu-toggle").click()
  await page.locator('dialog a[href="/#contact"]').click()
  await expect(page).toHaveURL("/#contact")
  await expect(rail).toHaveAttribute("data-tone", "closing")
  await expect(page.locator(".address")).toBeInViewport()
  await page.locator(".to-top").click()
  await expect(rail).toHaveAttribute("data-tone", "cover")
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test("scrolling reveals the gallery, previews a project and restores history", async ({
  page,
}) => {
  await skipOpening(page)
  const rail = page.locator(".rail")
  await page.evaluate(() =>
    scrollTo(0, ((document.body.scrollHeight - innerHeight) * 2.68) / 7.8),
  )
  await expect(rail).toHaveAttribute("data-tone", "wall")
  await expect(page.locator(".tile").nth(4)).toBeInViewport()
  await page.evaluate(() =>
    scrollTo(0, ((document.body.scrollHeight - innerHeight) * 4.1) / 7.8),
  )
  await expect(rail).toHaveAttribute("data-tone", "selection")
  const first = page.locator(".project-index a").first()
  await expect(page.locator("#selected")).toBeInViewport({ ratio: 0.998 })
  await expect(first).toBeInViewport({ ratio: 0.98 })
  await first.hover()
  await expect(page.locator(".work-shot").first()).toBeVisible()
  const saved = await page.evaluate(() => scrollY)
  await first.click()
  await expect(page).toHaveURL("/work/life-aveda")
  await expect(page.locator("h1")).toHaveText("Life Aveda: an Ayurveda Shopify store")
  await page.goBack()
  await expect(rail).toHaveAttribute("data-tone", "selection")
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(saved, -1)
  await page.goForward()
  await expect(page.locator("h1")).toHaveText("Life Aveda: an Ayurveda Shopify store")
})
