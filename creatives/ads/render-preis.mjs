// Meta-Ads-Creatives mit Preis (4:5, 1080x1350) im bewährten Ads-Stil des Kunden:
// Foto randlos, kräftiger Titel oben mit dunkler Kontur (2. Zeile in Akzentfarbe), Unterzeile,
// unten dunkle Preis-Pille „ab X € · inkl. …“. Kein Button im Bild.
// Preise laut Landingpages (30.11.2026). Aufruf: node creatives/ads/render-preis.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, RAINBOW_CSS } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const img = imgFrom(join(dir, "..", "organisch", "src"));

const STYLES = {
  spartacus: { font: "Montserrat", weight: 900, stroke: "#14213d", accent: "#ffffff", size: 92 },
  schlager: { font: "Fredoka", weight: 700, stroke: "#1b1640", accent: "#e8508f" },
  danzig: { font: "Fredoka", weight: 700, stroke: "#17121f", accent: "#f2c879" },
  karlmay: { font: "Alfa Slab One", weight: 400, stroke: "#2b1a12", accent: "#f2b632" },
};

const ad = ({ name, style, photo, pos, l1, l2, sub, price, incl, accent: acc, size }) => {
  const S = { ...STYLES[style], ...(acc ? { accent: acc } : {}), ...(size ? { size } : {}) };
  const ol = (px, w) => `font-family:'${S.font}';font-weight:${S.weight};color:#fff;-webkit-text-stroke:${w}px ${S.stroke};paint-order:stroke fill;line-height:1.04;font-size:${px}px`;
  const accent = S.accent === "rainbow"
    ? `background:${RAINBOW_CSS};-webkit-background-clip:text;color:transparent;-webkit-text-stroke:0`
    : `color:${S.accent}`;
  return {
    name,
    html: page(
      `.ph{position:absolute;inset:0;background:url(${img(photo)}) ${pos}/cover}
.t{position:absolute;left:40px;right:40px;top:64px;text-align:center}
.l1{${ol(S.size || 112, 16)}}
.l2{${ol(S.size || 112, 16)}}
.l2 span{${accent}}
.sub{${ol(44, 10)};margin-top:16px}
.pill{position:absolute;left:50%;bottom:72px;transform:translateX(-50%);display:flex;align-items:baseline;gap:16px;white-space:nowrap;
  background:rgba(20,22,40,.72);border:3px solid rgba(255,255,255,.85);border-radius:80px;padding:18px 44px;color:#fff;font-weight:700}
.pill small{font-size:32px}.pill b{font-size:64px;font-weight:900;letter-spacing:-.01em}.pill i{font-style:normal;font-size:32px;opacity:.9}`,
      `<div class="ph"></div>${style === "spartacus" ? `<div style="position:absolute;left:0;right:0;bottom:0;height:10px;background:${RAINBOW_CSS}"></div>` : ""}<div class="t"><div class="l1">${l1}</div><div class="l2"><span>${l2}</span></div><div class="sub">${sub}</div></div>
<div class="pill"><small>ab</small><b>${price}</b><i>· inkl. ${incl}</i></div>`,
    ),
  };
};

const posts = [
  ad({ name: "ad-sp-1-sonnenuntergang", style: "spartacus", photo: "sunset-deck.jpg", pos: "55% 60%",
    l1: "Party bei", l2: "Sonnenuntergang!", sub: "Spartacus Gay Cruise · 15.–22.10.2027", price: "1.349 €", incl: "Vollpension" }),
  ad({ name: "ad-sp-2-zu-zweit", style: "spartacus", photo: "px-zwei-maenner-sunset.jpg", pos: "56% 50%",
    l1: "Sonnenuntergang", l2: "zu zweit.", sub: "Spartacus Gay Cruise · Mallorca bis Marokko", price: "1.349 €", incl: "Vollpension" }),
  ad({ name: "ad-sl-1-stars-live", style: "schlager", photo: "web-sl-250.jpg", pos: "30% 35%",
    l1: "Ihre Stars", l2: "ganz nah!", sub: "Schlager-Seereise 2027", size: 134, price: "1.299 €", incl: "Vollpension" }),
  ad({ name: "ad-sl-2-montenegro", style: "schlager", photo: "web-sl-3.jpg", pos: "55% 60%",
    l1: "Schlager", l2: "& Mittelmeer!", sub: "Italien · Montenegro · Griechenland", price: "1.299 €", incl: "Vollpension" }),
  ad({ name: "ad-km-1-winnetou", style: "karlmay", photo: "web-km-einritt.jpg", pos: "50% 100%",
    l1: "Winnetou", l2: "live erleben!", sub: "Karl-May-Spiele Bad Segeberg 2027", price: "399 €", incl: "Bus, Hotel & Ticket" }),
  ad({ name: "ad-km-2-feuerwerk", style: "karlmay", photo: "web-karlmay-feuerwerk.jpg", pos: "50% 40%",
    l1: "Westernnacht", l2: "mit Feuerwerk!", sub: "Karl-May-Spiele · 18.–20.07.2027", price: "399 €", incl: "Bus, Hotel & Ticket" }),
  ad({ name: "ad-dz-1-anstossen", style: "danzig", photo: "px-anstossen.jpg", pos: "50% 40%",
    l1: "Anstoßen", l2: "in Danzig!", accent: "#ffffff", sub: "Silvester 30.12.–02.01. · Heiko & Andy", price: "789 €", incl: "Silvestergala" }),
  ad({ name: "ad-dz-2-ostsee", style: "danzig", photo: "web-danzig-feuerwerk.jpg", pos: "50% 50%",
    l1: "Silvester", l2: "an der Ostsee!", sub: "Danzig · Galadinner · Open Bar", price: "789 €", incl: "Silvestergala" }),
];

await render(posts, join(dir, "export"));
