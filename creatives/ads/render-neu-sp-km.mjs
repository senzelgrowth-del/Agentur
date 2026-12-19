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

// Muster der bewährten Ads: Foto randlos, großer Zweizeiler oben, eine Unterzeile, ein Preis. Sonst nichts.
const spartacus = {
  name: "ad-sp-7-shows-djs-tea-dances",
  html: page(
    `.ph{position:absolute;inset:0;background:url(${img("sunset-deck.jpg")}) 50% 60%/cover}
.t{position:absolute;left:60px;right:60px;top:70px;color:#fff;-webkit-text-stroke:14px ${NAVY};paint-order:stroke fill}
.t .h{font-weight:900;font-size:124px;line-height:1.02;letter-spacing:-.025em}
.t .s{font-weight:800;font-size:46px;margin-top:26px;-webkit-text-stroke-width:10px}
.hl{width:150px;height:8px;border-radius:4px;background:${RAINBOW_CSS};margin:26px 0 0}
.pr{position:absolute;left:60px;bottom:70px;background:#fff;color:${NAVY};border-radius:30px;padding:22px 44px;display:flex;align-items:baseline;gap:16px;border:8px solid transparent;background-clip:padding-box;box-shadow:0 0 0 8px #fff}
.pr small{font-weight:800;font-size:44px}.pr b{font-weight:900;font-size:104px;letter-spacing:-.02em}`,
    `<div class="ph"></div>
<div class="t"><div class="h">Shows, DJs<br>&amp; Tea Dances.</div><div class="hl"></div><div class="s">Spartacus Gay Cruise 2027</div></div>
<div class="pr"><small>ab</small><b>1.349 €</b></div>`,
  ),
};

const karlmay = {
  name: "ad-km-3-zum-7-mal-winnetou",
  html: page(
    `.ph{position:absolute;inset:0;background:url(${img("web-km-nacht.jpg")}) 50% 78%/cover}
.band{position:absolute;left:0;right:0;top:0;background:#2b1a12;border-bottom:10px solid #c8532a;padding:50px 60px 44px;text-align:center}
.band h1{font-family:'Alfa Slab One';font-weight:400;font-size:128px;line-height:1.02;color:#f6ead2}
.band h1 span{color:#f2b632}
.band .sub{font-family:Roboto;font-weight:700;font-size:44px;margin-top:20px;color:#fff}
.star{position:absolute;right:50px;bottom:60px;width:350px;height:350px;background:#c8532a;clip-path:${rough()};transform:rotate(10deg);color:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1}
.star small{font-family:Roboto;font-weight:700;font-size:44px}.star b{font-family:'Alfa Slab One';font-weight:400;font-size:84px;margin-top:6px}`,
    `<div class="ph"></div>
<div class="band"><h1>Zum 7. Mal<br><span>Winnetou.</span></h1><div class="sub">Karl-May-Spiele Bad Segeberg 2027</div></div>
<div class="star"><small>nur</small><b>399 €</b></div>`,
  ),
};

await render([spartacus, karlmay], join(dir, "export"));
