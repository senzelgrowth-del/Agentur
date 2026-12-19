// Neue Ads (4:5 und 1:1) im bewährten Kunden-Aufbau (LEARNINGS 2b) und nach den Board-Regeln:
// Foto randlos, kräftiger Zweizeiler oben, eine Unterzeile, EIN Preis mit "ab" und höchstens EINEM Benefit,
// Preis-Bubble in Glas-Optik, kein "p. P.", kein Button. Fotos: Landingpages (Nutzungsrecht vorhanden).
// Aufruf: node creatives/ads/render-ads-v2.mjs [Ausgabeordner]
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { page, imgFrom, RAINBOW_CSS } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(join(execSync("npm root -g").toString().trim(), "playwright"))); }
const img = imgFrom(join(dir, "..", "organisch", "src"));
const NAVY = "#14213d", LEDER = "#2b1a12", RUST = "#c8532a", SENF = "#f2b632";
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const rough = (n = 28) => `polygon(${Array.from({ length: n * 2 }, (_, k) => { const a = (Math.PI * k) / n, r = k % 2 ? 43 + rnd() * 3 : 50; return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`; }).join(",")})`;

const spartacus = (h) => {
  const sq = h === 1080, T = sq ? 100 : 118;
  return page(
    `html,body{height:${h}px}
.ph{position:absolute;inset:0;background:url(${img("web-sp-theater.jpg")}) ${sq ? "62% 50%" : "66% 50%"}/cover}
.t{position:absolute;left:60px;right:60px;top:${sq ? 56 : 70}px;color:#fff;-webkit-text-stroke:14px ${NAVY};paint-order:stroke fill}
.t .h{font-weight:900;font-size:${T}px;line-height:1.03;letter-spacing:-.025em}
.hl{width:150px;height:8px;border-radius:4px;background:${RAINBOW_CSS};margin:${sq ? 26 : 26}px 0 0}
.t .s{font-weight:800;font-size:${sq ? 42 : 46}px;margin-top:${sq ? 28 : 26}px;-webkit-text-stroke-width:10px}
.gl{position:absolute;left:72px;bottom:72px;padding:20px 44px 24px;border-radius:46px;background:rgba(20,33,61,.58);backdrop-filter:blur(10px);border:5px solid rgba(255,255,255,.92);color:#fff;text-align:center;line-height:1}
.gl .r{display:flex;align-items:baseline;justify-content:center;gap:14px}.gl small{font-weight:800;font-size:44px}.gl b{font-weight:900;font-size:${sq ? 92 : 104}px;letter-spacing:-.02em}
.gl i{display:block;font-style:normal;font-weight:700;font-size:34px;margin-top:10px}`,
    `<div class="ph"></div><div class="t"><div class="h">Shows, DJs<br>&amp; Tea Dances.</div><div class="hl"></div><div class="s">Spartacus Gay Cruise 2027</div></div>
<div class="gl"><div class="r"><small>ab</small><b>1.349 €</b></div><i>inkl. Vollpension</i></div>`,
  );
};

const karlmay = (h) => {
  const sq = h === 1080, T = sq ? 104 : 124;
  return page(
    `html,body{height:${h}px}
.ph{position:absolute;inset:0;background:url(${img("web-km-nacht.jpg")}) 50% ${sq ? "74%" : "78%"}/cover}
.band{position:absolute;left:0;right:0;top:0;background:${LEDER};border-bottom:10px solid ${RUST};padding:${sq ? 38 : 50}px 60px ${sq ? 34 : 44}px;text-align:center}
.band h1{font-family:'Alfa Slab One';font-weight:400;font-size:${T}px;line-height:1.02;color:#f6ead2}
.band h1 span{color:${SENF}}
.band .sub{font-family:Roboto;font-weight:700;font-size:${sq ? 40 : 44}px;margin-top:${sq ? 14 : 20}px;color:#fff}
.star{position:absolute;right:48px;bottom:56px;width:${sq ? 320 : 350}px;height:${sq ? 320 : 350}px;background:${RUST};clip-path:${rough()};transform:rotate(10deg);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1}
.star small{font-family:Roboto;font-weight:700;font-size:42px}.star b{font-family:'Alfa Slab One';font-weight:400;font-size:${sq ? 80 : 88}px;margin:6px 0 8px}
.star i{font-style:normal;font-family:Roboto;font-weight:700;font-size:30px}
.cr{position:absolute;right:14px;bottom:${sq ? 420 : 470}px;writing-mode:vertical-rl;transform:rotate(180deg);font-family:Roboto;font-weight:500;font-size:22px;color:rgba(255,255,255,.8);white-space:nowrap}`,
    `<div class="ph"></div><div class="band"><h1>Zum 7. Mal<br><span>Winnetou.</span></h1><div class="sub">Karl-May-Spiele Bad Segeberg 2027</div></div>
<div class="star"><small>ab</small><b>399 €</b><i>inkl. Eintritt</i></div><div class="cr">© Robin Schart</div>`,
  );
};

const jobs = [["ad-sp-8-shows-4x5", spartacus(1350)], ["ad-sp-8-shows-1x1", spartacus(1080)], ["ad-km-4-winnetou-4x5", karlmay(1350)], ["ad-km-4-winnetou-1x1", karlmay(1080)]];
const out = process.argv[2] || join(dir, "export"); mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, html] of jobs) {
  const p = await browser.newPage({ viewport: { width: 1080, height: name.endsWith("1x1") ? 1080 : 1350 } });
  await p.setContent(html, { waitUntil: "load" }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(out, name + ".png"), clip: { x: 0, y: 0, width: 1080, height: name.endsWith("1x1") ? 1080 : 1350 } });
  await p.close(); console.log("✓", name);
}
await browser.close();
