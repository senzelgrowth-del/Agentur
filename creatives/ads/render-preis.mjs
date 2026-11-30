// Meta-Ads-Creatives mit Preis (4:5, 1080x1350), ohne CTA im Bild – CTA kommt über den Meta-Button – je 2 pro aktiver Kampagne.
// Preise laut Landingpages (Stand 30.11.2026): Spartacus ab 1.349 € (Innenkabine Kat. 2, regulär),
// Schlager ab 1.299 € (Innenkabine I1, Regular), Karl May 399 €, Danzig ab 789 € (DZ).
// Regeln: creatives/brand/LEARNINGS.md · Aufruf: node creatives/ads/render-preis.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom, rainbowRule, RAINBOW_CSS, THEMES, LOGO } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const SRC = join(dir, "..", "organisch", "src");
const img = imgFrom(SRC);
const png = (f) => `data:image/png;base64,${readFileSync(join(SRC, f)).toString("base64")}`;
const { spartacus: SP, schlager: SL, danzig: DZ } = THEMES;
const logo = (css, size = 120) => `<img class="logo" src="${LOGO}" style="${css};width:${size}px;height:${size}px">`;
const outline = (px, stroke = 14) =>
  `font-family:Fredoka;font-weight:700;color:#fff;-webkit-text-stroke:${stroke}px ${SL.ink};paint-order:stroke fill;line-height:1.02;font-size:${px}px`;

