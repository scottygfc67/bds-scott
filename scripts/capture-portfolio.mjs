#!/usr/bin/env node
import { chromium } from "playwright";
import { access, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import portfolio from "../lib/portfolio.json" with { type: "json" };

const root = process.cwd();
const publicDir = resolve(root, "public/work");
const reviewDir = resolve(root, ".portfolio-review");
const mode = process.argv.includes("--admin") ? "admin" : "public";
const headed = process.argv.includes("--headed");
const projectFlag = process.argv.indexOf("--project");
const screenFlag = process.argv.indexOf("--screen");
const positionalArguments = process.argv.slice(2).filter((argument) => !argument.startsWith("--"));
const requestedScreen = screenFlag >= 0 ? process.argv[screenFlag + 1] : positionalArguments[1];
const positional = positionalArguments[0];
const requestedSlug = projectFlag >= 0 ? process.argv[projectFlag + 1] : positional;
const selectedSlugs = requestedSlug ? [requestedSlug] : portfolio.projects.map((project) => project.slug);
const selected = selectedSlugs.map((slug) => portfolio.projects.find((project) => project.slug === slug));

if (selected.some((project) => !project)) {
  console.error(`Unknown project. Choose: ${portfolio.projects.map((project) => project.slug).join(", ")}`);
  process.exit(1);
}

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => undefined);
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete), undefined, { timeout: 12000 }).catch(() => undefined);
  await page.evaluate(async () => {
    window.scrollTo(0, Math.min(document.body.scrollHeight, window.innerHeight));
    await new Promise((done) => setTimeout(done, 400));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

async function capture(page, url, filename, options = {}) {
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? "no response"} for ${url}`);
  if (options.requireAdmin && (!new URL(page.url()).pathname.startsWith("/admin") || new URL(page.url()).pathname.includes("login"))) {
    throw new Error(`Authentication expired: redirected to ${page.url()}. Run portfolio:auth again.`);
  }
  await settle(page);
  await page.addStyleTag({ content: `
    [role="status"], .toast, .notification, [data-sonner-toaster] { display: none !important; }
    ${options.redactSelectors?.map((selector) => `${selector} { visibility: hidden !important; user-select: none !important; }`).join("\n") ?? ""}
  ` });
  await page.waitForTimeout(200);
  await mkdir(dirname(filename), { recursive: true });
  await page.screenshot({ path: filename, type: "jpeg", quality: 90, animations: "disabled" });
}

await mkdir(mode === "admin" ? reviewDir : publicDir, { recursive: true });
const browser = await chromium.launch({ headless: !headed });
try {
  for (const project of selected) {
    if (mode === "public") {
      if (!project.publicCapture) continue;
      for (const [kind, item] of Object.entries(project.publicCapture)) {
        const viewport = kind === "mobile" ? portfolio.viewports.mobile : portfolio.viewports.desktop;
        const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: kind === "mobile", hasTouch: kind === "mobile", reducedMotion: "reduce" });
        const page = await context.newPage();
        try {
          const url = new URL(item.path, project.url).href;
          await capture(page, url, resolve(publicDir, item.output));
          console.log(`${project.slug}: captured public ${kind} -> public/work/${item.output}`);
        } finally {
          await context.close();
        }
      }
      continue;
    }

    if (!project.adminCapture) continue;
    const statePath = resolve(root, project.adminCapture.storageState);
    await access(statePath).catch(() => {
      throw new Error(`Missing local authentication for ${project.name}. Run: npm run portfolio:auth -- --project ${project.slug}`);
    });
    const context = await browser.newContext({ viewport: portfolio.viewports.desktop, deviceScaleFactor: 1, storageState: statePath, reducedMotion: "reduce" });
    try {
      const screens = requestedScreen ? project.adminCapture.screens.filter((screen) => screen.id === requestedScreen) : project.adminCapture.screens;
      if (requestedScreen && !screens.length) throw new Error(`Unknown ${project.slug} admin screen: ${requestedScreen}`);
      for (const screen of screens) {
        const page = await context.newPage();
        try {
          const url = new URL(screen.path, project.url).href;
          const filename = resolve(reviewDir, project.slug, screen.output);
          await capture(page, url, filename, { requireAdmin: true, redactSelectors: screen.redactSelectors });
          console.log(`${project.slug}: captured ${screen.label} -> .portfolio-review/${project.slug}/${screen.output}`);
        } finally {
          await page.close();
        }
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
