// Usage: node scripts/verify/form.mjs [baseUrl] — end-to-end checks of the contact forms and API.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
let failed = 0;
const check = (name, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
  if (!ok) failed++;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

// Guided form, prefilled from query
await page.goto(`${base}/contatti?profilo=societa&area=logistic`, { waitUntil: "networkidle" });
check("prefill profile from ?profilo", await page.locator('input[name="profile"][value="societa"]').isChecked());
await page.getByRole("button", { name: "Continua" }).click();
await page.getByRole("heading", { name: /Di cosa hai bisogno/ }).waitFor();
check("step 2 reached", true);
check("prefill area from ?area", await page.locator("label", { hasText: "Logistic" }).locator("input").isChecked());
await page.getByRole("button", { name: "Continua" }).click();
check("message required error", await page.getByText("minimo 10 caratteri").isVisible());
check("aria-invalid on message", (await page.locator("textarea").getAttribute("aria-invalid")) === "true");
await page.locator("textarea").fill("Servizio shuttle per il prossimo matchday casalingo.");
await page.getByRole("button", { name: "Continua" }).click();
await page.getByLabel("Nome e cognome").fill("Mario Rossi");
await page.getByLabel("Email").fill("non-una-email");
await page.waitForTimeout(3000); // beyond the anti-bot minimum fill time
await page.getByRole("button", { name: "Invia la richiesta" }).click();
check("email + consent errors", (await page.getByText("indirizzo email valido").isVisible()) && (await page.getByText("serve il consenso").isVisible()));
await page.getByLabel("Email").fill("mario.rossi@example.com");
await page.locator('input[type="checkbox"]').last().check();
await page.getByRole("button", { name: "Invia la richiesta" }).click();
await page.getByText("Richiesta ricevuta.").waitFor({ timeout: 8000 });
check("guided form success state", true);

// Quick form on the home page, prefilled by the profile selector
await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.getByRole("tab", { name: "Privati e aziende" }).click();
const sel = page.locator("#richiesta select").first();
check("profile selector pre-selects quick form", (await sel.inputValue()) === "privato");

// API: honeypot, validation, rate limit
const post = (body) => fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const valid = { variant: "short", locale: "it", profile: "privato", areas: ["experience"], message: "Vorrei un pacchetto per tre persone.", name: "Test", email: "t@example.com", consent: true, startedAt: Date.now() - 10000 };
check("honeypot → silent 200", (await post({ ...valid, website: "spam" })).status === 200);
check("invalid → 422", (await post({ ...valid, email: "x" })).status === 422);
check("no consent → 422", (await post({ ...valid, consent: false })).status === 422);
await browser.close();
process.exitCode = failed ? 1 : 0;
