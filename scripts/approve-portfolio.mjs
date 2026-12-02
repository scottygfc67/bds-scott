#!/usr/bin/env node
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import portfolio from "../lib/portfolio.json" with { type: "json" };

const projectFlag = process.argv.indexOf("--project");
const positional = process.argv.slice(2).find((argument) => !argument.startsWith("--"));
const slug = projectFlag >= 0 ? process.argv[projectFlag + 1] : positional;
const project = portfolio.projects.find((item) => item.slug === slug);
if (!project?.adminCapture) {
  console.error("Usage: npm run portfolio:approve -- --project <authenticated-project>");
  process.exit(1);
}

const approved = project.adminCapture.screens.filter((item) => item.published);
if (!approved.length) {
  console.error(`No ${project.name} admin screens are marked published in lib/portfolio.json. Review them first, then set only approved screens to true.`);
  process.exit(1);
}

for (const screen of approved) {
  const source = resolve(process.cwd(), ".portfolio-review", project.slug, screen.output);
  const target = resolve(process.cwd(), "public/work", screen.output);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
  console.log(`Approved ${screen.label} -> public/work/${screen.output}`);
}
