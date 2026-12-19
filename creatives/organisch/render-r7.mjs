// Runde 7: 3 weitere Karl-May-Posts (4:5), Sie-Ansprache, ohne Preis im Bild (Regel Content-Plan).
// Fakten nur laut Landingpage (19.12.2026): "Wo die Herzen wilder schlagen.", Busreise ab/bis Erfurt,
// 2 Übernachtungen Good Morning Hotel Bad Oldesloe mit Halbpension (Frühstück + Abendessen), Eintritt inklusive,
// Bus ohne eigene Anreiseplanung, weitere Zustiege entlang der Strecke möglich.
// Aufruf: node creatives/organisch/render-r7.mjs [Ausgabeordner]  (Standard: export)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, THEMES } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const img = imgFrom(join(dir, "src"));
const bus = `data:image/png;base64,${readFileSync(join(dir, "src", "web-starshine-bus.png")).toString("base64")}`;
const { karlmay: KM } = THEMES;
const RUST = "#c8532a", SENF = "#f2b632", TUERKIS = "#2a9d8f", HIMMEL = "#7cc4e8", LEDER = "#2b1a12";
const posts = [];

// 1 · Diagonal: Foto schräg angeschnitten, Rost-Fläche, Gefühl statt Info
posts.push({
  name: "r7-km-1-held-der-kindheit",
  html: page(
    `body{background:${RUST}}
.ph{position:absolute;left:0;right:0;top:0;height:800px;background:url(${img("reiter-buehne.jpg")}) 50% 100%/cover;clip-path:polygon(0 0,100% 0,100% 84%,0 100%)}
.st{position:absolute;left:0;right:0;top:700px;height:22px;background:${SENF};transform:skewY(-8.4deg);transform-origin:left top}
.k{position:absolute;left:64px;top:884px;font-family:Roboto;font-weight:700;font-size:38px;letter-spacing:.12em;color:${SENF}}
h1{position:absolute;left:64px;top:980px;font-family:'Alfa Slab One';font-weight:400;font-size:112px;line-height:1.02;color:#fff7e6;transform:rotate(-2deg);transform-origin:left top}
h1 span{color:${SENF}}`,
    `<div class="ph"></div><div class="st"></div><div class="k">KARL-MAY-SPIELE BAD SEGEBERG 2027</div><h1>Der Held Ihrer<br>Kindheit. <span>Live.</span></h1>`,
  ),
});

// 2 · Prospekt-Stil auf Weiß: Das ist drin
const items = ["Busreise ab/bis Erfurt", "2 Nächte in Bad Oldesloe", "Halbpension", "Eintritt zu den Karl-May-Spielen"];
posts.push({
  name: "r7-km-2-das-ist-drin",
  html: page(
    `body{background:#fffdf7;color:${LEDER}}
.fl{position:absolute;right:-120px;top:170px;width:560px;height:430px;background:${SENF};border-radius:58% 42% 55% 45%/48% 58% 42% 52%;transform:rotate(14deg)}
.k{position:absolute;left:72px;top:72px;font-family:Roboto;font-weight:700;font-size:38px;letter-spacing:.12em;color:${RUST}}
h1{position:absolute;left:72px;top:126px;font-family:'Alfa Slab One';font-weight:400;font-size:118px;line-height:1.02}
.bus{position:absolute;right:10px;top:290px;width:720px;height:282px;background:url(${bus}) 50% 50%/contain no-repeat;transform:rotate(-2deg)}
ul{position:absolute;left:72px;right:60px;top:660px;list-style:none}
li{display:flex;align-items:center;gap:30px;font-family:Roboto;font-weight:700;font-size:56px;line-height:1.15;margin-bottom:62px}
li i{flex:0 0 88px;height:88px;border-radius:50%;background:${TUERKIS};position:relative;transform:rotate(-6deg)}
li i:after{content:"";position:absolute;left:30px;top:14px;width:26px;height:46px;border:solid #fff;border-width:0 12px 12px 0;transform:rotate(42deg)}`,
    `<div class="fl"></div><div class="k">KARL-MAY-SPIELE BAD SEGEBERG 2027</div><h1>Das ist<br>drin.</h1><div class="bus"></div>
<ul>${items.map((t) => `<li><i></i><span>${t}</span></li>`).join("")}</ul>`,
  ),
});

const SCENE = `<svg viewBox="0 0 960 560" width="960" height="560" style="position:absolute;left:0;top:0">
<circle cx="760" cy="120" r="54" fill="${SENF}"/>
<path d="M-20 400 Q 160 250 380 360 T 760 330 T 1000 300 L 1000 600 L -20 600 Z" fill="#8cc97a"/>
<path d="M-20 450 Q 240 330 520 420 T 1000 390 L 1000 600 L -20 600 Z" fill="#6db36a"/>
<g fill="#4e9a55"><circle cx="110" cy="340" r="34"/><circle cx="860" cy="330" r="30"/><circle cx="930" cy="352" r="24"/></g>
<g fill="#7a5238"><rect x="106" y="360" width="8" height="26"/><rect x="857" y="350" width="7" height="22"/><rect x="927" y="370" width="6" height="18"/></g>
<path d="M-20 470 Q 300 395 600 440 T 1000 430 L 1000 560 Q 600 520 300 540 T -20 560 Z" fill="#555a62"/>
<path d="M-20 515 Q 300 455 600 490 T 1000 478" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="46 34"/>
</svg>`;
// 3 · Prospekt-Stil: Einsteigen, zurücklehnen
posts.push({
  name: "r7-km-3-einsteigen",
  html: page(
    `body{background:#fffdf7;color:${LEDER}}
.fl{position:absolute;left:-140px;top:440px;width:960px;height:560px;background:${HIMMEL};border-radius:46% 54% 40% 60%/55% 45% 58% 42%;transform:rotate(-8deg);overflow:hidden}
.k{position:absolute;left:72px;top:72px;font-family:Roboto;font-weight:700;font-size:38px;letter-spacing:.12em;color:${RUST}}
h1{position:absolute;left:72px;top:126px;font-family:'Alfa Slab One';font-weight:400;font-size:124px;line-height:1.02}
h1 span{color:${RUST}}
.bus{position:absolute;left:150px;top:565px;width:900px;height:353px;background:url(${bus}) 50% 50%/contain no-repeat;transform:rotate(-3deg)}
.s1{position:absolute;left:72px;right:72px;top:1070px;font-family:Roboto;font-weight:700;font-size:54px;line-height:1.2}
.s2{position:absolute;left:72px;right:72px;top:1225px;font-family:Roboto;font-weight:500;font-size:46px;line-height:1.25;color:#5b4637}`,
    `<div class="fl">${SCENE}</div><div class="k">KARL-MAY-SPIELE BAD SEGEBERG 2027</div><h1>Einsteigen.<br><span>Zurücklehnen.</span></h1><div class="bus"></div>
<div class="s1">Busreise ab Erfurt, ohne eigene Anreiseplanung</div><div class="s2">Weitere Zustiege an der Strecke möglich</div>`,
  ),
});

await render(posts, process.argv[2] || join(dir, "export"));
