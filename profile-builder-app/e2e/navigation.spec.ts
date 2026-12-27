import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { siteName } from "../lib/site";

const pages = [
  { path: "/", heading: siteName, title: siteName, status: 200 },
  {
    path: "/articles",
    heading: "Articles",
    title: `Articles | ${siteName}`,
    status: 200,
  },
  {
    path: "/about",
    heading: "About",
    title: `About | ${siteName}`,
    status: 200,
  },
  {
    path: "/no-such-page",
    heading: "Page not found",
    title: `Page not found | ${siteName}`,
    status: 404,
  },
];

const screens = [
  { name: "phone", width: 360, height: 740 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1280, height: 800 },
];

const header = (page: Page) => page.getByRole("banner");
const footer = (page: Page) => page.getByRole("contentinfo");
const menu = (page: Page) => page.getByRole("navigation", { name: "Main" });

for (const { path, heading, title, status } of pages) {
  test.describe(path, () => {
    test("has the right status, title and single h1", async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(status);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText([
        heading,
      ]);
    });

    test("has the same header and footer as Home", async ({ page }) => {
      await page.goto("/");
      const homeHeader = await header(page).innerHTML();
      const homeFooter = await footer(page).innerHTML();

      await page.goto(path);
      await expect(menu(page).getByRole("link")).toHaveText([
        "Articles",
        "About",
        "Contact",
      ]);
      await expect(footer(page)).toContainText(siteName);
      expect(await header(page).innerHTML()).toBe(homeHeader);
      expect(await footer(page).innerHTML()).toBe(homeFooter);
    });

    for (const target of ["Articles", "About"]) {
      test(`menu opens ${target}`, async ({ page }) => {
        await page.goto(path);
        await menu(page).getByRole("link", { name: target }).click();

        await expect(page).toHaveURL(`/${target.toLowerCase()}`);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(
          target,
        );
      });
    }

    test("Contact jumps to the footer on the same page", async ({ page }) => {
      // A short screen, so the footer starts out of view.
      await page.setViewportSize({ width: 360, height: 200 });
      await page.goto(path);
      await expect(footer(page)).not.toBeInViewport();

      await menu(page).getByRole("link", { name: "Contact" }).click();

      await expect(footer(page)).toBeInViewport();
      await expect(page).toHaveURL(`${path}#contact`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    });

    test("site name opens Home", async ({ page }) => {
      await page.goto(path);
      await header(page).getByRole("link", { name: siteName }).click();

      await expect(page).toHaveURL("/");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        siteName,
      );
    });

    for (const { name, width, height } of screens) {
      test(`fits a ${name} screen (${width} px)`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(path);

        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(clientWidth).toBe(width);
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
        for (const link of await menu(page).getByRole("link").all()) {
          await expect(link).toBeInViewport({ ratio: 1 });
        }
      });

      test(`has no accessibility violations on a ${name} screen`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height });
        await page.goto(path);

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }
  });
}

test("page not found links to Home", async ({ page }) => {
  await page.goto("/no-such-page");
  await page.getByRole("main").getByRole("link", { name: "Home" }).click();

  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(siteName);
});

test("menu works by keyboard with a visible focus outline", async ({
  page,
  browserName,
}) => {
  await page.goto("/");

  for (const name of [siteName, "Articles", "About", "Contact"]) {
    const link = header(page).getByRole("link", { name });
    // Safari's Tab key skips links by default, and Playwright's WebKit on
    // Windows has no key that reaches them. Chromium checks the Tab order.
    if (browserName === "webkit") {
      await link.focus();
    } else {
      await page.keyboard.press("Tab");
    }
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveCSS("outline-width", "3px");
  }

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#contact");

  await menu(page).getByRole("link", { name: "About" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/about");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("menu still works", async ({ page }) => {
    await page.goto("/");
    await menu(page).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL("/about");
    await menu(page).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL("/about#contact");
    await header(page).getByRole("link", { name: siteName }).click();
    await expect(page).toHaveURL("/");
  });
});
