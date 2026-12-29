#!/usr/bin/env node
import { strict as assert } from "node:assert";
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { chromium } from "playwright";
import portfolio from "../lib/portfolio.json" with { type: "json" };

const widths = [320, 375, 390, 768, 1024, 1440, 1920];
const port = 3107;
const origin = process.env.PORTFOLIO_TEST_URL ?? `http://127.0.0.1:${port}`;
let server;

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {}
    await new Promise((resolveWait) => setTimeout(resolveWait, 1000));
  }
  throw new Error(`Portfolio server did not become ready at ${origin}`);
}

if (!process.env.PORTFOLIO_TEST_URL) {
  server = spawn(process.execPath, [resolve("node_modules/next/dist/bin/next"), "start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: process.cwd(),
    stdio: "inherit",
  });
}

try {
  await waitForServer();
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {}) });
  try {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      try {
        for (const pathname of ["/", "/work", ...portfolio.projects.map(project => `/work/${project.caseSlug}`)]) {
          const page = await context.newPage();
          await page.goto(origin + pathname, { waitUntil: "domcontentloaded" });
          const images = page.locator("img");
          for (let index = 0; index < await images.count(); index += 1) {
            if (!(await images.nth(index).isVisible())) continue;
            await images.nth(index).scrollIntoViewIfNeeded();
            await page.waitForTimeout(40);
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.waitForFunction(() => Array.from(document.images).filter(image => image.getClientRects().length > 0).every((image) => image.complete), undefined, { timeout: 15000 });
          await page.waitForTimeout(250);

          const metrics = await page.evaluate(() => ({
            viewport: window.innerWidth,
            documentWidth: document.documentElement.scrollWidth,
            bodyWidth: document.body.scrollWidth,
            brokenImages: Array.from(document.images).filter((image) => image.getClientRects().length > 0 && (!image.complete || image.naturalWidth === 0)).map((image) => image.currentSrc || image.src),
            devices: Array.from(document.querySelectorAll("[data-device-frame]")).map((element) => {
              const box = element.getBoundingClientRect();
              return { kind: element.getAttribute("data-device-frame"), left: box.left, right: box.right, width: box.width };
            }),
          }));

          assert(metrics.documentWidth <= metrics.viewport + 1, `${pathname} at ${width}px has document overflow (${metrics.documentWidth}px)`);
          assert(metrics.bodyWidth <= metrics.viewport + 1, `${pathname} at ${width}px has body overflow (${metrics.bodyWidth}px)`);
          assert.deepEqual(metrics.brokenImages, [], `${pathname} at ${width}px has broken images: ${metrics.brokenImages.join(", ")}`);
          for (const device of metrics.devices) {
            assert(device.width > 0, `${pathname} at ${width}px has a zero-width ${device.kind} device`);
            assert(device.left >= -1, `${pathname} at ${width}px crops the left of a ${device.kind} device (${device.left}px)`);
            assert(device.right <= width + 1, `${pathname} at ${width}px crops the right of a ${device.kind} device (${device.right}px)`);
          }

          if (pathname === "/") {
            const services = page.locator("#what-we-build");
            const serviceLinks = [
              ["Explore websites", "/small-business-web-design"],
              ["Explore management systems", "/custom-cms-development"],
              ["Explore digital systems", "/bespoke-software-development"],
            ];
            for (const [name, href] of serviceLinks) {
              const link = services.getByRole("link", { name, exact: true }).first();
              await assertVisible(link, name);
              assert.equal(await link.getAttribute("href"), href);
              const box = await link.boundingBox();
              assert(box && box.width >= 40 && box.height >= 44 && box.x >= -1 && box.x + box.width <= width + 1,
                `Service card "${name}" must fit the viewport at ${width}px`);
            }
            const process = page.locator("#how-we-work");
            const stepButtons = process.getByRole("button");
            assert.equal(await stepButtons.count(), 5, "All five project stages are available");
            for (const button of await stepButtons.all()) {
              if (await button.getAttribute("aria-pressed") !== "true") await button.click();
              assert.equal(await process.locator('button[aria-pressed="true"]').count(), 1, "One process stage is expanded at a time");
              const panelId = await button.getAttribute("aria-controls");
              const panel = page.locator(`[id="${panelId}"]`);
              await assertVisible(panel, "Selected process deliverables");
            }
            const cta = page.locator('section[aria-labelledby="contact-heading"]');
            await assertVisible(cta.getByRole("link", { name: "Book a Call" }), "Booking CTA is available");
            assert.equal(await cta.getByRole("link", { name: "Send an enquiry" }).getAttribute("href"), "#project-form");
            await assertVisible(page.locator("#project-form"), "Enquiry form remains on the homepage");
            await cta.getByRole("link", { name: "Book a Call" }).click();
            await assertVisible(page.getByRole("dialog", { name: "Let's talk about your project." }), "New booking CTA opens the existing dialog");
            await page.getByRole("button", { name: "Close booking calendar" }).click();
            
            const showcase = page.locator("#work");
            const sectionBox = await showcase.boundingBox();
            assert(sectionBox, "Selected work section should be visible");
            if (width === 375 || width === 390) {
              assert(sectionBox.height <= 760, `Selected work at ${width}px should fit within 760px (got ${sectionBox.height}px)`);
            }
            const order = ["lustra", "arbworx", "schoolofthought", "dbm"];
            const values = [
              { input: "60", output: "£60", original: "£45" },
              { input: "19 Feb", output: "19 Feb", original: "12 Feb" },
              { input: "Wed · 11:00", output: "Wed · 11:00", original: "Mon · 10:00" },
              { input: "Dublin", output: "Dublin", original: "Belfast" },
            ];
            for (let index = 0; index < order.length; index++) {
              const entry = portfolio.projects.find(project => project.slug === order[index]);
              const example = values[index];
              assert(entry, "Expected project missing from portfolio data");
              await assertVisible(showcase.getByRole("heading", { name: new RegExp(entry.name) }), entry.name);
              assert.equal(await showcase.getByRole("link", { name: "Live website" }).getAttribute("href"), entry.url);
              assert.equal(await showcase.getByRole("link", { name: "Explore project" }).getAttribute("href"), `/work/${entry.caseSlug}`);
              const field = showcase.locator("#portfolio-demo-field");
              if (index === 0) await field.fill(example.input);
              else await field.selectOption(example.input);
              await showcase.getByRole("button", { name: "Publish change" }).click();
              for (const device of ["desktop", "mobile"]) {
                await assertVisible(showcase.locator(`[data-device-frame="${device}"]`).getByText(example.output, { exact: true }), `${entry.name} ${device} updated`);
              }
              assert.equal((await showcase.getByRole("status").innerText()).trim(), "Both website previews updated");
              await showcase.getByRole("button", { name: "Reset demo" }).click();
              for (const device of ["desktop", "mobile"]) {
                await assertVisible(showcase.locator(`[data-device-frame="${device}"]`).getByText(example.original, { exact: true }), `${entry.name} ${device} reset`);
              }
              await showcase.getByRole("button", { name: "Next project" }).click();
            }
            await assertVisible(showcase.getByRole("heading", { name: /Lustra Beauty Clinic/ }), "Project carousel wraps");
            await showcase.getByRole("button", { name: "Previous project" }).click();
            await assertVisible(showcase.getByRole("heading", { name: /David Browne Murray/ }), "Previous project wraps");
          }

          if (pathname === "/work" && width <= 767) {
            for (const project of portfolio.projects) {
              const article = page.locator(`article[id="${project.slug}"]`);
              const heading = await article.getByRole("heading", { level: 2 }).boundingBox();
              const firstDevice = await article.locator("[data-device-frame=desktop]").boundingBox();
              assert(heading && firstDevice && heading.y + heading.height <= firstDevice.y, `${project.name} title must appear above its screenshots at ${width}px`);
            }
          }

          if (pathname.startsWith("/work/") && width >= 1024) {
            const firstDevice = await page.locator("main [data-device-frame=desktop]").first().boundingBox();
            assert(firstDevice && firstDevice.y < 600, `${pathname} at ${width}px pushes the main visual too far down (${firstDevice?.y}px)`);
          }
          const menuButton = page.getByRole("button", { name: "Open menu" });
          if (await menuButton.isVisible()) {
            const testHeight = width <= 320 ? 568 : width <= 375 ? 667 : width <= 440 ? 740 : 900;
            await page.setViewportSize({ width, height: testHeight });
            await menuButton.click();
            const mobileDialog = page.getByRole("dialog", { name: "Navigation menu" });
            const mobileNav = mobileDialog.getByRole("navigation", { name: "Mobile primary" });
            await assertVisible(mobileNav, `${pathname} at ${width}px mobile navigation`);
            const menuMetrics = await mobileDialog.evaluate(dialog => {
              const rect = dialog.getBoundingClientRect();
              const nav = dialog.querySelector("nav");
              const rows = Array.from(nav.querySelectorAll("a, button")).map(row => {
                const box = row.getBoundingClientRect();
                return { fontSize: getComputedStyle(row).fontSize, height: box.height, bottom: box.bottom };
              });
              return { top: rect.top, left: rect.left, width: rect.width, height: rect.height, viewportWidth: innerWidth, viewportHeight: innerHeight, rows };
            });
            assert(Math.abs(menuMetrics.top) <= 1 && Math.abs(menuMetrics.left) <= 1, "Mobile menu must begin at the viewport origin");
            assert(menuMetrics.width >= menuMetrics.viewportWidth - 1 && menuMetrics.height >= menuMetrics.viewportHeight - 1, "Mobile menu must cover the full viewport");
            assert.equal(menuMetrics.rows.length, 6, "All six collapsed navigation items must be present");
            assert.equal(new Set(menuMetrics.rows.map(row => row.fontSize)).size, 1, "Primary mobile navigation font sizes must match");
            assert(menuMetrics.rows.every(row => row.height >= 44 && row.bottom <= menuMetrics.viewportHeight + 1), "Collapsed menu rows must be touchable and visible");
            if (pathname === "/" || pathname === "/work") {
              for (const [group, firstLink] of [["Services", "What we build"], ["Industries", "Explore all industries"], ["Resources", "All resources"]]) {
                const toggle = mobileNav.getByRole("button", { name: group, exact: true });
                await toggle.click();
                await assertVisible(mobileNav.getByRole("link", { name: firstLink, exact: true }), `${group} expanded`);
                await toggle.click();
              }
              await mobileNav.getByRole("link", { name: "Book a Call", exact: true }).click();
              await assertVisible(page.getByRole("dialog", { name: "Let's talk about your project." }), "Booking opens from mobile navigation");
              await page.getByRole("button", { name: "Close booking calendar" }).click();
              await menuButton.click();
            }
            await mobileDialog.getByRole("button", { name: "Close menu" }).click();
            await page.setViewportSize({ width, height: 900 });
          } else {
            await assertVisible(page.getByRole("navigation", { name: "Primary" }), `${pathname} at ${width}px desktop navigation`);
          }
          await assertVisible(page.getByRole("navigation", { name: "Explore Briggs Digital Solutions" }), `${pathname} at ${width}px footer navigation`);
          await page.close();
        }

        const work = await context.newPage();
        await work.goto(origin + "/work", { waitUntil: "domcontentloaded" });
        for (const project of portfolio.projects) {
          assert(await work.locator(`a[href="${project.url}"]`).count() > 0, `/work is missing the ${project.name} project link`);
          assert(await work.locator(`a[href="/work/${project.caseSlug}"]`).count() > 0, `/work is missing the ${project.name} case study link`);
        }
        await work.close();
      } finally {
        await context.close();
      }
      console.log(`Portfolio layout passed at ${width}px`);
    }
  } finally {
    await browser.close();
  }
} finally {
  server?.kill();
}

async function assertVisible(locator, label) {
  assert(await locator.first().isVisible(), `${label} is not visible`);
}
