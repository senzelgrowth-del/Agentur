// Karl May Sonnenuntergangs-Plakat (cinematic, Karl-May-Hausstil: Alfa Slab, Polaroid, Strahlen). Ohne Bus/Straße, bewusst reduziert.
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


const poster = (name, o) => add(name, `
body{background:${o.bg}}
.rays{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 34%,rgba(255,240,180,.20) 0deg 6deg,rgba(255,240,180,0) 6deg 16deg);-webkit-mask-image:radial-gradient(ellipse at 50% 34%,#000 0,rgba(0,0,0,.2) 62%,transparent 80%)}
.print{position:absolute;left:100px;top:340px;width:880px;height:780px;background:#fbf4e4;padding:20px 20px 80px;transform:rotate(${o.rot}deg);box-shadow:0 26px 50px rgba(0,0,0,.5)}
.print .p{position:relative;width:100%;height:100%;background:url(${o.photo}) ${o.pos}/cover;filter:contrast(1.1) saturate(1.1) sepia(.12)}
.print .p:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 45%,rgba(40,15,5,.5) 100%)}
.tape{position:absolute;width:150px;height:46px;background:rgba(242,182,50,.78);box-shadow:0 2px 6px rgba(0,0,0,.25)}`,
`<div class="rays"></div>
<div class="lab abs shadow" style="left:0;right:0;top:64px;text-align:center;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs shadow" style="left:0;right:0;top:${o.ty}px;text-align:center;font-size:${o.fs}px;color:${C.cream};text-shadow:8px 8px 0 #7a2e12,0 14px 30px rgba(0,0,0,.4)">${o.title}</div>
<div class="print"><div class="p">${credit("right:10px;top:50%")}</div><div class="tape" style="left:-44px;top:14px;transform:rotate(-38deg)"></div><div class="tape" style="right:-46px;top:20px;transform:rotate(34deg)"></div></div>
${specks(22, 60, 1130, 1020, 1300)}
<div class="t abs shadow" style="left:0;right:0;top:1205px;text-align:center;font-size:44px;color:${C.cream}">${o.sub}</div>
${grain(.28)}`);

const SUN = "linear-gradient(to bottom,#f6c453 0%,#e07b2f 34%,#b2431f 66%,#4a2113 100%)";
poster("post-km-5-winnetou", { bg: SUN, rot: -2.4, photo: img("reiter-buehne.jpg"), pos: "50% 88%", title: "Winnetou", fs: 178, ty: 108, sub: "Busreise ab Erfurt · Live am Kalkberg" });
poster("post-km-6-feuerwerk", { bg: "linear-gradient(to bottom,#f2a24a 0%,#c2452f 36%,#7a1f48 68%,#2a0f2c 100%)", rot: 2, photo: kmimg("finale-feuerwerk.jpg"), pos: "50% 20%", title: "Feuerwerk", fs: 148, ty: 122, sub: "Großes Finale · 18. bis 20. Juli 2027" });
poster("post-km-7-sommerabend", { bg: "linear-gradient(to bottom,#fbd070 0%,#ec9a3c 34%,#c4562a 68%,#5a2814 100%)", rot: -1.8, photo: kmimg("buehne-daemmerung.jpg"), pos: "78% 60%", title: "Sommerabend", fs: 116, ty: 132, sub: "7. bis 9. oder 18. bis 20. Juli 2027" });

const CSS2 = `
body{background:${SUN}}
.rays{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,240,180,.20) 0deg 6deg,rgba(255,240,180,0) 6deg 16deg);-webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 0,rgba(0,0,0,.2) 62%,transparent 80%)}
.glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,226,150,.75),rgba(255,226,150,0) 68%)}
.busf{position:absolute;filter:drop-shadow(0 26px 22px rgba(30,8,0,.55)) brightness(1.08) contrast(1.05)}
.panel{position:absolute;left:90px;right:90px;top:340px;background:rgba(43,20,10,.42);border:3px solid rgba(255,225,160,.55);border-radius:26px;box-shadow:0 20px 44px rgba(0,0,0,.35);padding:34px 44px;backdrop-filter:blur(3px)}
.row{display:flex;align-items:center;gap:30px;height:128px;font-family:Roboto;font-weight:700;font-size:48px;color:${C.cream};text-shadow:0 2px 3px rgba(0,0,0,.55)}
.row+.row{border-top:2px solid rgba(255,225,160,.25)}
.chk{flex:none;width:68px;height:68px;border-radius:50%;background:${C.mustard};display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.4)}`;
const SUN_ = SUN;
add("post-km-8-einsteigen", CSS2, `<div class="rays"></div>
<div class="lab abs shadow" style="left:0;right:0;top:64px;text-align:center;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:0;right:0;top:118px;text-align:center;font-size:132px;line-height:1.08;color:${C.cream};text-shadow:7px 7px 0 #7a2e12,0 14px 30px rgba(0,0,0,.4)">Einsteigen.<br><span style="color:${C.mustard}">Zurücklehnen.</span></div>
<div class="glow" style="left:90px;top:470px;width:900px;height:700px"></div>
${specks(26, 60, 420, 1020, 1000)}
<img class="busf" src="${bus}" style="left:100px;top:540px;width:980px">
<div class="t abs shadow" style="left:0;right:0;top:1062px;text-align:center;font-size:50px;color:${C.cream}">Busreise ab Erfurt,<br>ohne eigene Anreiseplanung</div>
<div class="t abs shadow" style="left:0;right:0;top:1218px;text-align:center;font-size:40px;font-weight:500;color:#ffe3b0">Weitere Zustiege an der Strecke möglich</div>
${grain(.28)}`);
const chk = `<svg width="40" height="40" viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" fill="none" stroke="#2b1a12" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const row = (t) => `<div class="row"><div class="chk">${chk}</div><div>${t}</div></div>`;
add("post-km-9-das-ist-drin", CSS2, `<div class="rays"></div>
<div class="lab abs shadow" style="left:0;right:0;top:64px;text-align:center;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:0;right:0;top:122px;text-align:center;font-size:150px;color:${C.cream};text-shadow:8px 8px 0 #7a2e12,0 14px 30px rgba(0,0,0,.4)">Das ist drin.</div>
<div class="panel">${row("Busreise ab/bis Erfurt")}${row("2 Nächte in Bad Oldesloe")}${row("Halbpension")}${row("Eintritt zu den Karl-May-Spielen")}</div>
<div class="glow" style="left:140px;top:940px;width:800px;height:440px"></div>
<img class="busf" src="${bus}" style="left:210px;top:990px;width:740px">
${specks(18, 60, 1000, 1020, 1300)}
${grain(.28)}`);

await render(posts, out);
