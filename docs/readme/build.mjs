// Rebuilds every image the README uses, so its pictures and numbers stay tied to the project's own data.
//   cd web && npm run build && npm run preview     serve the dashboard on :4173 first (or set SITE)
//   node docs/readme/build.mjs                     needs Chrome, ffmpeg and web/node_modules
//   node docs/readme/build.mjs results             one part only: banner | promo | button | scenes | signs | receipt | results | shots | preview | strips
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { backSeat, cab, farSkyline, hourSkyline, scenes, street, strip } from "./city.mjs";

const OUT = fileURLToPath(new URL(".", import.meta.url)), WEB = join(OUT, "../../web");
const { chromium } = createRequire(join(WEB, "package.json"))("@playwright/test");
const SITE = process.env.SITE ?? "http://localhost:4173", TMP = mkdtempSync(join(tmpdir(), "taxi-readme-"));
const json = (name) => JSON.parse(readFileSync(join(WEB, `public/data/${name}.json`), "utf8"));
const ffmpeg = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" });
const webp = (png, name, quality = 88) => ffmpeg("-i", png, "-c:v", "libwebp", "-quality", String(quality), join(OUT, `${name}.webp`));

const browser = await chromium.launch({ channel: "chrome" });
/** A page of the site in dark mode, with extra CSS on top. */
async function open(path, width, height, css = "", options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, colorScheme: "dark", reducedMotion: "reduce", ...options });
  await page.goto(SITE + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: `.daynight { display: none !important } ${css}` });
  return page;
}
/** Screenshot with see-through round corners, so the image sits on GitHub's light and dark pages alike. */
async function card(page, name, quality) {
  await page.addStyleTag({ content: `html, body { background: none !important } body { overflow: hidden !important; height: 100vh; clip-path: inset(0 round 18px) }
    body::before { content: ""; position: fixed; inset: 0; z-index: -1; background: #000 } /* a colour on the body itself would fill the corners too */
    body::after { content: ""; position: fixed; inset: 0; z-index: 99; border-radius: 18px; box-shadow: inset 0 0 0 1px #29292c; pointer-events: none }` });
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(TMP, `${name}.png`), omitBackground: true });
  await page.close();
  webp(join(TMP, `${name}.png`), name, quality);
}
/** Replace the page with our own markup. The site's font and colours stay. */
const draw = (page, html) => page.evaluate((h) => { document.body.className = ""; document.body.innerHTML = h; return document.fonts.ready.then(() => {}); }, html);
const svg = (width, height, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
/** Pictures of single elements, see-through around them. `list` is [[file name, html], ...]. */
async function cutouts(list, css, quality = 92) {
  const page = await open("/method/", 1280, 900);
  await draw(page, `<style>html, body { background: none !important; margin: 0 } main { display: flex; flex-wrap: wrap; gap: 20px; align-items: start } ${css}</style><main>${list.map(([, html]) => `<div class="cut">${html}</div>`).join("")}</main>`);
  await page.waitForTimeout(200);
  const cuts = page.locator(".cut");
  for (const [i, [name]] of list.entries()) {
    await cuts.nth(i).screenshot({ path: join(TMP, `${name}.png`), omitBackground: true });
    webp(join(TMP, `${name}.png`), name, quality);
  }
  await page.close();
}
async function goTo(page, date, hour) {
  await page.fill("#date", date);
  await page.dispatchEvent("#date", "change");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.activeElement.blur());
  await setHour(page, hour);
  await page.waitForTimeout(700);
}
const setHour = (page, hour) => page.$eval("#hour", (e, h) => { e.value = h; e.dispatchEvent(new Event("input", { bubbles: true })); }, hour);

