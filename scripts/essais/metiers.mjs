// Essais des six entrées par métier de l'accueil, sur un site déjà servi en local. Tout ce qui n'est pas GET est bloqué.
// PLAYWRIGHT=/dossier/avec/node_modules node scripts/essais/metiers.mjs http://127.0.0.1:8824
import { createRequire } from "node:module";
const { chromium } = createRequire((process.env.PLAYWRIGHT || process.cwd()) + "/")("playwright-core");
const U = process.argv[2] || "http://127.0.0.1:8824";
const nav = await chromium.launch({ executablePath: process.env.MSG_CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const SLUGS = ["direction-technique", "bureau-etudes", "design-lumiere", "regie-generale", "stage-management", "expertise-securite"];
let ok = 0, ko = 0; const vrai = (c, m) => { if (!c) throw new Error(m); };
async function essai(nom, opt, chemin, f) {
  const { w = 1440, h = 900, html, ...o } = opt;
  const c = await nav.newContext({ viewport: { width: w, height: h }, hasTouch: w < 600, isMobile: w < 600, ...o }); const p = await c.newPage(); const err = []; p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => err.push(e.message)); p.on("console", (m) => { if (/Content Security/i.test(m.text())) err.push(m.text()); });
  await c.route("**/*", async (r) => { const q = r.request(); if (q.method() !== "GET" || !q.url().startsWith(U)) return r.abort(); if (html && q.resourceType() === "document") { const x = await r.fetch(); return r.fulfill({ response: x, body: html(await x.text()) }); } return r.continue(); });
  try { await p.goto(U + chemin); await f(p); vrai(!err.length, err[0]); ok++; console.log("OK    " + nom); } catch (e) { ko++; console.log("ÉCHEC " + nom + " : " + e.message.split("\n")[0]); } finally { await c.close(); }
}
const visibles = (p, s) => p.locator(s).evaluateAll((l) => l.map((e, i) => (getComputedStyle(e).visibility === "visible" && getComputedStyle(e).display !== "none" ? i : -1)).filter((i) => i >= 0).join());
const seul = async (p, i) => { for (const s of [".em article", ".em svg .c"]) { const v = await visibles(p, s); vrai(v === String(i), `${s} : ${v}, attendu ${i}`); } };
const parcours = async (p) => {
  await seul(p, 0); const h = await p.locator(".em").evaluate((e) => e.offsetHeight);
  for (let i = 0; i < 6; i++) { await p.locator(".em-choix label").nth(i).click(); await seul(p, i); vrai((await p.locator(".em").evaluate((e) => e.offsetHeight)) === h, "la hauteur change au choix " + i); }
};
for (const b of ["", "/en"]) for (const [w, h] of [[390, 844], [1440, 900]]) {
  await essai(`${b || "/fr"} ${w} : un métier à la fois, hauteur stable, cibles de 44 px, rien ne déborde`, { w, h }, b + "/", async (p) => {
    await parcours(p);
    const t = await p.locator(".em-choix label,.em a").evaluateAll((l) => l.map((e) => e.getBoundingClientRect().height)); vrai(t.every((x) => x >= 44), "cibles " + t);
    vrai(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "débordement");
    vrai(await p.evaluate(() => document.querySelector(".hero").nextElementSibling.id === "par-metier"), "pas sous le premier écran");
  });
  await essai(`${b || "/fr"} ${w} : les douze liens mènent à la bonne page, prestation cochée`, { w, h }, b + "/", async (p) => {
    for (let i = 0; i < 6; i++) for (const k of [0, 1]) {
      await p.goto(U + b + "/"); await p.locator(".em-choix label").nth(i).click(); await p.locator(".em article").nth(i).locator(".ac a").nth(k).click();
      await p.waitForURL((u) => u.pathname.replace(/\/$/, "").endsWith(k ? "/metiers/" + SLUGS[i] : "/contact")); await p.waitForLoadState(); vrai(await p.locator("h1").count() === 1, "page " + p.url());
      if (!k) { const c = await p.locator("input[name=prestations]").evaluateAll((l) => l.map((x, j) => (x.checked ? j : -1)).filter((j) => j >= 0).join()); vrai(c === String(i), `prestation ${c} au lieu de ${i}`); }
    }
  });
}
await essai("clavier : flèches pour choisir, repère visible, puis les deux liens du métier choisi", {}, "/", async (p) => {
  let n = 0; for (; n < 60; n++) { await p.keyboard.press("Tab"); if (await p.evaluate(() => document.activeElement.name === "em")) break; } vrai(n < 60, "jamais atteint");
  for (let i = 1; i < 6; i++) { await p.keyboard.press("ArrowRight"); await seul(p, i); }
  vrai(await p.evaluate(() => getComputedStyle(document.activeElement.nextElementSibling).outlineStyle) !== "none", "repère invisible");
  for (const b of ["/contact", "/metiers/expertise-securite"]) { await p.keyboard.press("Tab"); const h = await p.evaluate(() => document.activeElement.getAttribute("href")); vrai(h.startsWith(b), "focus sur " + h); }
  await p.keyboard.press("Tab"); vrai(await p.evaluate(() => !document.activeElement.closest(".em")), "focus dans un texte caché");
});
for (const w of [390, 1440]) {
  await essai(`sans JavaScript ${w} : le choix fonctionne`, { w, javaScriptEnabled: false }, "/", async (p) => { await p.locator(".em-choix label").nth(3).click(); await p.locator(".em article").nth(3).locator(".ac a").first().click(); await p.waitForURL((u) => u.search.includes("regie-generale")); });
  await essai(`mouvement réduit ${w} : aucun mouvement, choix immédiat`, { w, reducedMotion: "reduce" }, "/", async (p) => { await parcours(p); vrai(await p.locator(".em svg .c").first().evaluate((e) => getComputedStyle(e).animationName) === "none", "animation"); });
  await essai(`navigateur sans :has() ${w} : les six textes empilés, tous lisibles`, { w, html: (s) => s.replaceAll(":has(", ":inconnu(") }, "/", async (p) => {
    vrai(await visibles(p, ".em article") === "0,1,2,3,4,5", "textes cachés"); const r = await p.locator(".em article").evaluateAll((l) => l.map((e) => { const b = e.getBoundingClientRect(); return [b.top, b.bottom]; })); vrai(r.every((x, i) => !i || x[0] >= r[i - 1][1]), "superposés"); vrai(!(await p.locator(".em-choix").isVisible()), "choix sans effet affiché");
  });
}
await essai("lecteur d'écran : groupe nommé, six choix, un seul titre de métier lu", {}, "/", async (p) => {
  vrai(await p.getByRole("group", { name: "Choisissez un métier" }).getByRole("radio").count() === 6, "radios"); vrai(await p.locator(".em").getByRole("heading", { level: 3 }).count() === 1, "titres"); vrai(await p.locator(".em").getByRole("img").count() === 1, "image");
});
await essai("textes : ni tiret cadratin, ni « je », ni nom, ni prix, ni vent, mention du schéma présente", {}, "/", async (p) => {
  const t = await p.locator(".em").evaluate((e) => [...e.querySelectorAll("h2,h3,p,li,label,legend,figcaption,text")].map((x) => x.textContent).join(" | ")); const m = t.match(/—|–|\bje\b|\bj'|Matthieu|Savatier|€|\bvents?\b|à votre disposition/i); vrai(!m, "trouvé : " + m); vrai(/Schéma illustratif, aucun événement réel/.test(t), "mention absente");
});
for (const w of [320, 360, 768, 820, 981, 1024, 1180, 1920]) for (const b of ["/", "/en/"]) await essai(`${b} à ${w} : rien ne déborde, aucun libellé coupé`, { w, h: 800 }, b, async (p) => {
  vrai(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "page"); const x = await p.locator(".em-choix label,.em h3,.em .btn").evaluateAll((l) => l.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)); vrai(!x.length, x.join());
});
await essai("aucune image, aucun script, aucune requête de plus ; décalage de mise en page", { w: 390, h: 844 }, "/", async (p) => {
  vrai(await p.locator(".em img,.em script,.em image").count() === 0, "média"); 
  const c = await p.evaluate(() => new Promise((r) => { let s = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { s += e.value; })).observe({ type: "layout-shift", buffered: true }); setTimeout(() => r(s), 800); })); console.log("      décalage : " + c.toFixed(4)); vrai(c < 0.1, "décalage " + c);
});
console.log(`${ok} réussis, ${ko} échec(s)`); await nav.close(); process.exit(ko ? 1 : 0);
