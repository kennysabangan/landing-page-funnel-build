// Captures every route and interactive state for docs/SCREEN_MAP.md and checks each one.
// Usage: npm run build && npm run start, then: node scripts/screen-map.mjs [base url] [output folder]
// Needs Playwright with Chromium. It is not a project dependency: install it globally or with --no-save.
// Set AXE=/path/to/axe.min.js to add WCAG A and AA checks.
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const BASE = process.argv[2] ?? "http://localhost:3000";
const OUT = process.argv[3] ?? "docs/screen-map";
const AXE = process.env.AXE && readFileSync(process.env.AXE, "utf8");
const VIEWPORTS = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } };

const openDay = 'button[aria-label$=", times available"]';
const at = (selector) => async (page) => {
  await page.locator(selector).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
};
const pickDay = async (page) => {
  await page.locator(openDay).first().click();
  await page.locator('ul[aria-label^="Times on"]').waitFor();
};
const pickTime = async (page) => {
  await pickDay(page);
  await page.getByRole("button", { name: "10:30am" }).click();
};
const details = async (page) => {
  await pickTime(page);
  await page.getByRole("button", { name: /^Next, confirm/ }).click();
  await page.getByLabel("Email", { exact: false }).first().waitFor();
};
const fill = async (page) => {
  await details(page);
  await page.locator('[name="name"]').fill("Priya Raman");
  await page.locator('[name="email"]').fill("priya@example.com");
  await page.locator('[name="website"]').fill("ramanphysio.example.com");
};
const submit = (page) => page.locator('button[type="submit"]').click();

// name, path, steps, options
const STATES = [
  ["home", "/"],
  ["home-mobile-menu", "/", (p) => p.getByRole("button", { name: "Open menu" }).click(), { only: "mobile" }],
  ["home-how-it-works", "/", at("#how"), { fold: true }],
  ["home-results", "/", at("#results"), { fold: true }],
  ["home-estimate", "/", at("#estimate"), { fold: true }],
  [
    "home-estimate-changed",
    "/",
    async (p) => {
      await at("#estimate")(p);
      await p.getByRole("slider").nth(0).fill("20000");
      await p.getByRole("slider").nth(1).fill("5000");
    },
    { fold: true },
  ],
  ["home-pricing", "/", at("#pricing"), { fold: true }],
  ["home-faq", "/", at("#faq"), { fold: true }],
  [
    "home-faq-all-open",
    "/",
    async (p) => {
      for (const b of await p.locator('#faq button[aria-expanded="false"]').elementHandles()) await b.click();
      await at("#faq")(p);
    },
  ],
  ["book-calendar", "/book"],
  ["book-next-month", "/book", (p) => p.getByRole("button", { name: "Next month" }).click()],
  ["book-times", "/book", pickDay],
  ["book-time-selected", "/book", pickTime],
  [
    "book-time-zone-changed",
    "/book",
    async (p) => {
      await pickDay(p);
      await p.getByLabel("Time zone").selectOption("Europe/London", { force: true });
    },
  ],
  ["book-details", "/book", details],
  ["book-details-from-plan", "/book?plan=funnel&visitors=3000&value=650", async (p) => {
    await details(p);
    await p.getByRole("button", { name: /add guests/i }).click();
  }],
  [
    "book-validation-errors",
    "/book",
    async (p) => {
      await details(p);
      await p.getByRole("button", { name: /add guests/i }).click();
      await p.locator('[name="email"]').fill("priya@");
      await p.locator('[name="guests"]').fill("sam");
      await p.locator('[name="website"]').fill("ramanphysio");
      await submit(p);
      await p.locator('[aria-invalid="true"]').first().waitFor();
    },
  ],
  [
    "book-sending",
    "/book",
    async (p) => {
      await p.route("**/api/lead", () => {}); // hold the request open
      await fill(p);
      await submit(p);
      await p.getByRole("button", { name: /scheduling/i }).waitFor();
    },
  ],
  [
    "book-send-failed",
    "/book",
    async (p) => {
      await p.route("**/api/lead", (r) => r.fulfill({ status: 502, json: { ok: false } }));
      await fill(p);
      await submit(p);
      await p.getByText(/did not go through/).waitFor();
    },
    { expect: 502 },
  ],
  [
    "confirmation",
    "/book",
    async (p) => {
      await fill(p);
      await submit(p);
      await p.waitForURL("**/thank-you");
      await p.getByRole("heading", { level: 1, name: /scheduled/ }).waitFor();
    },
  ],
  ["confirmation-empty", "/thank-you"],
  ["book-without-javascript", "/book", undefined, { js: false }],
  ["not-found", "/no-such-page", undefined, { expect: 404 }],
  // Breaks the browser's time zone lookup so the app's real error page shows.
  [
    "load-error",
    "/book",
    (p) => p.getByRole("button", { name: "Try again" }).waitFor(),
    { expect: "zone lookup off", init: () => { Intl.DateTimeFormat = () => { throw new Error("zone lookup off"); }; } },
  ],
];

