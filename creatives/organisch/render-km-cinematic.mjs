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
const busClean = `data:image/png;base64,${readFileSync(join(dir, "src", "web-starshine-bus-clean.png")).toString("base64")}`;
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


// ---------- Variante 2: Bus-Motive als Western-Filmszenen ----------
const bw = (vx, vw, wheelsY) => { const k = vw / 326; return { k, left: vx - 10 * k, top: wheelsY - 197 * k, w: 510 * k, hx: vx - 10 * k + 301 * k, hy: wheelsY - 197 * k + 127 * k }; };
// Mesa-Silhouette: Plateaus mit senkrechten Kanten
const mesa = (base, fill, steps) => {
  let d = `M0 ${base}`; for (const [x, y] of steps) d += ` L${x} ${y}`; d += ` L1080 ${base} Z`; return `<path d="${d}" fill="${fill}"/>`; };
const cactus = (x, y, h, c) => `<g fill="${c}"><rect x="${x - 11}" y="${y - h}" width="22" height="${h}" rx="11"/><rect x="${x - 52}" y="${y - h * .62}" width="18" height="${h * .34}" rx="9"/><rect x="${x - 52}" y="${y - h * .62 + h * .34 - 18}" width="52" height="18" rx="9"/><rect x="${x + 34}" y="${y - h * .78}" width="18" height="${h * .36}" rx="9"/><rect x="${x}" y="${y - h * .78 + h * .36 - 18}" width="52" height="18" rx="9"/></g>`;

