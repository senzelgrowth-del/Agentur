import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { chromium } = require(join(execSync("npm root -g").toString().trim(), "playwright"));
const F = join(here, "..", "hg", "fonts");
const b64 = (p) => readFileSync(p).toString("base64");
const FONTS = `
@font-face{font-family:Vibes;src:url(data:font/ttf;base64,${b64(join(F, "GreatVibes.ttf"))})}
@font-face{font-family:Poppins;font-weight:700;src:url(data:font/ttf;base64,${b64(join(F, "Poppins-Bold.ttf"))})}
@font-face{font-family:Poppins;font-weight:600;src:url(data:font/ttf;base64,${b64(join(F, "Poppins-SemiBold.ttf"))})}`;
const logo = `data:image/png;base64,${b64(join(here, "logo.png"))}`;
const base = (n) => `data:image/jpeg;base64,${b64(join(here, "..", "wp", n + "-base.jpg"))}`;
const posts0 = [
  { n: "1-sekt", out: "silvester", title: "Einen guten Rutsch", fs: 132, sub: "und ein schönes neues Jahr 2027" },
  { n: "2-koffer-hut", out: "reisejahr", title: "Auf viele schöne Reisen", fs: 108, sub: "Wir wünschen Ihnen ein reisereiches 2027" },
  { n: "3-schneeweg", out: "weihnachten", title: "Frohe Weihnachten", fs: 138, sub: "und ein gesundes neues Jahr" },
];
const posts=[posts0[2]];
const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;position:relative;overflow:hidden;background:#222}
.ph{position:absolute;inset:0;background:url(${base(p.n)}) 0 0/1080px 1350px no-repeat}
.shade{position:absolute;left:0;top:0;right:0;height:660px;background:linear-gradient(to bottom,rgba(34,20,50,.76) 0,rgba(34,20,50,.56) 38%,rgba(34,20,50,.2) 74%,rgba(34,20,50,0) 100%)}
.dither{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background:url("data:image/svg+xml;base64,${Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='256' height='256' filter='url(#n)'/></svg>`).toString("base64")}")}
.logo{position:absolute;left:50%;top:58px;transform:translateX(-50%)}
.logo img{display:block;width:300px;filter:brightness(1.22) saturate(.95) drop-shadow(0 2px 3px rgba(0,0,8,.65)) drop-shadow(0 5px 14px rgba(0,0,8,.4))}
.lite{position:absolute;inset:0;background:radial-gradient(ellipse 60% 42% at 52% 60%,rgba(255,226,170,.10),rgba(255,226,170,0) 100%);mix-blend-mode:soft-light}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse 85% 70% at 50% 58%,rgba(0,0,0,0) 55%,rgba(25,12,38,.12) 100%)}
.t{position:absolute;left:0;right:0;top:192px;text-align:center}
.g{-webkit-text-stroke:1.4px #fff6e2;font-family:Vibes;font-size:${p.fs}px;line-height:1.05;word-spacing:.32em;color:#fff6e2;filter:drop-shadow(0 2px 2px rgba(0,0,10,.6)) drop-shadow(0 0 8px rgba(255,214,130,.85)) drop-shadow(0 0 26px rgba(255,184,80,.6)) drop-shadow(0 0 60px rgba(255,170,60,.3))}
.sw{position:absolute;left:0;right:0;top:300px;height:150px;background:radial-gradient(ellipse 62% 50% at 50% 50%,rgba(30,16,46,.62),rgba(30,16,46,0) 100%)}
.s{position:absolute;left:0;right:0;top:326px;text-align:center;font-family:Poppins;font-weight:700;font-size:56px;letter-spacing:.01em;color:#fffaf0;text-shadow:0 2px 3px rgba(0,0,8,.85),0 4px 16px rgba(0,0,8,.7)}
.bw{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(to top,rgba(30,16,46,.55) 0,rgba(30,16,46,.36) 40%,rgba(30,16,46,0) 100%)}
.web{position:absolute;left:0;right:0;bottom:72px;text-align:center;font-family:Poppins;font-weight:600;font-size:42px;letter-spacing:.03em;color:#fffaf0;text-shadow:0 1px 2px rgba(0,0,8,.95),0 2px 6px rgba(0,0,8,.85),0 4px 18px rgba(0,0,8,.75),0 0 30px rgba(20,8,34,.6)}
</style></head><body><div class="ph"></div><div class="lite"></div><div class="vig"></div><div class="shade"></div><div class="dither"></div>
<div class="logo"><img src="${logo}"></div><div class="t"><div class="g">${p.title}</div></div><div class="sw"></div><div class="s">${p.sub}</div><div class="bw"></div><div class="web">starshine-emotions.com</div></body></html>`;
const b = await chromium.launch();
for (const p of posts) {
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await pg.setContent(html(p)); await pg.waitForTimeout(300);
  await pg.screenshot({ path: join(here, "..", "wp", `post-weihnachten-v9.png`) }); console.log("✓", p.out);
}
await b.close();
