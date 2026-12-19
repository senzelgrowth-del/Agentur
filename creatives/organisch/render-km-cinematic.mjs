// Karl May "Wilder Westen"-Plakatstil (cinematic, aber im Karl-May-Hausstil: Alfa Slab, Rost/Senf/Türkis, Pergament).
// Bewusst anders als die Hamburg-Cinematic-Motive (Navy/Gold). Bus-Grafik als Overlay mit Staubwolke.
// Aufruf: node creatives/organisch/render-km-cinematic.mjs [outDir]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, render, imgFrom } from "../brand/style/base.mjs";

const dir = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] || join(dir, "export");
const img = imgFrom(join(dir, "src"));
const kmimg = imgFrom(join(dir, "..", "karl-may-spiele-2027", "src"));
const bus = `data:image/png;base64,${readFileSync(join(dir, "src", "web-starshine-bus.png")).toString("base64")}`;
const C = { rust: "#c8532a", mustard: "#f2b632", teal: "#2a9d8f", sky: "#7cc4e8", ink: "#2b1a12", paper: "#f3e4c4", cream: "#fff3d6" };

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// Gerissene Kante: Polygon, unten/oben unregelmäßig
const torn = (edge, amp = 14, steps = 44) => {
  const pts = [];
  for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(1)}% ${(100 - rnd() * amp).toFixed(1)}%`);
  return edge === "bottom" ? `polygon(0 0,100% 0,${pts.reverse().join(",")})` : "";
};
const GRAIN_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .9 0'/></filter><rect width='300' height='300' filter='url(#n)'/></svg>`;
const GRAIN = `url('data:image/svg+xml;base64,${Buffer.from(GRAIN_SVG).toString("base64")}')`;
const grain = (o = 0.3) => `<div class="grain" style="opacity:${o}"></div>`;
const dust = (left, top, w = 520, h = 150, o = 0.8) =>
  `<div class="dust" style="left:${left}px;top:${top}px;width:${w}px;height:${h}px;opacity:${o}"></div>`;
const specks = (n, x0, y0, x1, y1, s0 = 3) => {
  let o = "";
  for (let i = 0; i < n; i++) {
    const r = s0 + rnd() * 4, x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
    o += `<i class="sp" style="left:${x}px;top:${y}px;width:${r}px;height:${r}px;opacity:${0.25 + rnd() * 0.5}"></i>`;
  }
  return o;
};
const credit = (css = "right:12px;top:50%") => `<div class="cr" style="${css}">© Robin Schart</div>`;

const baseCss = `
body{background:${C.paper};color:${C.ink};font-family:Roboto,sans-serif}
.abs{position:absolute}
.grain{position:absolute;inset:0;background-image:${GRAIN};mix-blend-mode:multiply;pointer-events:none}
.slab{font-family:'Alfa Slab One';font-weight:400;line-height:1}
.lab{font-family:Roboto;font-weight:700;font-size:32px;letter-spacing:.16em;text-transform:uppercase}
.dust{position:absolute;border-radius:50%;background:radial-gradient(ellipse,rgba(214,176,120,.85) 0,rgba(214,176,120,.5) 40%,rgba(214,176,120,0) 72%);filter:blur(14px)}
.sp{position:absolute;border-radius:50%;background:#ffe9b0;box-shadow:0 0 8px rgba(255,200,100,.8)}
.cr{position:absolute;font-family:Roboto;font-weight:500;font-size:21px;letter-spacing:.04em;color:rgba(255,255,255,.88);text-shadow:0 1px 3px rgba(0,0,0,.7);writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;translate:0 -50%}
.bus{position:absolute;width:640px}
.t{font-family:Roboto;font-weight:700;line-height:1.25}
.shadow{text-shadow:0 2px 3px rgba(0,0,0,.55),0 4px 18px rgba(0,0,0,.45)}
`;
const posts = [];
const add = (name, css, body) => posts.push({ name, html: page(baseCss + css, body) });

// 1 · WINNETOU: Sonnenuntergangs-Himmel, Foto als Polaroid, Bus fährt durch den Staub
add("post-km-5-winnetou-plakat", `
body{background:linear-gradient(to bottom,#f6c453 0%,#e07b2f 34%,#b2431f 62%,#3a1d12 100%)}
.rays{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 36%,rgba(255,240,180,.20) 0deg 6deg,rgba(255,240,180,0) 6deg 16deg);-webkit-mask-image:radial-gradient(ellipse at 50% 36%,#000 0,rgba(0,0,0,.2) 62%,transparent 80%)}
.print{position:absolute;left:112px;top:350px;width:856px;height:640px;background:#fbf4e4;padding:20px 20px 78px;transform:rotate(-2.4deg);box-shadow:0 26px 50px rgba(0,0,0,.5)}
.print .p{position:relative;width:100%;height:100%;background:url(${img("reiter-buehne.jpg")}) 50% 88%/cover;filter:contrast(1.1) saturate(1.1) sepia(.18)}
.print .p:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 45%,rgba(40,15,5,.5) 100%)}
.tape{position:absolute;width:150px;height:46px;background:rgba(242,182,50,.78);box-shadow:0 2px 6px rgba(0,0,0,.25)}
.road{position:absolute;left:0;right:0;bottom:0;height:250px;background:linear-gradient(#2b1a12,#1a0e08)}
.dash{position:absolute;left:0;right:0;bottom:116px;height:8px;background:repeating-linear-gradient(90deg,${C.mustard} 0 70px,transparent 70px 140px);opacity:.8}`,
`<div class="rays"></div>
<div class="lab abs shadow" style="left:0;right:0;top:64px;text-align:center;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs shadow" style="left:0;right:0;top:108px;text-align:center;font-size:178px;color:${C.cream};text-shadow:8px 8px 0 #7a2e12,0 14px 30px rgba(0,0,0,.4)">Winnetou</div>
<div class="print"><div class="p">${credit("right:10px;top:50%")}</div><div class="tape" style="left:-44px;top:14px;transform:rotate(-38deg)"></div><div class="tape" style="right:-46px;top:20px;transform:rotate(34deg)"></div></div>
<div class="road"></div><div class="dash"></div>
${dust(-60, 1000, 640, 190, .85)}${dust(60, 1090, 520, 130, .7)}${specks(26, 20, 980, 700, 1240)}
<img class="bus" src="${bus}" style="left:270px;top:1000px;width:540px;transform:rotate(-1deg)">
<div class="t abs shadow" style="left:0;right:0;top:1268px;text-align:center;font-size:44px;color:${C.cream}">Busreise ab Erfurt · Live am Kalkberg</div>
${grain(.28)}`);