/** Runs in the page. Returns a list of plain-text problems. */
function inspect(isMobile) {
  const found = [];
  const { scrollWidth } = document.documentElement;
  if (scrollWidth > innerWidth) found.push(`sideways scroll: ${scrollWidth}px in ${innerWidth}px`);
  for (const img of document.images)
    if (img.complete && img.naturalWidth === 0) found.push(`broken image: ${img.currentSrc || img.src}`);
  const seen = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const name = (el) => (el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 40);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || !seen(el) || el.closest("script,style,noscript,.sr-only")) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size < 11) found.push(`${size}px text: ${name(el)}`);
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    const box = range.getBoundingClientRect();
    if (box.right > innerWidth + 1 || box.left < -1) found.push(`text off screen: ${name(el)}`);
  }
  if (isMobile)
    for (const el of document.querySelectorAll("a, button, input, select, textarea")) {
      const box = el.getBoundingClientRect();
      if (!seen(el) || !box.width || el.disabled || el.closest("p, .sr-only") || el.className.includes?.("sr-only")) continue;
      if (box.height < 43.5 || box.width < 43.5)
        found.push(`small tap target ${Math.round(box.width)}x${Math.round(box.height)}: ${name(el)}`);
    }
  return [...new Set(found)];
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
let shots = 0;
let problems = 0;

async function capture(device, [name, path, steps, options = {}]) {
  const context = await browser.newContext({
    viewport: VIEWPORTS[device],
    locale: "en-US",
    timezoneId: "America/New_York",
    hasTouch: device === "mobile",
    isMobile: device === "mobile",
    javaScriptEnabled: options.js !== false,
  });
  if (options.init) await context.addInitScript(options.init);
  const page = await context.newPage();
  const issues = [];
  const expected = (text) => options.expect && text.includes(String(options.expect));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()) && !expected(m.text())) issues.push(`console: ${m.text().slice(0, 200)}`);
  });
  page.on("pageerror", (e) => !expected(e.message) && issues.push(`page error: ${e.message.slice(0, 200)}`));
  page.on("requestfailed", (r) => {
    // Cancelled prefetches, and scripts skipped because JavaScript is off, are not failed assets.
    if (r.failure()?.errorText !== "net::ERR_ABORTED" && options.js !== false) issues.push(`failed request: ${r.url()}`);
  });
  page.on("response", (r) => r.status() >= 400 && r.status() !== options.expect && issues.push(`${r.status()}: ${r.url()}`));

  await page.goto(BASE + path, { waitUntil: "networkidle" });
  // Scroll through once so lazy photos load and scroll reveals finish.
  if (options.js !== false && path === "/") {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((done) => setTimeout(done, 60));
      }
      scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(700);
  }
  await steps?.(page);
  await page.waitForTimeout(1200);

  const file = `${OUT}/${name}-${device}`;
  await page.screenshot({ path: `${file}.jpg`, type: "jpeg", quality: 82 });
  shots++;
  if (!options.fold) {
    // The browser resizes for a full-page shot, which would replay width transitions mid-capture.
    const style = "* { transition: none !important; }";
    await page.screenshot({ path: `${file}-full.jpg`, type: "jpeg", quality: 74, fullPage: true, style });
    shots++;
  }

  issues.push(...(await page.evaluate(inspect, device === "mobile")));
  if (AXE && options.js !== false) {
    await page.evaluate(AXE);
    const result = await page.evaluate(() =>
      window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }),
    );
    for (const v of result.violations) issues.push(`axe ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ").slice(0, 300)}`);
  }
  problems += issues.length;
  console.log(`${issues.length ? "FAIL" : "ok  "} ${name} (${device})`);
  for (const issue of issues) console.log(`     ${issue}`);
  await context.close();
}

const jobs = Object.keys(VIEWPORTS).flatMap((device) =>
  STATES.filter(([, , , options]) => !options?.only || options.only === device).map((state) => [device, state]),
);
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await capture(...job);
  }),
);
await browser.close();
console.log(`${shots} screenshots, ${problems} problems`);
process.exitCode = problems ? 1 : 0;
