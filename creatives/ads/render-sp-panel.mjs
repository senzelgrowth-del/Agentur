// Spartacus Meta-Ads im bewährten Board-Stil (wie sp1/sp7): großes offizielles Foto oben,
// Regenbogenlinie, weißes Textfeld unten mit Titel (Kernwort im Regenbogen), Unterzeile, Preis-Pille.
// Bewusst ruhige, aussagekräftige Fotos – Anzeige, kein Post. Kein Button im Bild.
// Aufruf: node creatives/ads/render-sp-panel.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, RAINBOW_CSS } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const img = imgFrom(join(dir, "..", "organisch", "src"));

const CSS = `
body{background:#fbfcfd}
.ph{position:absolute;left:0;top:0;width:1080px;height:1010px;object-fit:cover}
.line{position:absolute;left:0;top:1010px;width:1080px;height:8px;background:${RAINBOW_CSS}}
.panel{position:absolute;left:0;top:1018px;width:1080px;height:332px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;text-align:center}
h1{font-weight:800;font-size:86px;line-height:1.02;color:#14213d;letter-spacing:-.01em}
.sub{font-weight:600;font-size:36px;color:#3d4659}
.pill{margin-top:14px;padding:3px;border-radius:999px;background:${RAINBOW_CSS}}
.pill span{display:flex;align-items:baseline;gap:12px;padding:12px 40px;border-radius:999px;
  background:linear-gradient(90deg,#fdecec,#fff6e6,#eef8ee,#eaf1ff,#f3edff);font-weight:600;font-size:28px;color:#3d4659}
.pill b{font-weight:800;font-size:48px;color:#14213d}
`;

const ad = ({ name, photo, pos = "center", title, sub, extra, size = 86 }) => ({
  name,
  html: page(
    CSS,
    `<img class="ph" src="${img(photo)}" style="object-position:${pos}">
<div class="line"></div>
<div class="panel">
  <h1 style="font-size:${size}px">${title}</h1>
  <div class="sub">${sub}</div>
  <div class="pill"><span>ab <b>1.349 €</b> · ${extra}</span></div>
</div>`,
  ),
});

await render(
  [
    ad({
      name: "ad-sp-5-bis-marokko",
      photo: "web-spartacus-schiff-insel.jpg",
      pos: "50% 45%",
      title: `Von Mallorca nach <span class="rb">Marokko</span>`,
      size: 68,
      sub: "15.–22. Oktober 2027 · Spartacus Gay Cruise",
      extra: "inkl. Vollpension",
    }),
    ad({
      name: "ad-sp-6-vollpension",
      photo: "web-sp-lido-pool.jpg",
      pos: "55% 50%",
      title: `<span class="rb">Vollpension</span> inklusive`,
      sub: "8 Tage Mittelmeer · Spartacus Gay Cruise 2027",
      extra: "Vasco da Gama",
    }),
  ],
  join(dir, "export"),
);
