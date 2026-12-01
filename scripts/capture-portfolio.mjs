#!/usr/bin/env node
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const screenshotsDir = resolve(process.cwd(), "public/work");
const desktop = { width: 1440, height: 760, deviceScaleFactor: 1, isMobile: false };
const mobile = { width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true };

const projects = {
  lustra: {
    origin: "https://www.lustrabeautyclinic.com",
    captures: [
      { path: "/", output: "lustra-desktop.jpg", viewport: desktop },
      { path: "/treatments", output: "lustra-treatments.jpg", viewport: desktop },
      { path: "/", output: "lustra-mobile.jpg", viewport: mobile },
    ],
  },
  arbworx: {
    origin: "https://www.arbworxni.com",
    captures: [
      { path: "/", output: "arbworx-desktop.jpg", viewport: desktop },
      { path: "/", output: "arbworx-mobile.jpg", viewport: mobile },
    ],
  },
};

const selected = process.argv.includes("--all")
  ? Object.keys(projects)
  : process.argv.includes("--project")
    ? [process.argv[process.argv.indexOf("--project") + 1]]
    : Object.keys(projects);
if (selected.some((name) => !projects[name])) {
  console.error("Usage: npm run portfolio:capture -- [--all | --project lustra|arbworx]");
  process.exit(1);
}

await mkdir(screenshotsDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const name of selected) {
    const project = projects[name];
    for (const capture of project.captures) {
      const page = await browser.newPage({
        viewport: { width: capture.viewport.width, height: capture.viewport.height },
        deviceScaleFactor: capture.viewport.deviceScaleFactor,
        isMobile: capture.viewport.isMobile,
        hasTouch: Boolean(capture.viewport.hasTouch),
        reducedMotion: "reduce",
      });
      const url = new URL(capture.path, project.origin);
      try {
        const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 45000 });
        if (!response?.ok()) throw new Error("HTTP " + (response?.status() ?? "no response"));
        if (new URL(page.url()).hostname !== new URL(project.origin).hostname) {
          throw new Error("Unexpected redirect to " + page.url());
        }
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(2800);
        await page.evaluate(async () => {
          window.scrollTo(0, Math.min(document.body.scrollHeight, window.innerHeight));
          await new Promise((done) => setTimeout(done, 500));
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(750);
        const filename = resolve(screenshotsDir, capture.output);
        await page.screenshot({ path: filename, type: "jpeg", quality: 86, animations: "disabled" });
        console.log(name + ": captured " + url.pathname + " -> " + capture.output);
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