// 2 · FINALE MIT FEUERWERK: Foto oben mit gerissener Kante, Pergament unten, Bus im Staub
add("post-km-6-feuerwerk-plakat", `
.photo{position:absolute;left:0;top:0;width:1080px;height:800px;background:url(${kmimg("finale-feuerwerk.jpg")}) 50% 16%/cover;clip-path:${torn("bottom", 8)};filter:contrast(1.1) saturate(1.1)}
.photo:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,transparent 45%,rgba(20,4,16,.55) 100%)}
.stripe{position:absolute;left:0;right:0;top:770px;height:18px;background:${C.mustard};clip-path:${torn("bottom", 70, 60)};opacity:.9}
.chip{position:absolute;left:64px;top:1092px;background:${C.teal};color:#fff;font-family:Roboto;font-weight:700;font-size:38px;padding:10px 26px;border-radius:8px;transform:rotate(-2deg);letter-spacing:.04em}`,
`<div class="photo">${credit("right:14px;top:46%")}</div><div class="stripe"></div>
${specks(34, 60, 60, 1020, 700, 3)}
<div class="lab abs shadow" style="left:0;right:0;top:56px;text-align:center;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:64px;top:842px;font-size:112px;color:${C.rust};text-shadow:6px 6px 0 ${C.mustard};transform:rotate(-1.2deg)">Finale mit<br>Feuerwerk</div>
<div class="chip">18. bis 20. Juli 2027</div>
${dust(560, 1130, 560, 170, .75)}${dust(330, 1210, 420, 110, .6)}
<img class="bus" src="${bus}" style="left:500px;top:1090px;width:560px;transform:rotate(1.5deg)">
<div class="t abs" style="left:64px;top:1200px;font-size:40px;color:${C.ink}">Busreise ab Erfurt</div>
${grain(.3)}`);

// 3 · SOMMERABEND AM KALKBERG: Foto im Blob, Sonnenstrahlen, Prospekt-Stil mit Staub und Bus
const blob = (n = 28, j = 0.07) =>
  `polygon(${Array.from({ length: n }, (_, k) => {
    const a = (2 * Math.PI * k) / n, r = 0.5 - j / 2 + rnd() * j;
    return `${(50 + r * 100 * Math.cos(a)).toFixed(1)}% ${(50 + r * 100 * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;
add("post-km-7-sommerabend-plakat", `
body{background:#fff7e3}
.sunb{position:absolute;left:560px;top:90px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,120,.9),rgba(255,214,120,0) 70%)}
.back{position:absolute;left:44px;top:250px;width:990px;height:700px;background:${C.mustard};clip-path:${blob(30, 0.09)};transform:rotate(-3deg)}
.ph{position:absolute;left:84px;top:272px;width:910px;height:640px;clip-path:${blob(28, 0.06)};background:url(${kmimg("buehne-daemmerung.jpg")}) 78% 60%/cover;filter:contrast(1.1) saturate(1.2)}
.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(255,150,40,0) 50%,rgba(255,140,40,.25))}
.wave{position:absolute;left:70px;top:222px}`,
`<div class="sunb"></div>
<div class="lab abs" style="left:70px;top:62px;color:${C.rust}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:64px;top:104px;font-size:112px;color:${C.rust};text-shadow:6px 6px 0 ${C.mustard};transform:rotate(-1.5deg)">Sommerabend</div>
<svg class="wave" width="700" height="30" viewBox="0 0 700 30"><path d="M4 15 C 70 28, 120 4, 190 16 S 300 27, 370 13 S 480 4, 560 17 S 650 24, 696 12" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linecap="round"/></svg>
<div class="back"></div><div class="ph">${credit("right:70px;top:50%")}</div>
${specks(20, 120, 300, 980, 900, 3)}
<div class="slab abs" style="left:64px;top:968px;font-size:52px;color:${C.ink}">am Kalkberg unter freiem Himmel</div>
${dust(-40, 1090, 620, 170, .8)}
<img class="bus" src="${bus}" style="left:40px;top:1090px;width:580px;transform:rotate(-1.5deg)">
<div class="t abs" style="left:680px;top:1110px;font-size:40px;color:${C.ink}">Busreise ab Erfurt<br><span style="background:${C.sky};padding:0 8px">07.–09.07.</span><br><span style="background:${C.sky};padding:0 8px;line-height:1.5">18.–20.07.2027</span></div>
${grain(.22)}`);

await render(posts, out);
