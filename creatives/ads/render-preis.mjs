// Meta-Ads-Creatives mit Preis (4:5, 1080x1350) im bewährten Ads-Stil des Kunden:
// Foto randlos, kräftiger Titel oben mit dunkler Kontur (2. Zeile in Akzentfarbe), Unterzeile,
// unten dunkle Preis-Pille „ab X € · inkl. …“. Kein Button im Bild.
// Preise laut Landingpages (30.11.2026). Aufruf: node creatives/ads/render-preis.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, RAINBOW_CSS, LOGO } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const img = imgFrom(join(dir, "..", "organisch", "src"));

const _STYLES_OLD = {
  spartacus: { font: "Montserrat", weight: 900, stroke: "#14213d", accent: "#ffffff", size: 92 },
  schlager: { font: "Fredoka", weight: 700, stroke: "#1b1640", accent: "#e8508f" },
  danzig: { font: "Fredoka", weight: 700, stroke: "#17121f", accent: "#f2c879" },
  karlmay: { font: "Alfa Slab One", weight: 400, stroke: "#2b1a12", accent: "#f2b632" },
};

// Jede Kampagne mit eigenem Look (Schrift, Farben, Preis-Element) – gleicher Grundaufbau:
// Foto randlos, Titel oben, Preis unten.
let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const rough = (n = 28) =>
  `polygon(${Array.from({ length: n * 2 }, (_, k) => {
    const a = (Math.PI * k) / n, r = k % 2 ? 43 + rnd() * 3 : 50;
    return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;

const LOOKS = {
  // Spartacus: zurückhaltend & hochwertig – Montserrat, weiß mit weichem Schatten (wie die Bestands-Ads),
  // feine Regenbogen-Haarlinie, kleiner Preis-Block. Keine Boxen/Etiketten.
  spartacus: ({ l1, l2, sub, price, incl, outline }) => `
