// Usage: node scripts/verify/screenshots.mjs [baseUrl] [outDir] [widths]
// Full-page screenshots of every page, scrolling first so reveal animations run. Reports console errors.
import { createRequire } from "node:module";
// Uses the Playwright available on the machine (global install or project devDependency).
const { chromium } = createRequire(import.meta.url)("playwright");
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "screenshots";
const widths = (process.argv[4] ?? "390,1440").split(",").map(Number);
const only = process.env.PAGES?.split(",");
const pages = only ?? ["/", "/mobility", "/real-estate", "/logistic", "/experience", "/come-lavoriamo", "/chi-siamo", "/contatti", "/privacy", "/cookie", "/note-legali", "/brand", "/en", "/en/experience", "/en/mobility", "/pagina-inesistente"];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let problems = 0;
for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 800 ? 844 : 900 }, deviceScaleFactor: 1 });
  for (const path of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(base + path, { waitUntil: "networkidle" });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 400) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const name = (path === "/" ? "home" : path.replace(/\//g, "_").replace(/^_/, "")) + `-${width}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const status = res?.status();
    if (errors.length || overflow) problems++;
    console.log(`${width} ${path} → ${status}${overflow ? " HORIZONTAL-OVERFLOW" : ""}${errors.length ? " ERRORS: " + errors.join(" | ") : ""}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exitCode = problems ? 1 : 0;
