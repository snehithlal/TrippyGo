import { execSync } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";

const defaultUrl = "https://snehithlal.github.io/TrippyGo/";
const dist = new URL("../dist/", import.meta.url);

// Set SITE_URL to the public address (workers.dev or your own domain).
const siteUrl = process.env.SITE_URL?.replace(/\/*$/, "/");
if (siteUrl) {
  const pages = (await readdir(dist, { recursive: true })).filter((name) =>
    name.endsWith(".html"),
  );
  for (const name of [...pages, "sitemap.xml", "robots.txt"]) {
    const file = new URL(name, dist);
    const text = await readFile(file, "utf8");
    await writeFile(file, text.replaceAll(defaultUrl, siteUrl));
  }
} else {
  console.warn("SITE_URL is not set; SEO links still point to GitHub Pages.");
}

// Lets the admin page tell when a saved change is live.
// Manual builds can report a branch name such as "main", so accept only a full hash.
const ciCommit = process.env.WORKERS_CI_COMMIT_SHA ?? "";
const commit = /^[a-f0-9]{40}$/i.test(ciCommit)
  ? ciCommit
  : execSync("git rev-parse HEAD").toString().trim();
await writeFile(new URL("version.json", dist), JSON.stringify({ commit }));
