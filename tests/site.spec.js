import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("platform tabs expose the matching commands and limitations", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await expect(page.getByRole("tabpanel")).toContainText("sudo apt install ./");
  await page.getByRole("tab", { name: "Arch Linux" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("sudo pacman -U ./");
  await page.getByRole("tab", { name: "macOS" }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "brew install MITSUBOSHI/tap/bosh-shell",
  );
  await expect(page.getByRole("tabpanel")).toContainText(
    "runtime validation pending",
  );
  await page.getByRole("tab", { name: "macOS" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Source" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("--branch v0.1.0");
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "Ubuntu" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { name: "Source" })).toBeFocused();
});

test("copy controls provide success and failure feedback", async ({
  browser,
}) => {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/bosh-site/");
  await page
    .getByRole("button", { name: "Copy Ubuntu install commands" })
    .click();
  await expect(page.getByRole("status")).toContainText("Commands copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await page.locator("#ubuntu-code").textContent(),
  );
  await context.close();

  const denied = await browser.newContext({ permissions: [] });
  await denied.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
    });
  });
  const other = await denied.newPage();
  await other.goto("http://127.0.0.1:4173/bosh-site/");
  await other
    .getByRole("button", { name: "Copy Ubuntu install commands" })
    .click();
  await expect(other.getByRole("status")).toContainText("Select and copy");
  await denied.close();
});

test("navigation targets exist and the site has no browser errors", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.goto("./");
  await page.getByRole("link", { name: "Try bosh" }).click();
  await expect(page).toHaveURL(/#install$/);
  const missing = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .filter((a) => !document.querySelector(a.getAttribute("href")))
        .map((a) => a.textContent),
    );
  expect(missing).toEqual([]);
  expect(errors).toEqual([]);
});

test("the complete installation content works without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/bosh-site/");
  for (const id of ["ubuntu", "arch", "macos", "source"])
    await expect(page.locator(`#panel-${id}`)).toBeVisible();
  await expect(page.locator(".platform-tabs")).toBeHidden();
  await expect(page.getByRole("button")).toHaveCount(0);
  await context.close();
});

for (const width of [320, 768, 1024, 1440]) {
  test(`responsive and accessible at ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("./");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await page.keyboard.press("Tab");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    for (const platform of ["Arch Linux", "macOS", "Source"]) {
      await page.getByRole("tab", { name: platform, exact: true }).click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
    await page.getByRole("tab", { name: "Ubuntu" }).click();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({
      path: testInfo.outputPath(`site-${width}.png`),
      fullPage: true,
    });
  });
}
