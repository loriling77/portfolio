import { expect, test } from "@playwright/test";

test.describe("Lori Ling One-Page Portfolio", () => {
  test("renders basic info, project links, and zero console/page errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    // Basic info & landmarks
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("main#main-content")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator('a[href="#main-content"]')).toBeAttached();

    await expect(page.locator("h1")).toContainText("Lori Ling");
    await expect(page.getByText(/Full UK right to work/i)).toBeVisible();
    await expect(page.getByText(/London/i)).toBeVisible();
    await expect(page.getByText(/Download CV|CV \(PDF\)/i)).toHaveCount(0);

    // Social & contact links
    await expect(
      page.locator('a[href="https://github.com/loriling77"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://linkedin.com/in/lin-ling-8395212a8/"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:l48840067@gmail.com"]').first()
    ).toBeVisible();

    // Supermarket live demo + GitHub, Returns GitHub, Wikipedia intro
    await expect(
      page.locator(
        'a[href="https://supermarket-api-ll-ghgbdth2hsaqc3bh.denmarkeast-01.azurewebsites.net/"]'
      )
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/loriling77/supermarket-management-system"]')
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://returns.wanony.dev/"]')
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/loriling77/returns-system"]')
    ).toBeVisible();
    await expect(
      page.getByText("Wikipedia Training Browser Extension")
    ).toBeVisible();

    // Wikipedia gallery renders and switches slides cleanly
    const wikiTabs = page.getByRole("tablist", {
      name: /Wikipedia Training Browser Extension screenshots/i,
    });
    await expect(wikiTabs).toBeVisible();
    await wikiTabs.getByRole("tab", { name: /9\. Trainer dashboard/i }).click();
    await expect(
      page.getByAltText(/Live trainer progress dashboard/i)
    ).toBeVisible();

    // Loaded images & zero horizontal overflow
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    expect(brokenImages).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });

  test("theme toggle switches dark mode and persists across reload", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");
    const initialDark = await html.evaluate((el) =>
      el.classList.contains("dark")
    );

    await page.getByRole("button", { name: /Toggle color theme/i }).click();

    const toggledDark = await html.evaluate((el) =>
      el.classList.contains("dark")
    );
    expect(toggledDark).toBe(!initialDark);

    await page.reload();
    const persistedDark = await html.evaluate((el) =>
      el.classList.contains("dark")
    );
    expect(persistedDark).toBe(toggledDark);
  });
});
