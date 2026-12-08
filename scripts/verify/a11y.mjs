// Usage: node scripts/verify/a11y.mjs [baseUrl] — runs axe-core (WCAG 2.2 AA) on every page, desktop + mobile.
import { createRequire } from "node:module";
import AxeBuilder from "@axe-core/playwright";
const { chromium } = createRequire(import.meta.url)("playwright");

const base = process.argv[2] ?? "http://localhost:3000";
const pages = ["/", "/mobility", "/real-estate", "/logistic", "/experience", "/come-lavoriamo", "/chi-siamo", "/contatti", "/privacy", "/cookie", "/note-legali", "/brand", "/en", "/en/experience", "/pagina-inesistente"];
const browser = await chromium.launch();
let total = 0;
for (const width of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  for (const path of pages) {
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: "networkidle" });
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    const bad = r.violations.filter((v) => ["serious", "critical", "moderate"].includes(v.impact ?? ""));
    total += bad.length;
    console.log(`${width} ${path}: ${bad.length ? bad.map((v) => `${v.impact}:${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" ; ")}`).join("\n   ") : "ok"}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exitCode = total ? 1 : 0;
