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
<path d="M-20 318 Q 120 262 260 300 T 520 292 T 780 286 T 1000 300 L 1000 340 L -20 340 Z" fill="#bcdcc9"/>
<path d="M-20 330 L 1000 330 L 1000 600 L -20 600 Z" fill="#9ccb88"/>
<path d="M-20 400 L 1000 392 L 1000 600 L -20 600 Z" fill="#88bb7c"/>
<ellipse cx="60" cy="318" rx="16" ry="18.4" fill="#5f9a67"/><ellipse cx="150" cy="312" rx="20" ry="23.0" fill="#5f9a67"/><ellipse cx="250" cy="320" rx="15" ry="17.25" fill="#5f9a67"/><ellipse cx="330" cy="308" rx="22" ry="25.299999999999997" fill="#5f9a67"/><ellipse cx="470" cy="312" rx="18" ry="20.7" fill="#5f9a67"/><ellipse cx="700" cy="306" rx="20" ry="23.0" fill="#5f9a67"/><ellipse cx="790" cy="310" rx="26" ry="29.9" fill="#5f9a67"/><ellipse cx="880" cy="312" rx="22" ry="25.299999999999997" fill="#5f9a67"/><ellipse cx="940" cy="318" rx="30" ry="34.5" fill="#5f9a67"/>
<path d="M-20 318.0 L0 320.0 L20 322.0 L40 324.1 L60 326.0 L80 328.0 L100 329.9 L120 331.8 L140 333.7 L160 335.5 L180 337.2 L200 338.9 L220 340.6 L240 342.1 L260 343.6 L280 345.1 L300 346.4 L320 347.7 L340 348.9 L360 350.0 L380 351.0 L400 351.9 L420 352.8 L440 353.6 L460 354.3 L480 354.9 L500 355.4 L520 355.9 L540 356.3 L560 356.6 L580 356.9 L600 357.1 L620 357.2 L640 357.3 L660 357.3 L680 357.3 L700 357.3 L720 357.2 L740 357.1 L760 357.0 L780 356.9 L800 356.8 L820 356.7 L840 356.5 L860 356.4 L880 356.3 L900 356.3 L920 356.3 L940 356.3 L960 356.3 L980 356.4 L1000 356.6 L1020 356.8 L1020 592.8 L1000 589.1 L980 585.4 L960 581.8 L940 578.3 L920 574.8 L900 571.3 L880 567.8 L860 564.4 L840 561.0 L820 557.7 L800 554.3 L780 550.9 L760 547.5 L740 544.1 L720 540.7 L700 537.3 L680 533.8 L660 530.3 L640 526.8 L620 523.2 L600 519.6 L580 515.9 L560 512.1 L540 508.3 L520 504.4 L500 500.4 L480 496.4 L460 492.3 L440 488.1 L420 483.8 L400 479.4 L380 475.0 L360 470.5 L340 465.9 L320 461.2 L300 456.4 L280 451.6 L260 446.6 L240 441.6 L220 436.6 L200 431.4 L180 426.2 L160 421.0 L140 415.7 L120 410.3 L100 404.9 L80 399.5 L60 394.0 L40 388.6 L20 383.0 L0 377.5 L-20 372.0 Z" fill="#5b616a"/>
<path d="M-20 321.8 L0 324.1 L20 326.3 L40 328.6 L60 330.8 L80 333.0 L100 335.2 L120 337.3 L140 339.4 L160 341.5 L180 343.5 L200 345.4 L220 347.3 L240 349.1 L260 350.8 L280 352.5 L300 354.1 L320 355.6 L340 357.0 L360 358.4 L380 359.7 L400 360.9 L420 362.0 L440 363.0 L460 363.9 L480 364.8 L500 365.6 L520 366.3 L540 366.9 L560 367.5 L580 368.0 L600 368.4 L620 368.8 L640 369.2 L660 369.4 L680 369.7 L700 369.9 L720 370.1 L740 370.2 L760 370.4 L780 370.5 L800 370.6 L820 370.7 L840 370.9 L860 371.0 L880 371.2 L900 371.3 L920 371.6 L940 371.8 L960 372.1 L980 372.5 L1000 372.9 L1020 373.3" fill="none" stroke="#f4f1e6" stroke-width="4" opacity=".85"/>
<path d="M-20 368.2 L0 373.5 L20 378.8 L40 384.0 L60 389.3 L80 394.5 L100 399.7 L120 404.8 L140 409.9 L160 415.0 L180 420.0 L200 425.0 L220 429.8 L240 434.7 L260 439.4 L280 444.1 L300 448.7 L320 453.2 L340 457.7 L360 462.0 L380 466.3 L400 470.5 L420 474.6 L440 478.7 L460 482.6 L480 486.5 L500 490.3 L520 494.0 L540 497.6 L560 501.2 L580 504.7 L600 508.2 L620 511.6 L640 514.9 L660 518.2 L680 521.5 L700 524.7 L720 527.9 L740 531.0 L760 534.2 L780 537.3 L800 540.5 L820 543.6 L840 546.7 L860 549.9 L880 553.0 L900 556.2 L920 559.5 L940 562.7 L960 566.0 L980 569.4 L1000 572.8 L1020 576.3" fill="none" stroke="#f4f1e6" stroke-width="5" opacity=".85"/>
<path d="M-20 342.9 L35 353.3 L35 357.4 L-20 347.1 Z" fill="#f4f1e6"/><path d="M83 362.1 L145 373.3 L145 378.0 L83 366.7 Z" fill="#f4f1e6"/><path d="M200 382.6 L270 394.1 L270 399.4 L200 387.9 Z" fill="#f4f1e6"/><path d="M332 403.2 L411 414.1 L411 420.1 L332 409.2 Z" fill="#f4f1e6"/><path d="M480 422.3 L569 431.9 L569 438.7 L480 429.1 Z" fill="#f4f1e6"/><path d="M648 438.9 L748 447.5 L748 455.1 L648 446.6 Z" fill="#f4f1e6"/><path d="M837 454.2 L950 463.8 L950 472.5 L837 462.8 Z" fill="#f4f1e6"/>
<ellipse cx="610" cy="454" rx="250" ry="14" fill="rgba(20,24,30,.4)"/>
</svg>`;
// 3 · Prospekt-Stil: Einsteigen, zurücklehnen
posts.push({
  name: "r7-km-3-einsteigen",
  html: page(
    `body{background:#fffdf7;color:${LEDER}}
.fl{position:absolute;left:-140px;top:440px;width:960px;height:560px;background:${HIMMEL};border-radius:46% 54% 40% 60%/55% 45% 58% 42%;overflow:hidden}
.k{position:absolute;left:72px;top:72px;font-family:Roboto;font-weight:700;font-size:38px;letter-spacing:.12em;color:${RUST}}
h1{position:absolute;left:72px;top:126px;font-family:'Alfa Slab One';font-weight:400;font-size:124px;line-height:1.02}
h1 span{color:${RUST}}
.bus{position:absolute;left:150px;top:565px;width:900px;height:353px;background:url(${bus}) 50% 50%/contain no-repeat}
.s1{position:absolute;left:72px;right:72px;top:1070px;font-family:Roboto;font-weight:700;font-size:54px;line-height:1.2}
.s2{position:absolute;left:72px;right:72px;top:1225px;font-family:Roboto;font-weight:500;font-size:46px;line-height:1.25;color:#5b4637}`,
    `<div class="fl">${SCENE}</div><div class="k">KARL-MAY-SPIELE BAD SEGEBERG 2027</div><h1>Einsteigen.<br><span>Zurücklehnen.</span></h1><div class="bus"></div>
<div class="s1">Busreise ab Erfurt, ohne eigene Anreiseplanung</div><div class="s2">Weitere Zustiege an der Strecke möglich</div>`,
  ),
});

await render(posts, process.argv[2] || join(dir, "export"));
