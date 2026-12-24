import { execSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";

const defaultUrl = "https://snehithlal.github.io/TrippyGo/";
const dist = new URL("../dist/", import.meta.url);

// Set SITE_URL to the public address (workers.dev or your own domain).
const siteUrl = process.env.SITE_URL?.replace(/\/*$/, "/");
if (siteUrl) {
  for (const name of ["index.html", "sitemap.xml", "robots.txt"]) {
    const file = new URL(name, dist);
    const text = await readFile(file, "utf8");
    await writeFile(file, text.replaceAll(defaultUrl, siteUrl));
  }
} else {
  console.warn("SITE_URL is not set; SEO links still point to GitHub Pages.");
}

// Lets the admin page tell when a saved change is live.
const commit =
  process.env.WORKERS_CI_COMMIT_SHA ||
  execSync("git rev-parse HEAD").toString().trim();
await writeFile(new URL("version.json", dist), JSON.stringify({ commit }));
