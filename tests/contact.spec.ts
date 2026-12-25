import { test, expect } from "@playwright/test"
import { person } from "../content/site"
import { form } from "../content/form"
import { allowed, escapeHTML, validate } from "../lib/validation"

test("contact validator, HTML escaping and rate limiting", () => {
  const data = new FormData()
  expect(Object.keys(validate(data).errors)).toHaveLength(4)
  data.set("email", "not-an-address")
  data.set("name", "Visitor")
  data.set("project", "Testing")
  data.set("message", "I would like to discuss a website.")
  expect(validate(data).errors).toEqual({
    email: form.invalidEmail,
    project: form.invalidProject,
  })
  data.set("email", "example@example.com")
  data.set("project", "Other")
  expect(validate(data).fields?.name).toBe("Visitor")
  expect(escapeHTML('<a onclick="x">&')).toBe("&lt;a onclick=&quot;x&quot;&gt;&amp;")
  for (let n = 0; n < 5; n++) expect(allowed("test", 0)).toBe(true)
  expect(allowed("test", 1)).toBe(false)
  expect(allowed("test", 600000)).toBe(true)
})
test("contact falls back to mailto or validates the configured form", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator(".address a")).toHaveAttribute("href", "mailto:" + person.email)
  const contact = page.locator(".contact-form")
  if (process.env.TEST_CONTACT !== "configured") {
    await expect(contact).toHaveCount(0)
    return
  }
  await page.getByRole("button", { name: "Send a message" }).click()
  await contact.getByLabel("Name").fill("Visitor")
  await contact.getByLabel("Email").fill("bad")
  await contact.getByRole("button").click()
  await expect(contact.getByRole("status")).toHaveText(form.validation)
  await expect(contact.getByText(form.invalidEmail)).toBeVisible()
  await expect(contact.getByLabel("Name")).toHaveValue("Visitor")
  await expect(contact.getByLabel("Email")).toHaveValue("bad")
})