// Karl-May-Prospektstil (siehe organisch/render-r6.mjs)
const C = { rust: "#c8532a", mustard: "#f2b632", teal: "#2a9d8f", sky: "#7cc4e8", ink: "#2b1a12" };
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const blob = (n = 28, j = 0.08) =>
  `polygon(${Array.from({ length: n }, (_, k) => {
    const a = (2 * Math.PI * k) / n, r = 0.5 - j / 2 + rnd() * j;
    return `${(50 + r * 100 * Math.cos(a)).toFixed(1)}% ${(50 + r * 100 * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;
const rough = (n = 30) =>
  `polygon(${Array.from({ length: n * 2 }, (_, k) => {
    const a = (Math.PI * k) / n, r = k % 2 ? 44 + rnd() * 3 : 50;
    return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;
const spark = (css, col, size = 52) => `<span style="position:absolute;${css};color:${col};font-size:${size}px;line-height:1">★</span>`;

// Handlungsaufruf im Bild (passend zum Meta-Button „Nachricht senden“ / „Mehr dazu“)
const cta = () => ""; const _ctaOld = (css, bg, fg, font = "Montserrat") =>
  `<div style="position:absolute;${css};background:${bg};color:${fg};font-family:${font};font-weight:800;font-size:36px;padding:20px 40px;border-radius:60px;white-space:nowrap">Jetzt anfragen →</div>`;

const posts = [];
const add = (name, css, body) => posts.push({ name, html: page(css, body) });

// ================= SPARTACUS =================
// A · Preis im Mittelpunkt: eine Woche Mittelmeer
add(
  "ad-sp-1-eine-woche-ab-1349",
  `body{background:#fff;color:${SP.ink};text-align:center}
.ph{position:absolute;left:0;right:0;top:0;height:760px;background:url(${img("web-spartacus-schiff-insel.jpg")}) 50% 60%/cover}
.k{position:absolute;left:0;right:0;top:806px;font-weight:800;font-size:34px;letter-spacing:.1em}
.ab{position:absolute;left:0;right:0;top:858px;font-weight:700;font-size:44px;color:${SP.sub}}
.p{position:absolute;left:0;right:0;top:900px;font-weight:900;font-size:200px;line-height:1;letter-spacing:-.04em}
.s{position:absolute;left:60px;right:60px;top:1118px;font-weight:700;font-size:36px;color:${SP.sub};line-height:1.35}`,
  `<div class="ph"></div>${rainbowRule("position:absolute;left:0;right:0;top:760px;height:10px")}
<div class="k">SPARTACUS GAY CRUISE 2027</div><div class="ab">8 Tage Mittelmeer ab</div><div class="p"><span class="rb">1.349 €</span></div>
<div class="s">p. P. inkl. Vollpension, Shows &amp; Partys<br>15.–22.10.2027 · ab Palma de Mallorca</div>
${logo("right:48px;top:48px")}${cta("left:50%;top:660px;transform:translateX(-50%)", SP.ink, "#fff")}`,
);

// B · Route als Pfad über dem Partydeck, Preis als Regenbogen-Ring
const stops = ["Palma", "Barcelona", "Valencia", "Alicante", "Marbella", "Tanger"];
add(
  "ad-sp-2-route-preis",
  `.ph{position:absolute;inset:0;background:url(${img("sunset-deck.jpg")}) 55% 50%/cover}
.h{position:absolute;left:60px;right:60px;top:64px;color:#fff}
.h .k{font-weight:800;font-size:32px;letter-spacing:.12em}
.h h1{font-weight:900;font-size:96px;line-height:1;letter-spacing:-.02em;margin-top:12px}
.ring{position:absolute;right:56px;top:330px;width:330px;height:330px;border-radius:50%;padding:12px;background:conic-gradient(#e53b3b,#f28c28,#f7d23e,#3cb371,#3b82f6,#8b5cf6,#e53b3b);transform:rotate(-6deg)}
.ring div{width:100%;height:100%;border-radius:50%;background:#fff;color:${SP.ink};display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;font-size:32px;line-height:1.1}
.ring b{font-weight:900;font-size:68px;letter-spacing:-.03em;white-space:nowrap}
.card{position:absolute;left:48px;right:48px;bottom:48px;background:${SP.ink};color:#fff;border-radius:28px;padding:38px 44px 42px}
.path{display:flex;flex-wrap:wrap;gap:10px 0;align-items:center;font-weight:800;font-size:38px}
.path i{font-style:normal;color:#9fb0d0;margin:0 14px}
.d{font-weight:700;font-size:34px;color:#c9d4ea;margin-top:20px}`,
  `<div class="ph"></div><div class="h"><div class="k">SPARTACUS GAY CRUISE 2027</div><h1>Mallorca.<br>Spanien.<br>Marokko.</h1></div>
<div class="ring"><div>ab<b>1.349 €</b>p. P.</div></div>
${cta("left:48px;bottom:330px", "#fff", SP.ink)}<div class="card"><div class="path">${stops.map((s, i) => `${i ? "<i>→</i>" : ""}${s}`).join("")}</div>
<div class="d">15.–22.10.2027 · Vasco da Gama · Vollpension inklusive</div></div>`,
);

// ================= SCHLAGER =================
// A · Party-Deck, Preis als pinkes Ticket
add(
  "ad-sl-1-schlager-pur-ticket",
  `.ph{position:absolute;inset:0;background:url(${img("web-schlager-deck-party.jpg")}) 45% 65%/cover}
.tx{position:absolute;left:60px;right:60px;top:64px}
h1{${outline(110)}}
h1 span{color:${SL.accent}}
.sub{${outline(50, 10)};margin-top:14px}
.ticket{position:absolute;left:60px;bottom:64px;display:flex;background:${SL.accent};color:#fff;border-radius:22px;overflow:hidden;transform:rotate(-3deg)}
.ticket .a{padding:26px 34px;font-family:Fredoka;font-weight:700;line-height:1}
.ticket .a small{display:block;font-size:34px}
.ticket .a b{display:block;font-size:96px;margin-top:4px}
.ticket .b{padding:26px 30px;border-left:5px dashed rgba(255,255,255,.7);font-weight:800;font-size:30px;line-height:1.35;display:flex;align-items:center}`,
  `<div class="ph"></div><div class="tx"><h1>7 Nächte<br><span>Schlager pur!</span></h1><div class="sub">Schlager-Seereise 2027</div></div>
<div class="ticket"><div class="a"><small>ab</small><b>1.299 €</b></div><div class="b">p. P. inkl.<br>Vollpension &amp;<br>Trinkgeldern</div></div>
${cta("left:60px;bottom:270px", "#fff", SL.ink, "Fredoka")}`,
);

// B · Was ist drin? Schiff + Leistungen + Preis
const incl = ["Über 30 Schlagerstars live", "7 Nächte östliches Mittelmeer", "Vollpension an Bord", "Trinkgelder bereits inklusive"];
add(
  "ad-sl-2-alles-drin",
  `body{background:#fff7ef;color:${SL.ink}}
.ph{position:absolute;left:0;right:0;top:0;height:520px;background:url(${img("web-sl-costa.jpg")}) 55% 60%/cover}
.k{position:absolute;left:72px;top:560px;font-family:Fredoka;font-weight:700;font-size:40px;color:${SL.accent}}
h1{position:absolute;left:72px;right:72px;top:612px;font-family:Fredoka;font-weight:700;font-size:84px;line-height:1}
ul{list-style:none;position:absolute;left:72px;right:72px;top:730px}
li{display:flex;align-items:center;gap:22px;height:74px;font-weight:700;font-size:40px}
li b{width:48px;height:48px;border-radius:50%;background:${SL.accent};color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.bar{position:absolute;left:0;right:0;bottom:0;height:190px;background:${SL.ink};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 72px}
.bar .d{font-weight:700;font-size:32px;line-height:1.35}
.bar .p{font-family:Fredoka;font-weight:700;font-size:92px;color:#ffd166;line-height:1}
.bar .p small{font-size:36px;color:#fff;margin-right:10px}`,
  `<div class="ph"></div><div class="k">Schlager-Seereise 2027</div><h1>Das ist alles drin:</h1>
<ul>${incl.map((t) => `<li><b>✓</b>${t}</li>`).join("")}</ul>
${cta("left:72px;bottom:226px", SL.accent, "#fff", "Fredoka")}<div class="bar"><div class="d">02.–09.10. ab Triest<br>03.–10.10. ab Bari</div><div class="p"><small>ab</small>1.299 €</div></div>`,
);

// ================= KARL MAY (Prospektstil auf Weiß) =================
// A · Preis groß: alles drin für 399 €
add(
  "ad-km-1-alles-drin-399",
  `body{background:#fff;color:${C.ink}}
.tag{position:absolute;left:70px;top:70px;background:${C.teal};color:#fff;font-weight:800;font-size:30px;letter-spacing:.06em;padding:14px 28px;transform:rotate(-2deg);border-radius:6px}
.l{position:absolute;left:70px;top:160px;font-family:'Alfa Slab One';font-size:64px;line-height:1}
.p{position:absolute;left:62px;top:220px;font-family:'Alfa Slab One';font-size:230px;line-height:1;color:${C.rust};text-shadow:9px 8px 0 ${C.mustard};transform:rotate(-2deg)}
ul{list-style:none;position:absolute;left:72px;top:500px}
li{font-family:Roboto;font-weight:700;font-size:44px;height:76px;display:flex;align-items:center;gap:18px}
li i{font-style:normal;color:${C.teal};font-size:44px}
.back{position:absolute;right:-40px;top:470px;width:560px;height:520px;background:${C.sky};clip-path:${blob(26, 0.12)};transform:rotate(6deg)}
.ph{position:absolute;right:-10px;top:500px;width:520px;height:470px;clip-path:${blob(24, 0.08)};background:url(${img("web-km-einritt.jpg")}) 55% 100%/cover}
.bus{position:absolute;left:60px;top:870px;width:600px;transform:rotate(-2deg)}
.f{position:absolute;left:72px;bottom:70px;font-family:Roboto;font-weight:700;font-size:38px}
.f span{background:${C.mustard};padding:0 8px}`,
  `<div class="tag">KARL-MAY-SPIELE BAD SEGEBERG 2027</div>
<div class="l">Alles drin für</div><div class="p">399 €</div>
<ul><li><i>★</i>Busreise ab Erfurt</li><li><i>★</i>2 Nächte im Hotel</li><li><i>★</i>Halbpension</li><li><i>★</i>Eintrittskarte</li></ul>
<div class="back"></div><div class="ph"></div>
<img class="bus" src="${png("web-starshine-bus.png")}">
${spark("right:80px;top:150px;transform:rotate(14deg)", C.mustard, 70)}${spark("right:200px;top:300px;transform:rotate(-10deg)", C.rust, 44)}
<div class="f">p. P. · <span>07.–09.07.</span> &amp; <span>18.–20.07.2027</span></div>${cta("left:72px;bottom:56px", C.rust, "#fff")}`,
);

// B · Abend mit Feuerwerk (18.–20.07.)
add(
  "ad-km-2-feuerwerk-399",
  `body{background:#fff;color:${C.ink}}
.tag{position:absolute;right:70px;top:70px;background:${C.rust};color:#fff;font-weight:800;font-size:30px;letter-spacing:.06em;padding:14px 28px;transform:rotate(2deg);border-radius:6px}
.h1{position:absolute;left:62px;top:150px;font-family:'Alfa Slab One';font-size:106px;line-height:1;color:${C.teal};text-shadow:7px 6px 0 ${C.mustard};transform:rotate(-1.5deg)}
.h2{position:absolute;left:70px;top:290px;font-family:'Alfa Slab One';font-size:60px;line-height:1}
.wave{position:absolute;left:68px;top:366px}
.back{position:absolute;left:80px;top:410px;width:900px;height:640px;background:${C.mustard};clip-path:${blob(30, 0.1)};transform:rotate(-4deg)}
.ph{position:absolute;left:110px;top:430px;width:860px;height:600px;clip-path:${blob(28, 0.06)};background:url(${img("web-karlmay-feuerwerk.jpg")}) 50% 35%/cover}
.price{position:absolute;right:46px;top:840px;width:260px;height:260px;background:${C.rust};clip-path:${rough()};transform:rotate(9deg);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.price b{font-family:'Alfa Slab One';font-weight:400;font-size:74px;line-height:1}
.price span{font-family:Roboto;font-weight:700;font-size:30px}
.f{position:absolute;left:72px;bottom:70px}
.f h2{font-family:'Alfa Slab One';font-weight:400;font-size:52px;line-height:1}
.f p{font-family:Roboto;font-weight:700;font-size:36px;margin-top:12px;line-height:1.3}
.f p span{background:${C.sky};padding:0 8px}`,
  `<div class="tag">KARL-MAY-SPIELE 2027</div>
<div class="h1">Westernabend</div><div class="h2">mit großem Feuerwerk!</div>
<svg class="wave" width="660" height="30" viewBox="0 0 660 30"><path d="M4 16 C 70 4, 130 28, 200 15 S 320 5, 390 17 S 500 28, 580 13 S 640 12, 656 18" fill="none" stroke="${C.rust}" stroke-width="9" stroke-linecap="round"/></svg>
<div class="back"></div><div class="ph"></div>
${spark("right:70px;top:300px;transform:rotate(-12deg)", C.rust, 56)}${spark("left:56px;top:470px;transform:rotate(16deg)", C.teal, 50)}
<div class="price"><span>nur</span><b>399 €</b><span>p. P.</span></div>
${cta("left:72px;bottom:56px", C.teal, "#fff")}<div class="f"><h2>Reise vom 18.–20.07.2027</h2><p>Vorstellung <span>19.07. · 20 Uhr</span><br>Bus ab Erfurt · 2 Nächte mit HP · Ticket</p></div>`,
);

// ================= DANZIG SILVESTER =================
// A · Anstoßen + großer Goldpreis
add(
  "ad-dz-1-anstossen-789",
  `.ph{position:absolute;left:0;right:0;top:0;height:780px;background:url(${img("px-anstossen.jpg")}) 50% 35%/cover}
body{background:${DZ.ink};color:${DZ.paper}}
.tx{position:absolute;left:72px;right:72px;top:820px}
.k{font-weight:800;font-size:30px;letter-spacing:.14em;color:${DZ.accent}}
h1{font-family:'DM Serif Display';font-weight:400;font-size:96px;line-height:1;margin-top:12px}
.row{display:flex;align-items:flex-end;justify-content:space-between;margin-top:34px}
.row .s{font-weight:700;font-size:34px;line-height:1.4}
.row .p{font-family:'DM Serif Display';font-size:130px;line-height:.9;color:${DZ.accent};text-align:right}
.row .p small{display:block;font-family:Montserrat;font-weight:700;font-size:30px;color:${DZ.paper}}`,
  `<div class="ph"></div><div class="tx"><div class="k">SILVESTER IN DANZIG · 30.12.–02.01.</div><h1>Ins neue Jahr<br>mit Galadinner.</h1>
<div class="row"><div class="s">Open Bar · Heiko &amp; Andy<br>3 Nächte 4-Sterne-Hotel</div><div class="p"><small>ab</small>789 €</div></div></div>${cta("left:72px;bottom:56px", DZ.accent, DZ.ink)}`,
);

// B · Danzig bei Nacht, Preis als Goldsiegel
add(
  "ad-dz-2-danzig-nacht-789",
  `.ph{position:absolute;inset:0;background:url(${img("px-danzig-nacht-kran.jpg")}) 35% 50%/cover}
.top{position:absolute;left:0;right:0;top:0;background:${DZ.ink};padding:60px 72px 50px;text-align:center;color:${DZ.paper}}
.top h1{font-family:'DM Serif Display';font-weight:400;font-size:116px;line-height:1}
.top h1 span{color:${DZ.accent}}
.top p{font-weight:700;font-size:36px;margin-top:18px}
.seal{position:absolute;left:50%;bottom:90px;transform:translateX(-50%);width:330px;height:330px;border-radius:50%;background:${DZ.accent};color:${DZ.ink};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 0 0 10px ${DZ.ink},0 0 0 14px ${DZ.accent}}
.seal small{font-weight:700;font-size:30px}
.seal b{font-family:'DM Serif Display';font-weight:400;font-size:110px;line-height:1}`,
  `<div class="ph"></div><div class="top"><h1>Silvester<br><span>in Danzig</span></h1><p>Galadinner · Open Bar · Heiko &amp; Andy</p></div>
<div class="seal"><small>4 Tage ab</small><b>789 €</b><small>p. P. im DZ</small></div>${cta("left:50%;bottom:56px;transform:translateX(-50%)", "#fff", DZ.ink)}`,
);

await render(posts, join(dir, "export"));
