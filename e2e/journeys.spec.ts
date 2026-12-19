import { nav, profile, projects, sideProjects } from "../src/content/site";
import { caseStudies } from "../src/content/case-studies";
import { expect, gotoHome, scrollSettled, test } from "./support/fixtures";

// Content is read from src/content/site.ts, so editing copy never breaks these tests.

test.describe("home page", () => {
  test("renders the hero, every section and the footer @cross", async ({ page }) => {
    await gotoHome(page);
    await expect(page).toHaveTitle(new RegExp(profile.name.replace(".", "\\.")));
    await expect(page.getByRole("heading", { level: 1, name: profile.headline })).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toContainText(profile.name);
    for (const item of nav) {
      await expect(page.locator(item.href), `section ${item.href}`).toHaveCount(1);
    }
  });

  test("primary navigation scrolls to each section and marks it current", async ({ page }) => {
    await gotoHome(page);
    const primary = page.getByRole("navigation", { name: "Primary" });
    for (const item of nav.filter((n) => n.href !== "#beyond")) {
      await primary.getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await expect(page.locator(item.href)).toBeInViewport();
      await expect(primary.getByRole("link", { name: item.label, exact: true })).toHaveAttribute(
        "aria-current",
        "location",
      );
    }
  });

  test("back and forward move between visited sections", async ({ page }) => {
    await gotoHome(page);
    const primary = page.getByRole("navigation", { name: "Primary" });
    await primary.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page.locator("#projects")).toBeInViewport();
    await scrollSettled(page);
    await primary.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
    await scrollSettled(page);
    await page.goBack();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects")).toBeInViewport();
    await scrollSettled(page);
    await page.goForward();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("direct navigation to a section and a refresh both land on it", async ({ page }) => {
    // Refresh only once the page has hydrated and the smooth scroll to the section has stopped, as
    // a visitor would, and as the back/forward test does before moving through history. Reloading
    // while WebKit is still scrolling (smooth scroll-behavior) let it keep a scroll position short
    // of the section, so the weekly WebKit run failed now and then (Nov 11 and Nov 23, 2026).
    await gotoHome(page, "/#experience");
    await expect(page.locator("#experience")).toBeInViewport();
    await page.reload();
    await expect(page.getByRole("group", { name: "Portrait view" })).toBeVisible();
    await scrollSettled(page);
    await expect(page.locator("#experience")).toBeInViewport();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
});

test.describe("projects", () => {
  test("lists every project with working links @cross", async ({ page }) => {
    await gotoHome(page, "/#projects");
    const section = page.locator("#projects");
    for (const p of projects) {
      const card = section
        .getByRole("article")
        .filter({ has: page.getByRole("heading", { name: p.title, exact: true }) });
      await expect(card).toBeVisible();
      if (p.liveUrl) await expect(card.getByRole("link", { name: /View live/ })).toHaveAttribute("href", p.liveUrl);
      if (p.repoUrl) await expect(card.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", p.repoUrl);
      if (p.caseStudy)
        await expect(card.getByRole("link", { name: `Read the case study for ${p.title}` })).toHaveAttribute(
          "href",
          `/work/${p.caseStudy}`,
        );
    }
  });

  test("every case study a card links to exists", async () => {
    const slugs = caseStudies.map((c) => c.slug);
    for (const p of projects.filter((p) => p.caseStudy)) expect(slugs, p.title).toContain(p.caseStudy);
  });

  test("side-project links open safely in a new tab", async ({ page }) => {
    await gotoHome(page, "/#beyond");
    for (const s of sideProjects.filter((s) => s.url)) {
      const link = page.getByRole("link", { name: `Visit site for ${s.title}` });
      await expect(link).toHaveAttribute("href", s.url!);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });
});

test.describe("hero controls", () => {
  test("pause stops the rotating headline and play resumes it", async ({ page }) => {
    await gotoHome(page);
    const pause = page.getByRole("button", { name: "Pause headline animation" });
    await pause.click();
    const play = page.getByRole("button", { name: "Play headline animation" });
    await expect(play).toBeVisible();
    const word = page.locator("#hero-title .text-sweep");
    const before = await word.textContent();
    await page.waitForTimeout(3600); // longer than one 3.2 s rotation
    await expect(word).toHaveText(before ?? "");
    await play.click();
    await expect(word).not.toHaveText(before ?? "", { timeout: 5_000 });
  });

  test("portrait toggle switches between photo and chibi @cross", async ({ page }) => {
    await gotoHome(page);
    const group = page.getByRole("group", { name: "Portrait view" });
    const photo = group.getByRole("button", { name: "My photo" });
    const chibi = group.getByRole("button", { name: "Chibi me" });
    await chibi.click();
    await expect(chibi).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("img", { name: profile.avatarAlt })).toBeVisible();
    await photo.click();
    await expect(photo).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("img", { name: profile.photoAlt })).toBeVisible();
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("opens, navigates and closes by tap @cross", async ({ page }) => {
    await gotoHome(page);
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await menu.getByRole("link", { name: "Contact", exact: true }).tap();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("works from the keyboard and Escape returns focus to the button @cross", async ({ page }) => {
    await gotoHome(page);
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    // The menu follows its button in the tab order.
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    // The close button works too.
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(menu).toBeHidden();
  });
});

test.describe("case studies", () => {
  for (const study of caseStudies) {
    test(`${study.title} opens from its card and links back @cross`, async ({ page }) => {
      await gotoHome(page, "/#projects");
      const card = page
        .locator("#projects")
        .getByRole("article")
        .filter({ has: page.getByRole("heading", { name: study.title, exact: true }) });
      await card.getByRole("link", { name: `Read the case study for ${study.title}` }).click();
      await expect(page).toHaveURL(new RegExp(`/work/${study.slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(study.title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://onesmall.company/work/${study.slug}`,
      );
      await expect(page.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", study.repoUrl);
      if (study.liveUrl)
        await expect(page.getByRole("link", { name: study.liveLabel ?? /View live/ })).toHaveAttribute(
          "href",
          study.liveUrl,
        );
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "All projects" }).click();
      await expect(page).toHaveURL(/\/#projects$/);
    });
  }

  test.describe("an unknown case study", () => {
    test.use({
      allowedProblems:
        /^(http 404: GET \S+\/work\/no-such-study|console\.error: Failed to load resource: the server responded with a status of 404)/,
    });

    test("is a 404", async ({ page }) => {
      expect((await page.goto("/work/no-such-study"))?.status()).toBe(404);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    });
  });
});

test.describe("unknown routes", () => {
  test.use({
    allowedProblems:
      /^(http 404: GET \S+\/no-such-page|console\.error: Failed to load resource: the server responded with a status of 404)/,
  });

  test("show the not-found page with a 404 status @cross", async ({ page }) => {
    const res = await page.goto("/no-such-page");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    // Not-found pages must not be indexed, have one title of their own and no canonical claiming "/".
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator("title")).toHaveCount(1);
    await expect(page).toHaveTitle(`Page not found | ${profile.name}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await page.getByRole("link", { name: "Back to the home page" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });

  test("unknown API paths return 404", async ({ request }) => {
    expect((await request.get("/api/no-such-endpoint")).status()).toBe(404);
  });
});