const CSS2 = `
.grainish{position:absolute;inset:0}
.busf{position:absolute;filter:drop-shadow(0 0 26px rgba(255,160,60,.35)) drop-shadow(0 22px 18px rgba(20,6,0,.6)) brightness(1.1) contrast(1.06)}
.plank{position:absolute;height:104px;display:flex;align-items:center;padding-left:46px;font-family:'Alfa Slab One';font-size:46px;color:#fff3d6;text-shadow:0 3px 3px rgba(0,0,0,.65);filter:drop-shadow(0 12px 12px rgba(0,0,0,.55))}
.plank i{position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(90deg,rgba(0,0,0,.0) 0 14px,rgba(0,0,0,.07) 14px 16px),linear-gradient(#a8693a,#7c4524 60%,#5f3219);border-top:3px solid #d49a62;border-bottom:3px solid #3b1d0e}
.nail{position:absolute;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ddd,#555);}
.pole{position:absolute;background:linear-gradient(90deg,#4a2810,#774523 50%,#3b1d0e);filter:drop-shadow(0 10px 12px rgba(0,0,0,.5))}
`;
{ // 8 · Einsteigen. Zurücklehnen. : Goldene Stunde, Bus fährt vor der Sonne durch die Wüste
  const b = bw(110, 780, 1058);
  add("post-km-8-einsteigen", CSS2 + `body{background:linear-gradient(to bottom,#e8923c 0%,#d9672e 30%,#b8452a 52%,#7d2a26 72%,#2a1210 100%)}
.rays{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 720px 570px,rgba(255,245,190,.22) 0deg 5deg,rgba(255,245,190,0) 5deg 14deg);-webkit-mask-image:radial-gradient(circle at 720px 570px,#000 0,rgba(0,0,0,.25) 55%,transparent 78%)}
.sun{position:absolute;left:480px;top:330px;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,#fffbe0 0,#ffe9a0 40%,#ffc860 68%,rgba(255,190,90,0) 71%);box-shadow:0 0 140px 60px rgba(255,200,100,.55)}
.dust2{position:absolute;border-radius:50%;filter:blur(22px);background:radial-gradient(ellipse,rgba(235,190,130,.95),rgba(235,190,130,.45) 50%,rgba(235,190,130,0) 74%)}`,
`<div class="rays"></div><div class="sun"></div>
<svg class="abs" style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350"><g transform="translate(0,-70)">
${mesa(900, "#b4492c", [[0,760],[120,760],[140,700],[300,700],[320,790],[520,800],[560,740],[700,740],[720,810],[900,790],[930,690],[1080,690]])}
${mesa(900, "#7d2b25", [[0,830],[200,830],[220,780],[420,780],[440,850],[640,860],[670,800],[860,800],[880,860],[1080,850]])}
${mesa(1010, "#3e1a17", [[0,930],[1080,930]])}
<rect x="0" y="1010" width="1080" height="440" fill="#241010"/>
<rect x="0" y="1128" width="1080" height="10" fill="#f2b632" opacity=".0"/>
${cactus(70, 1010, 190, "#1c0b0a")}${cactus(1010, 1010, 150, "#1c0b0a")}
</g></svg>
<div class="lab abs shadow" style="left:0;right:0;top:52px;text-align:center;font-size:38px;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:0;right:0;top:128px;text-align:center;font-size:124px;line-height:1.06;color:${C.cream};text-shadow:7px 7px 0 #6a240e,0 12px 28px rgba(0,0,0,.5)">Einsteigen.<br>Zurücklehnen.</div>
<div class="dust2" style="left:-120px;top:890px;width:560px;height:230px;opacity:.9"></div>
<div class="dust2" style="left:-60px;top:830px;width:420px;height:210px;opacity:.7"></div>
<div class="dust2" style="left:150px;top:980px;width:380px;height:130px;opacity:.7"></div>
<div class="abs" style="left:60px;top:${1058 - 22}px;width:800px;height:44px;border-radius:50%;background:radial-gradient(ellipse,rgba(10,2,0,.75),rgba(10,2,0,0) 70%)"></div>
<img class="busf" src="${busClean}" style="left:${b.left}px;top:${b.top}px;width:${b.w}px">
${specks(24, 30, 800, 1050, 1080)}
<div class="t abs shadow" style="left:0;right:0;top:1128px;text-align:center;font-size:46px;color:${C.cream}">Busreise ab Erfurt, ohne eigene Anreiseplanung</div>
<div class="t abs shadow" style="left:0;right:0;top:1194px;text-align:center;font-size:38px;font-weight:500;color:#ffd896">Weitere Zustiege an der Strecke möglich</div>
${grain(.3)}`);
}
{ // 9 · Das ist drin. : Dämmerung, Wegweiser aus Holz, Bus mit Scheinwerferkegel
  const b = bw(70, 690, 1150);
  const pl = (t, x, y, w, r, fs = 50) => `<div class="plank" style="left:${x}px;top:${y}px;width:${w}px;height:112px;font-size:${fs}px;color:#fffaf0;transform:rotate(${r}deg);clip-path:polygon(0 0,calc(100% - 56px) 0,100% 50%,calc(100% - 56px) 100%,0 100%)"><i></i>${t}</div>`;
  add("post-km-9-das-ist-drin", CSS2 + `body{background:linear-gradient(to bottom,#1b1240 0%,#4a2468 34%,#a8416a 58%,#f08a4a 76%)}
.moon{position:absolute;left:850px;top:90px;width:120px;height:120px;border-radius:50%;box-shadow:inset -26px -6px 0 0 #fff0c8;filter:drop-shadow(0 0 22px rgba(255,235,180,.7))}
.beam{position:absolute;left:${b.hx}px;top:${b.hy - 120}px;display:none;width:${1100 - b.hx}px;height:250px;background:linear-gradient(90deg,rgba(255,240,190,.75),rgba(255,235,170,.18) 70%,rgba(255,235,170,0));clip-path:polygon(0 46%,100% 0,100% 100%,0 54%);filter:blur(5px);mix-blend-mode:screen}
.hl{display:none;position:absolute;left:${b.hx - 40}px;top:${b.hy - 40}px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,240,190,.8) 35%,rgba(255,240,190,0) 70%)}`,
`${specks(70, 20, 20, 1060, 520, 2)}
<svg class="abs" style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350">
${mesa(1090, "#5a2250", [[0,880],[160,880],[190,830],[360,830],[380,900],[640,910],[670,850],[860,850],[880,920],[1080,900]])}
${mesa(1100, "#2e1236", [[0,960],[240,960],[260,920],[430,920],[450,990],[760,1000],[790,940],[1080,940]])}
<rect x="0" y="1090" width="1080" height="260" fill="#170a1c"/>
${cactus(1005, 1100, 170, "#0d0610")}
</svg>
<div class="lab abs shadow" style="left:0;right:0;top:52px;text-align:center;font-size:38px;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:0;right:0;top:132px;text-align:center;font-size:150px;color:${C.cream};text-shadow:8px 8px 0 #7a2e12,0 0 40px rgba(255,190,90,.55)">Das ist drin.</div>
<div class="pole" style="left:96px;top:360px;width:44px;height:780px;border-radius:6px"></div>
${pl("Eintritt zu den Karl-May-Spielen", 40, 372, 1000, -1.4, 53)}
${pl("Busreise ab/bis Erfurt", 60, 556, 900, 1.2)}
${pl("2 Nächte in Bad Oldesloe", 60, 740, 880, -1, 52)}
${pl("Halbpension", 60, 924, 640, 1.4, 52)}
<div class="lab abs shadow" style="left:0;right:0;top:1182px;text-align:center;font-size:44px;color:#ffd896">Jetzt Platz sichern</div>
${grain(.34)}`);
}