const ICONS = {
  map: `<path d="m12 4 8 4-8 4-8-4z"/><path d="M4 8v7l8 4 8-4V8M12 12v7"/>`,
  patterns: `<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>`,
  records: `<path d="M6 4h12v16l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 20z"/><path d="M9 9h6M9 12.5h6"/>`,
  model: `<circle cx="12" cy="6" r="2"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/><path d="m11 7.8-3.6 8M13 7.8l3.6 8"/>`,
  forecast: `<path d="M4 17.5 9 11l3.5 3L16 8.5"/><path d="m16 8.5 4-3.5" stroke-dasharray="1.5 2.8"/><path d="M4 20.5h16"/>`,
  method: `<path d="M8 4 5 20M16 4l3 16M12 5v2.5M12 11v2.5M12 17v2.5"/>`,
};

const parts = {
  // A street where every building is an hour of the busiest day, and a cab under it.
  async banner() {
    const W = 1280, H = 650, base = 462, hours = json("map/2025-05-08").actual.map((zones) => zones.reduce((a, b) => a + b, 0)), peak = Math.max(...hours);
    const clock = ["midnight", "6 am", "noon", "6 pm"].map((t, i) => `<span style="left:${(i * 6 + 0.5) * (W / 24)}px">${t}</span>`).join("");
    const page = await open("/method/", W, H);
    await draw(page, `<style>svg { position: absolute; inset: 0 } .copy { position: absolute; left: 56px; top: 44px } .copy img { display: block; width: 112px } h1 { margin-top: 26px; font-size: 56px; line-height: 1.03 }
      .copy p { margin-top: 16px; width: 318px; color: #e6d8df; font-size: 16px; line-height: 1.42 } .hours span { position: absolute; top: ${base + 14}px; transform: translateX(-50%); font-size: 14px; font-weight: 600; color: #bdb8c6 }
      .hours span:first-child { transform: none; left: 10px !important } .peak { position: absolute; right: ${W - 17 * (W / 24)}px; top: 40px; text-align: right; font-size: 15px; line-height: 1.3; color: #f3e6da } .peak b { display: block; font-size: 25px; color: #ffdf00 }</style>
      ${svg(W, H, hourSkyline(hours, { width: W, base, tallest: 318, road: H }) + [520, 840, 1236].map((x) => street.lamp(x, base + 8, 74)).join("") + street.steam(560, base + 34)
        + street.person(1062, base + 46, 0.92, "#0a0910", true) + street.person(1160, base + 14, 0.6, "#0a0910") + street.person(1178, base + 14, 0.58, "#0a0910") + street.person(700, base + 14, 0.6, "#0a0910")
        + `<ellipse cx="292" cy="637" rx="218" ry="9" fill="#000" opacity=".6"/>` + street.beam(500, 575, 420, 34) + cab({ x: 76, y: 492, scale: 0.9 }))}
      <div class="copy"><img src="/art/logo.svg" alt=""><h1>Where will New&nbsp;York<br>need a taxi next?</h1><p>Each building is one hour of Thursday, May&nbsp;8, 2025. The taller it is, the more pickups. 6&nbsp;pm was the busiest hour of the year.</p></div>
      <div class="hours">${clock}</div><div class="peak"><b>${peak.toLocaleString("en-US")}</b>pickups at 6 pm</div>`);
    await card(page, "banner", 90);
  },

  // Holds the place of the promo video until there is one: the view from the back seat.
  async promo() {
    const W = 1280, H = 640, page = await open("/method/", W, H);
    await draw(page, `<style>svg { position: absolute; inset: 0 } h1 { position: absolute; left: 0; right: 0; top: 136px; text-align: center; font-size: 54px; line-height: 1.05; text-shadow: 0 2px 22px #000a }
      .meter { position: absolute; left: 706px; top: 446px; width: 420px; height: 150px; border-radius: 16px; background: #08080b; box-shadow: inset 0 0 0 4px #3b3946; padding: 20px 26px } .meter p { font-size: 17px; color: #a9a6b5 }
      .meter b { display: block; margin-top: 10px; padding: 8px 16px; border-radius: 8px; background: #250608; color: #ff4336; font-size: 33px; font-weight: 700 }</style>
      ${svg(W, H, backSeat(W, H, farSkyline(W, 322, 21)))}<h1>The promo video<br>stops here soon</h1><div class="meter"><p>Until then, take the live dashboard for a ride</p><b>Fare: free</b></div>`);
    await card(page, "promo", 90);
  },

  // The three things that break a habit, as small street scenes.
  async scenes() {
    const miles = json("anomalies").largest.miles.toLocaleString("en-US");
    await cutouts([["holiday", scenes.holiday()], ["broken", scenes.meter(miles)], ["quiet", scenes.quiet()]].map(([name, art]) => [`scene-${name}`, svg(400, 220, art)]), `.cut { width: 400px; height: 220px; border-radius: 16px; overflow: hidden } .cut svg { display: block }`);
  },

  // The dashboard's six pages as New York street signs.
  async signs() {
    await cutouts(["map", "patterns", "records", "model", "forecast", "method"].map((name) => [`sign-${name}`, `<svg viewBox="2 2 20 20" width="42" height="42">${ICONS[name]}</svg>${name[0].toUpperCase()}${name.slice(1)}`]),
      `.cut { display: flex; align-items: center; justify-content: center; gap: 14px; width: 300px; height: 82px; border-radius: 12px; background: #00693e; box-shadow: inset 0 0 0 3px #00693e, inset 0 0 0 6px #fff; color: #fff; font-size: 35px; font-weight: 700 }
       .cut svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round }`, 95);
  },

  // The average ride as the slip of paper a meter prints.
  async receipt() {
    const { receipt } = json("economy"), usd = (v) => `$${v.toFixed(2)}`, edge = Array.from({ length: 21 }, (_, i) => `${100 - i * 5}% ${i % 2 ? "100%" : "calc(100% - 10px)"}`).join(", ");
    await cutouts([["receipt", `<i></i><h2>The average ride</h2><p>New York, 2025<br>${receipt.miles.toFixed(1)} miles, ${Math.round(receipt.minutes)} minutes</p><dl>${receipt.lines.map(([name, v]) => `<div><dt>${name}</dt><dd>${usd(v)}</dd></div>`).join("")}</dl><div class="sum"><span>Total</span><span>${usd(receipt.total)}</span></div><p>Thank you for riding</p>`]],
      `.cut { width: 380px; padding: 0 30px 34px; background: #fbf7ea; color: #1b1a17; clip-path: polygon(0 0, 100% 0, ${edge}) } .cut > * { font-family: "Courier New", monospace !important }
       .cut i { display: block; height: 20px; margin: 0 -30px 24px; background: repeating-conic-gradient(#111 0 25%, #ffd400 0 50%) 0 0 / 20px 20px } .cut h2 { font-size: 27px; text-align: center; font-weight: 700; letter-spacing: -.03em; color: inherit } .cut p { margin: 10px 0; text-align: center; font-size: 17px; line-height: 1.45; color: #55514a }
       .cut dl { margin: 16px 0 0; padding: 14px 0; border: dashed #8d8879; border-width: 2px 0 } .cut dl div, .sum { display: flex; justify-content: space-between; font-size: 16px; line-height: 1.85 } .cut dt, .cut dd { margin: 0; font: inherit; color: inherit }
       .sum { margin: 12px 0 16px; font-size: 28px; font-weight: 700 }`);
  },

  // A link that looks like the light on a cab's roof.
  async button() {
    const page = await open("/method/", 372, 76);
    await draw(page, `<style>html, body { background: none !important; margin: 0; overflow: hidden }
      a { display: grid; place-items: center; width: 372px; height: 76px; border-radius: 18px; background: #ffdf00; box-shadow: inset 0 0 0 4px #ffdf00, inset 0 0 0 6.5px #000;
        color: #000; font-size: 23px; font-weight: 780; font-stretch: 112%; letter-spacing: -.01em; text-decoration: none }</style><a>Open the live dashboard</a>`);
    await page.waitForTimeout(200);
    await page.screenshot({ path: join(TMP, "button.png"), omitBackground: true });
    await page.close();
    webp(join(TMP, "button.png"), "button", 95);
  },

  // Forecast and cleaning results. Every number is read from the committed result files.
  async results() {
    const { arms, horizons } = json("benchmark"), { rivals, luck } = json("diagnostics"), fares = json("anomalies").fare_check.models;
    const rival = (name) => { const r = rivals.find((x) => x.name === name); if (!r) throw new Error(`no rival "${name}"`); return r.wape; };
    const pct = (v) => `${v.toFixed(1)}%`, trips = (v) => v.toFixed(2), usd = (v) => `$${(Math.round(v * 100) / 100).toFixed(2)}`;
    const CAB = `<svg class="cab" width="46" height="17" viewBox="0 0 480 170">${cab()}</svg>`;
    const bar = (v, max, text, who, kind = "") => `<div class="b"><i class="${kind}" style="width:${(v / max) * 300}px"></i>${kind === "m" ? CAB : ""}<b>${text}</b><span>${who}</span></div>`;
    const row = (title, sub, ...bars) => `<div class="r"><div><h3>${title}</h3><small>${sub}</small></div><div>${bars.join("")}</div></div>`;
    const miss = (v, who, kind) => bar(v, 46, pct(v), who, kind);
    const page = await open("/method/", 1280, 470);
    await draw(page, `<style>
      body { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; padding: 46px 52px 0; line-height: 1.4 }
      h2 { font-size: 27px } h2 + p { color: var(--soft); margin: 8px 0 30px }
      .r { display: grid; grid-template-columns: 172px 1fr; gap: 20px; margin-bottom: 34px; align-items: center }
      h3 { font-size: 17px; line-height: 1.25 } small { display: block; margin-top: 4px; font-size: 14.5px; line-height: 1.35; color: var(--soft) }
      .b { display: flex; align-items: center; gap: 10px; height: 30px; white-space: nowrap; font-size: 15px }
      .b i { height: 18px; background: #5f626a; border-radius: 0 4px 4px 0; flex: none } .b i.m { background: var(--accent-fill) } .b i.floor { background: none; box-shadow: inset 0 0 0 1.5px #92979f }
      .b b { font-weight: 700; font-variant-numeric: tabular-nums } .b span { color: var(--soft) } .b .cab { flex: none; margin-left: -6px; overflow: visible }
      .key { position: absolute; left: 52px; bottom: 34px; display: flex; gap: 26px; font-size: 15px; color: var(--soft) } .key i { display: inline-block; width: 14px; height: 14px; border-radius: 3px; margin-right: 9px; vertical-align: -2px }</style>
      <section><h2>Trips the forecast misses</h2><p>Lower is better, November and December 2025</p>
      ${row("One hour ahead", "Half the error of repeating last week", miss(horizons.h1.wape, "this model", "m"), miss(rival("Four weeks, scaled to the last hour"), "best simple rival"),
        miss(horizons.naive.wape, "same hour last week"), miss(luck.all, "a perfect forecast", "floor"))}
      ${row("One day ahead", "A third less error", miss(horizons.h24.wape, "this model", "m"), miss(rival("Average of four weeks"), "four-week average"), miss(horizons.naive.wape, "same hour last week"))}
      </section><section><h2>What cleaning the data does</h2><p>Lower is better, scored on unseen trips</p>
      ${row("Demand forecast", "Strict cleaning hurts. Error in trips (RMSE)", bar(arms.count_aware.rmse, 23, trips(arms.count_aware.rmse), "non-trips removed", "m"),
        bar(arms.raw.rmse, 23, trips(arms.raw.rmse), "raw records"), bar(arms.strict.rmse, 23, trips(arms.strict.rmse), "all flagged removed"))}
      ${row("Fare model", "Cleaning is essential. Average miss per trip", bar(fares.filtered.mae, 23, usd(fares.filtered.mae), "clean trips", "m"), bar(fares.raw.mae, 23, usd(fares.raw.mae), "raw records"))}
      </section><div class="key"><span><i style="background:var(--accent-fill)"></i>This project</span><span><i style="background:#5f626a"></i>Alternative</span><span><i style="box-shadow:inset 0 0 0 1.5px #92979f"></i>Limit set by chance</span></div>`);
    await card(page, "results", 92);
  },

  // Four 16:10 views of the dashboard, each cut at its own heading.
  async shots() {
    const frame = `.bar { display: none !important } .study, .year { padding-top: 40px !important } .year-facts, .year details, .shot ~ * { visibility: hidden }`;
    await Promise.all([
      ["year", "/", "#year", async () => {}],
      ["forecast", "/forecast/", "#explorer", async (page) => page.evaluate(() => {
        const week = [...document.querySelectorAll("select")].find((s) => [...s.options].some((o) => /Thanksgiving/.test(o.text)));
        week.value = [...week.options].find((o) => /Thanksgiving/.test(o.text)).value;
        week.dispatchEvent(new Event("change", { bubbles: true }));
      })],
      ["patterns", "/patterns/", "#week", async () => {}],
      ["routes", "/patterns/", "#routes", async () => {}],
    ].map(async ([name, path, section, act]) => {
      const page = await open(path, 1280, 800, frame);
      const cut = async () => {
        await page.$eval(section, (e) => { e.classList.add("shot"); scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: "instant" }); });
        await page.waitForTimeout(900);
      };
      await cut();
      await act(page);
      await cut(); // charts further up that drew late have moved the section
      await page.screenshot({ path: join(TMP, `${name}.png`) });
      await page.close();
      ffmpeg("-i", join(TMP, `${name}.png`), "-vf", "scale=1600:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "86", join(OUT, `shot-${name}.webp`));
    }));
  },

  // One day on the map, hour by hour. The clock is ours, so every frame is even.
  async preview() {
    const page = await open("/", 1440, 900, "", { deviceScaleFactor: 1, reducedMotion: "no-preference" });
    await goTo(page, "2025-05-08", 0);
    await page.waitForTimeout(800);
    await page.clock.install();
    const frames = 5, dir = join(TMP, "day");
    mkdirSync(dir);
    let n = 0;
    for (let hour = 0; hour < 24; hour++) {
      await setHour(page, hour);
      for (let k = 0; k < frames; k++) {
        await page.clock.runFor(110);
        await page.screenshot({ path: join(dir, `${String(n++).padStart(3, "0")}.png`) });
      }
    }
    await page.close();
    ffmpeg("-framerate", "12", "-i", join(dir, "%03d.png"), "-vf", "scale=1080:-2:flags=lanczos", "-c:v", "libwebp_anim", "-quality", "58", "-loop", "0", join(OUT, "preview.webp"));
    ffmpeg("-i", join(dir, `${18 * frames + frames - 1}.png`.padStart(7, "0")), "-vf", "scale=1080:-2:flags=lanczos", "-c:v", "libwebp", "-quality", "86", join(OUT, "preview-still.webp"));
  },

  // Strips between sections. The road is data: four checkers an hour, midnight to midnight, stronger for more pickups.
  strips() {
    const week = json("eda").hour_by_weekday, max = Math.max(...week.flat());
    const stops = { mon: "midtown", tue: "bridge", wed: "brownstones", thu: "timesSquare", fri: "park", sat: "eastVillage", sun: "airport" };
    Object.entries(stops).forEach(([day, place], d) => writeFileSync(join(OUT, `strip-${day}.svg`), strip(place, week[d], max, 40 + d)));
    // XGBoost has no public logo, so the table of tools borrows the sign of the Model page.
    writeFileSync(join(OUT, "xgboost.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 20 20" fill="none" stroke="#C48600" stroke-width="2.4" stroke-linecap="round">${ICONS.model}</svg>\n`);
  },
};

const only = process.argv.slice(2);
for (const name of only) if (!parts[name]) throw new Error(`unknown part "${name}": use ${Object.keys(parts).join(" | ")}`);
try {
  // Parts share nothing but the browser, so they run side by side.
  await Promise.all(Object.entries(parts).filter(([name]) => !only.length || only.includes(name)).map(async ([name, run]) => { await run(); console.log("built", name); }));
} finally { await browser.close(); }
