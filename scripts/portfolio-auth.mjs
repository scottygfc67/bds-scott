#!/usr/bin/env node
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import portfolio from "../lib/portfolio.json" with { type: "json" };

const projectFlag = process.argv.indexOf("--project");
const positional = process.argv.slice(2).find((argument) => !argument.startsWith("--"));
const slug = projectFlag >= 0 ? process.argv[projectFlag + 1] : positional;
const project = portfolio.projects.find((item) => item.slug === slug);
if (!project?.adminCapture) {
  console.error(`Choose an authenticated project: ${portfolio.projects.filter((item) => item.adminCapture).map((item) => item.slug).join(", ")}`);
  process.exit(1);
}

const statePath = resolve(process.cwd(), project.adminCapture.storageState);
await mkdir(dirname(statePath), { recursive: true });
const browser = await chromium.launch({ headless: false });
const context = await browser.newContext({ viewport: portfolio.viewports.desktop, reducedMotion: "reduce" });
const page = await context.newPage();

console.log(`Opening ${project.name}. Sign in in the browser window; credentials are never read by this script.`);
await page.goto(project.adminCapture.loginUrl, { waitUntil: "domcontentloaded" });
try {
  await page.waitForURL((url) => url.pathname.startsWith("/admin") && !url.pathname.includes("login"), { timeout: 10 * 60 * 1000 });
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(1500);
  await context.storageState({ path: statePath });
  console.log(`Saved local authentication state to ${project.adminCapture.storageState}. This path is ignored by Git.`);
} catch {
  console.error("Sign-in was not completed within ten minutes. No authentication state was saved.");
  process.exitCode = 1;
} finally {
  await browser.close();
}