{ // 9b · Das ist drin. (Foto-Variante, real life): Arena-Foto vollflächig, ruhige Liste mit Haken
  const row = (t, y, big = false) => `<div class="row abs" style="top:${y}px"><b></b><span style="font-size:${big ? 56 : 50}px">${t}</span></div>`;
  add("post-km-9b-das-ist-drin-foto", `
body{background:#1b1240}
.ph{position:absolute;inset:0;background:url(${kmimg("arena-tag.jpg")}) 18% 50%/auto 1350px no-repeat;filter:contrast(1.06) saturate(1.05)}
.sh{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(20,10,40,.5) 0%,rgba(20,10,40,.1) 24%,rgba(20,10,40,.3) 44%,rgba(20,10,40,.72) 60%,rgba(20,10,40,.8) 100%)}
.row{left:80px;right:60px;display:flex;align-items:center;gap:28px;color:#fffaf0;text-shadow:0 2px 4px rgba(0,0,0,.6)}
.row span{font-family:Roboto;font-weight:700;line-height:1.15}
.row b{flex:none;width:58px;height:58px;border-radius:50%;background:#f2b632;position:relative}
.row b:after{content:"";position:absolute;left:19px;top:10px;width:14px;height:28px;border:solid #2b1a12;border-width:0 7px 7px 0;transform:rotate(42deg)}`,
`<div class="ph"></div><div class="sh"></div>
${credit("right:12px;top:30%")}
<div class="lab abs shadow" style="left:0;right:0;top:52px;text-align:center;font-size:38px;color:${C.cream}">Karl-May-Spiele Bad Segeberg 2027</div>
<div class="slab abs" style="left:0;right:0;top:132px;text-align:center;font-size:150px;color:${C.cream};text-shadow:6px 6px 0 #7a2e12,0 4px 30px rgba(0,0,0,.5)">Das ist drin.</div>
${row("Eintritt zu den Karl-May-Spielen", 640, true)}
${row("Busreise ab/bis Erfurt", 770)}
${row("2 Nächte in Bad Oldesloe", 880)}
${row("Halbpension", 990)}
<div class="lab abs shadow" style="left:0;right:0;top:1178px;text-align:center;font-size:44px;color:#ffd896">Jetzt Platz sichern</div>
${grain(.12)}`);
}

await render(posts, out);
