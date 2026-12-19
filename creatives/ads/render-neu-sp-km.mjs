// Neue Meta-Ads (4:5, 1080x1350): Spartacus (Navy-Panel + Regenbogenband) und Karl May (Sand-Panel + Rost-Stern).
// Preise und Termine laut Landingpages (19.12.2026). Aufruf: node creatives/ads/render-neu-sp-km.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, RAINBOW_CSS } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const img = imgFrom(join(dir, "..", "organisch", "src"));

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const rough = (n = 28) =>
  `polygon(${Array.from({ length: n * 2 }, (_, k) => {
    const a = (Math.PI * k) / n, r = k % 2 ? 43 + rnd() * 3 : 50;
    return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;

const NAVY = "#14213d";

const spartacus = {
  name: "ad-sp-7-shows-djs-tea-dances",
  html: page(
    `body{background:${NAVY}}
.ph{position:absolute;left:0;right:0;top:0;height:880px;background:url(${img("sunset-deck.jpg")}) 50% 55%/cover}
.rb{position:absolute;left:0;right:0;top:880px;height:16px;background:${RAINBOW_CSS}}
.k{position:absolute;left:72px;top:944px;font-weight:700;font-size:30px;letter-spacing:.22em;color:#c9d3ea}
h1{position:absolute;left:72px;top:996px;font-weight:900;font-size:88px;line-height:1.04;letter-spacing:-.02em;color:#fff}
.sub{position:absolute;left:72px;bottom:60px;font-weight:700;font-size:36px;color:#fff}
.p{position:absolute;right:64px;top:700px;width:300px;height:300px;border-radius:50%;padding:9px;background:${RAINBOW_CSS}}
.p div{width:100%;height:100%;border-radius:50%;background:#fff;color:${NAVY};display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;text-align:center}
.p small{font-weight:700;font-size:34px}.p b{font-weight:900;font-size:66px;margin:4px 0 6px;letter-spacing:-.02em}.p i{font-style:normal;font-weight:700;font-size:28px}`,
    `<div class="ph"></div><div class="rb"></div>
<div class="k">SPARTACUS GAY CRUISE 2027</div>
<h1>Shows, DJs<br>&amp; Tea Dances.</h1>
<div class="sub">15.–22.10.2027 · ab/bis Palma de Mallorca</div>
<div class="p"><div><small>ab</small><b>1.349 €</b><i>inkl. Vollpension</i></div></div>`,
  ),
};

const karlmay = {
  name: "ad-km-3-zum-7-mal-winnetou",
  html: page(
    `body{background:#f3e2bd}
.ph{position:absolute;left:0;right:0;top:0;height:930px;background:url(${img("web-km-nacht.jpg")}) 50% 72%/cover}
.bd{position:absolute;left:0;right:0;top:930px;height:12px;background:#c8532a}
h1{position:absolute;left:60px;top:978px;font-family:'Alfa Slab One';font-weight:400;font-size:96px;line-height:1.04;color:#2b1a12}
h1 span{color:#c8532a}
.sub{position:absolute;left:60px;bottom:50px;font-family:Roboto;font-weight:700;font-size:36px;line-height:1.3;color:#2b1a12}
.star{position:absolute;right:50px;top:760px;width:300px;height:300px;background:#c8532a;clip-path:${rough()};transform:rotate(10deg);color:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1}
.star small{font-family:Roboto;font-weight:700;font-size:32px}.star b{font-family:'Alfa Slab One';font-weight:400;font-size:84px;margin:4px 0}
.star i{font-style:normal;font-family:Roboto;font-weight:700;font-size:28px;max-width:200px;line-height:1.15}`,
    `<div class="ph"></div><div class="bd"></div>
<h1>Zum 7. Mal<br><span>Winnetou.</span></h1>
<div class="sub">Alexander Klaws live am Kalkberg<br>Bad Segeberg · 7.–9. oder 18.–20. Juli 2027</div>
<div class="star"><small>nur</small><b>399 €</b><i>p. P. inkl. Bus, Hotel &amp; Ticket</i></div>`,
  ),
};

await render([spartacus, karlmay], join(dir, "export"));