<style>.t{position:absolute;left:72px;right:72px;top:80px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.55),0 2px 20px rgba(0,0,0,.5)}
.t .k{font-weight:700;font-size:30px;letter-spacing:.28em}
.t .hl{width:120px;height:5px;border-radius:3px;background:${RAINBOW_CSS};margin:20px 0 24px}
.t h1{font-weight:800;font-size:92px;line-height:1.02;letter-spacing:-.02em}
.t .sub{font-weight:700;font-size:34px;margin-top:20px}
.pr{position:absolute;left:72px;bottom:80px;background:rgba(255,255,255,.94);color:#14213d;border-radius:18px;padding:20px 30px;display:flex;align-items:baseline;gap:12px;white-space:nowrap}
.pr small{font-weight:600;font-size:28px}.pr b{font-weight:800;font-size:52px;letter-spacing:-.01em}
${outline ? `.t h1,.t .sub,.t .k{-webkit-text-stroke:${outline}px #14213d;paint-order:stroke fill;text-shadow:none}.t .sub,.t .k{-webkit-text-stroke-width:8px}` : ""}</style>
<div class="t"><div class="k">SPARTACUS GAY CRUISE 2027</div><div class="hl"></div><h1>${l1}<br>${l2}</h1><div class="sub">${sub}</div></div>
<div class="pr"><small>ab</small><b>${price}</b><small>p. P. · inkl. ${incl}</small></div>`,

  // Schlager: Fredoka rund & fröhlich, weiß mit Navy-Kontur, Pink-Akzent, Preis als pinker Kreis-Sticker
  schlager: ({ l1, l2, sub, price, incl, size = 116 }) => `
<style>.t{position:absolute;left:40px;right:40px;top:60px;text-align:center}
.o{font-family:Fredoka;font-weight:700;color:#fff;-webkit-text-stroke:16px #1b1640;paint-order:stroke fill;line-height:1.02}
.t .a{font-size:${size}px}.t .b{font-size:${size}px;color:#ff5fa2}.t .sub{font-size:58px;-webkit-text-stroke-width:12px;margin-top:34px}
.st{position:absolute;right:56px;bottom:64px;width:300px;height:300px;border-radius:50%;background:#ff5fa2;border:10px solid #fff;color:#fff;transform:rotate(-8deg);
  display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Fredoka;font-weight:700;text-align:center;line-height:1}
.st small{font-size:38px}.st b{font-size:78px;margin:4px 0}.st i{font-style:normal;font-family:Montserrat;font-size:24px;font-weight:700}</style>
<div class="t"><div class="o a">${l1}</div><div class="o b">${l2}</div><div class="o sub">${sub}</div></div>
<div class="st"><small>ab</small><b>${price}</b><i>inkl. ${incl}</i></div>
<div style="position:absolute;left:22px;bottom:40px;transform:rotate(-90deg);transform-origin:left bottom;color:#fff;font-weight:700;font-size:24px;-webkit-text-stroke:5px rgba(0,0,0,.55);paint-order:stroke fill;white-space:nowrap">© Philipp Kumbier</div>`,

  // Karl May: Western – Alfa Slab auf Leder-Band oben, Rost-Akzent, Preis als gezackter Stern
  karlmay: ({ l1, l2, sub, price, incl }) => `
<style>.band{position:absolute;left:0;right:0;top:0;background:#2b1a12;color:#f6ead2;text-align:center;padding:52px 50px 46px;border-bottom:8px solid #c8532a}
.band .k{font-weight:800;font-size:28px;letter-spacing:.22em;color:#f2b632}
.band h1{font-family:'Alfa Slab One';font-weight:400;font-size:94px;line-height:1.05;margin-top:10px}
.band h1 span{color:#f2b632}
.band .sub{font-family:Roboto;font-weight:700;font-size:36px;margin-top:14px;color:#fff}
.star{position:absolute;right:50px;bottom:56px;width:300px;height:300px;background:#c8532a;clip-path:${rough()};transform:rotate(10deg);color:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1}
.star small{font-family:Roboto;font-weight:700;font-size:30px}.star b{font-family:'Alfa Slab One';font-weight:400;font-size:80px;margin:4px 0}
.star i{font-style:normal;font-family:Roboto;font-weight:700;font-size:24px;max-width:190px;line-height:1.15}</style>
<div class="band"><div class="k">★ KARL-MAY-SPIELE BAD SEGEBERG 2027 ★</div><h1>${l1}<br><span>${l2}</span></h1><div class="sub">${sub}</div></div>
<div class="star"><small>nur</small><b>${price}</b><i>p. P. inkl. ${incl}</i></div>`,

  // Danzig: elegant – DM Serif Display, Nachtblau & Champagner, Preis als goldenes Siegel mit Ring
  danzig: ({ l1, l2, sub, price, incl }) => `
<style>.top{position:absolute;left:0;right:0;top:0;background:#17121f;color:#fbf3e6;text-align:center;padding:54px 50px 44px}
.top .k{font-weight:700;font-size:28px;letter-spacing:.3em;color:#e8c98a}
.top h1{font-family:'DM Serif Display';font-weight:400;font-size:108px;line-height:.98;margin-top:14px}
.top h1 span{color:#e8c98a}
.top .sub{font-weight:600;font-size:32px;margin-top:16px;opacity:.9}
.seal{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);width:300px;height:300px;border-radius:50%;background:#e8c98a;color:#17121f;
  box-shadow:0 0 0 8px #17121f,0 0 0 11px #e8c98a;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1}
.seal small{font-weight:700;font-size:28px}.seal b{font-family:'DM Serif Display';font-weight:400;font-size:96px;margin:2px 0}.seal i{font-style:normal;font-weight:700;font-size:22px}</style>
<div class="top"><div class="k">✦ SILVESTER 2026/27 ✦</div><h1>${l1}<br><span>${l2}</span></h1><div class="sub">${sub}</div></div>
<div class="seal"><small>ab</small><b>${price}</b><i>p. P. inkl. ${incl}</i></div>`,
};

const ad = ({ name, style, photo, pos, ...t }) => ({
  name,
  html: page(`.ph{position:absolute;inset:0;background:url(${img(photo)}) ${pos}/cover}`, `<div class="ph"></div>${LOOKS[style](t)}`),
});

const posts = [
  ad({ name: "ad-sp-1-sommer-im-oktober", style: "spartacus", photo: "web-spartacus-oasis-pool.jpg", pos: "40% 62%",
    l1: "Dein Sommer", l2: "im Oktober.", sub: "15.–22.10.2027 · Mallorca · Spanien · Marokko", price: "1.349 €", incl: "Vollpension" }),
  ad({ name: "ad-sp-2-zu-zweit", style: "spartacus", photo: "px-zwei-maenner-sunset.jpg", pos: "56% 50%",
    l1: "Sonnenuntergang", l2: "zu zweit.", sub: "Eine Woche Mittelmeer · 15.–22.10.2027", price: "1.349 €", incl: "Vollpension" }),
  ad({ name: "ad-sl-1-stars-live", style: "schlager", photo: "web-sl-250.jpg", pos: "30% 35%",
    l1: "Ihre Stars", l2: "ganz nah!", sub: "Schlager-Seereise 2027", size: 128, price: "1.299 €", incl: "Vollpension" }),
  ad({ name: "ad-sl-2-montenegro", style: "schlager", photo: "web-sl-3.jpg", pos: "55% 60%",
    l1: "Schlager", l2: "& Mittelmeer!", sub: "Italien · Montenegro · Griechenland", price: "1.299 €", incl: "Vollpension" }),
  ad({ name: "ad-km-1-winnetou", style: "karlmay", photo: "web-km-einritt.jpg", pos: "50% 100%",
    l1: "Winnetou", l2: "live erleben!", sub: "Karl-May-Spiele Bad Segeberg 2027", price: "399 €", incl: "Bus, Hotel &amp; Ticket" }),
  ad({ name: "ad-km-2-feuerwerk", style: "karlmay", photo: "web-karlmay-feuerwerk.jpg", pos: "50% 40%",
    l1: "Westernnacht", l2: "mit Feuerwerk!", sub: "Karl-May-Spiele · 18.–20.07.2027", price: "399 €", incl: "Bus, Hotel &amp; Ticket" }),
  ad({ name: "ad-dz-1-anstossen", style: "danzig", photo: "px-anstossen.jpg", pos: "50% 40%",
    l1: "Anstoßen", l2: "bei Danzig", sub: "30.12.–02.01. · Galadinner mit Heiko & Andy", price: "789 €", incl: "Silvestergala" }),
  ad({ name: "ad-dz-2-ostsee", style: "danzig", photo: "web-danzig-feuerwerk.jpg", pos: "50% 50%",
    l1: "Silvester", l2: "an der Ostsee", sub: "Danzig · Galadinner · Open Bar", price: "789 €", incl: "Silvestergala" }),
];

// Schlager-Ticket-Variante (Partydeck, Preis als pinkes Ticket)
const credit = `<div style="position:absolute;left:22px;bottom:40px;transform:rotate(-90deg);transform-origin:left bottom;color:#fff;font-weight:700;font-size:24px;-webkit-text-stroke:5px rgba(0,0,0,.55);paint-order:stroke fill;white-space:nowrap">© Philipp Kumbier</div>`;
posts.push({
  name: "ad-sl-3-schlager-pur-ticket",
  html: page(
    `.ph{position:absolute;inset:0;background:url(${img("web-schlager-deck-party.jpg")}) 45% 65%/cover}
.o{font-family:Fredoka;font-weight:700;color:#fff;-webkit-text-stroke:16px #1b1640;paint-order:stroke fill;line-height:1.02}
.t{position:absolute;left:60px;right:60px;top:64px}
.t .a{font-size:116px}.t .b{font-size:116px;color:#ff5fa2}.t .sub{font-size:58px;-webkit-text-stroke-width:12px;margin-top:34px}
.ticket{position:absolute;left:60px;bottom:72px;display:flex;background:#ff5fa2;color:#fff;border-radius:22px;overflow:hidden;transform:rotate(-3deg);border:6px solid #fff}
.ticket .x{padding:24px 34px;font-family:Fredoka;font-weight:700;line-height:1}
.ticket .x small{display:block;font-size:34px}.ticket .x b{display:block;font-size:96px;margin-top:4px}
.ticket .y{padding:24px 30px;border-left:5px dashed rgba(255,255,255,.75);font-weight:800;font-size:30px;line-height:1.35;display:flex;align-items:center}`,
    `<div class="ph"></div><div class="t"><div class="o a">7 Nächte</div><div class="o b">Schlager pur!</div><div class="o sub">Schlager-Seereise 2027</div></div>
<div class="ticket"><div class="x"><small>ab</small><b>1.299 €</b></div><div class="y">p. P. inkl.<br>Vollpension &amp;<br>Trinkgeldern</div></div>
<img class="logo" src="${LOGO}" style="right:56px;bottom:72px;width:140px;height:140px">${credit}`,
  ),
});

// Spartacus – offene, freundliche Varianten (heller Grund, abgerundete Fotos, Regenbogen sparsam)
const SPN = "#14213d";
posts.push({
  name: "ad-sp-3-mallorca-marokko",
  html: page(
    `body{background:#fff8ef;color:${SPN}}
.ph{position:absolute;left:40px;right:40px;top:40px;height:860px;border-radius:40px;background:url(${img("web-spartacus-schiff-insel.jpg")}) 50% 55%/cover}
.k{position:absolute;left:84px;top:84px;background:#fff;border-radius:40px;padding:12px 26px;font-weight:800;font-size:28px;letter-spacing:.06em}
.k span{background:${RAINBOW_CSS};-webkit-background-clip:text;color:transparent}
.tx{position:absolute;left:72px;right:72px;top:950px}
h1{font-weight:900;font-size:72px;line-height:1.05;letter-spacing:-.02em}
.row{display:flex;justify-content:space-between;align-items:center;margin-top:26px}
.sub{font-weight:600;font-size:32px;line-height:1.35;color:#4a5568}
.p{flex:0 0 auto;padding:5px;border-radius:30px;background:${RAINBOW_CSS}}
.p div{background:#fff;border-radius:26px;padding:14px 26px;text-align:center;line-height:1}
.p small{display:block;font-weight:700;font-size:24px}.p b{display:block;font-weight:900;font-size:56px;margin-top:4px}`,
    `<div class="ph"></div><div class="k">SPARTACUS <span>GAY CRUISE</span> 2027</div>
<div class="tx"><h1>In 8 Tagen von<br>Mallorca nach Marokko.</h1>
<div class="row"><div class="sub">Über Barcelona, Valencia & Marbella<br>15.–22.10.2027 · Vasco da Gama</div><div class="p"><div><small>ab</small><b>1.349 €</b></div></div></div></div>`,
  ),
});
posts.push({
  name: "ad-sp-4-alles-inklusive",
  html: page(
    `.ph{position:absolute;inset:0;background:url(${img("web-sp-lido-pool.jpg")}) 50% 55%/cover}
.card{position:absolute;left:48px;right:48px;bottom:48px;background:#fff;border-radius:40px;padding:44px 48px 46px;color:${SPN}}
.bar{width:140px;height:10px;border-radius:5px;background:${RAINBOW_CSS}}
.k{font-weight:800;font-size:28px;letter-spacing:.14em;margin-top:22px;color:#6b7690}
h1{font-weight:900;font-size:70px;line-height:1.04;letter-spacing:-.02em;margin-top:12px}
.row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:24px}
.sub{font-weight:600;font-size:32px;color:#4a5568;line-height:1.35}
.p{text-align:right;line-height:1}.p small{font-weight:700;font-size:26px}.p b{font-weight:900;font-size:66px;margin-left:8px}`,
    `<div class="ph"></div><div class="card"><div class="bar"></div><div class="k">SPARTACUS GAY CRUISE 2027</div>
<h1>Pool, Shows &amp; Vollpension<br>inklusive.</h1>
<div class="row"><div class="sub">15.–22.10.2027<br>Deutschsprachiger Service</div><div class="p"><small>ab</small><b>1.349 €</b></div></div></div>`,
  ),
});

await render(posts, join(dir, "export"));
