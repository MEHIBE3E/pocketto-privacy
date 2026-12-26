import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "privacy.html"].map((file) => ({
  file,
  html: readFileSync(join(root, "dist", file), "utf8"),
}));

const required = [
  "<!doctype html>",
  'lang="en"',
  "Pocketto 1.3.0",
  "app.pocketto",
  "no account",
  "no servers",
  "SCHEDULE_EXACT_ALARM",
  "USE_EXACT_ALARM",
  "does not request",
  "Photo Picker",
  "allowBackup",
  "pengryn.nazar@gmail.com",
];

const forbidden = [
  "vite",
  "XAI_API_KEY",
  "DATABASE_URL",
];

let failed = false;

for (const page of pages) {
  const lower = page.html.toLowerCase();
  if (!lower.includes("<html")) {
    console.error(`${page.file}: missing <html>`);
    failed = true;
  }
  for (const snippet of required) {
    if (!page.html.includes(snippet) && !lower.includes(snippet.toLowerCase())) {
      console.error(`${page.file}: missing required text: ${snippet}`);
      failed = true;
    }
  }
  for (const snippet of forbidden) {
    if (page.html.includes(snippet)) {
      console.error(`${page.file}: contains forbidden text: ${snippet}`);
      failed = true;
    }
  }
  if (!/does not request(?:\s|<code>)*USE_EXACT_ALARM/.test(page.html)) {
    console.error(`${page.file}: must state that USE_EXACT_ALARM is not requested`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}

console.log("Privacy HTML matches Pocketto 1.3.0 requirements.");
