// Essais du parcours d'entrée (ES1, ES2), sur un site déjà servi en local. Aucun envoi : tout ce qui n'est pas GET est bloqué.
// PLAYWRIGHT=/chemin/vers/un/dossier/avec/node_modules MSG_CHROME=... node scripts/essais/parcours.mjs http://127.0.0.1:8161
import { createRequire } from "node:module";
const { chromium } = createRequire((process.env.PLAYWRIGHT || process.cwd()) + "/")("playwright-core");
const U = process.argv[2] || "http://127.0.0.1:8161";
const nav = await chromium.launch({ executablePath: process.env.MSG_CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
let ok = 0, ko = 0;
const vrai = (c, m) => { if (!c) throw new Error(m); };
async function page(opt = {}) {
  const c = await nav.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", ...opt });
  const p = await c.newPage(); p.bloques = []; p.erreurs = [];
  await c.route("**/*", (r) => { const q = r.request(); if (q.method() !== "GET" || !q.url().startsWith(U)) { p.bloques.push(q.method() + " " + q.url()); return r.abort(); } return r.continue(); });
  p.on("pageerror", (e) => p.erreurs.push(e.message));
  p.on("console", (m) => { if (/Content Security Policy/i.test(m.text())) p.erreurs.push(m.text()); });
  p.setDefaultTimeout(8000); return p;
}
async function essai(nom, f) { try { await f(); ok++; console.log("OK    " + nom); } catch (e) { ko++; console.log("ÉCHEC " + nom + " : " + e.message.split("\n")[0]); } }
const etat = (p) => p.evaluate(() => ({ f: [...document.querySelectorAll("input[name=format]")].findIndex((x) => x.checked), t: [...document.querySelectorAll("input[name=prestations]")].map((x, i) => (x.checked ? i : -1)).filter((i) => i >= 0).join() }));
// Attend une adresse par un test explicite (les « ? » des motifs génériques sont ambigus).
const vers = (p, bout, timeout = 8000) => p.waitForFunction((b) => (location.pathname.replace(/\/$/, "") + location.search).includes(b) && document.readyState !== "loading", bout, { timeout });
const CHOIX = [[2, "0,3"], [0, ""], [1, ""]];

for (const [l, b] of [["FR", ""], ["EN", "/en"]]) for (const [w, h] of [[390, 844], [1440, 900]]) {
  await essai(`${l} ${w} : les trois besoins et la question dans le premier écran`, async () => {
    const p = await page({ viewport: { width: w, height: h } }); await p.goto(U + b + "/");
    const r = await p.locator(".besoins div a").evaluateAll((a) => a.map((x) => { const q = x.getBoundingClientRect(); return [q.top, q.bottom, q.height]; }));
    vrai(r.length === 3, "entrées : " + r.length); vrai(r.every((q) => q[0] >= 0 && q[1] <= h && q[2] >= 44), JSON.stringify(r));
    vrai(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "débordement"); vrai(!p.erreurs.length, p.erreurs[0]);
    vrai(await p.locator(".five a").count() === 5, "les cinq temps ont disparu");
  });
  await essai(`${l} ${w} : chaque format se coche, retour arrière puis nouveau choix`, async () => {
    const p = await page({ viewport: { width: w, height: h } }); await p.goto(U + b + "/");
    for (let i = 0; i < 3; i++) {
      await p.locator(".besoins div a").nth(i).click(); await vers(p, "/contact?");
      let e = await etat(p); vrai(e.f === CHOIX[i][0] && e.t === CHOIX[i][1], `choix ${i} : ${JSON.stringify(e)}`);
      await p.goBack(); await p.waitForURL((u) => !u.pathname.includes("contact")); await p.goForward(); await vers(p, "/contact?");
      e = await etat(p); vrai(e.f === CHOIX[i][0] && e.t === CHOIX[i][1], `après retour ${i} : ${JSON.stringify(e)}`);
      await p.goBack(); await p.waitForURL((u) => !u.pathname.includes("contact"));
    }
    await p.locator(".besoins .annee").click(); await vers(p, "/contact?"); vrai((await etat(p)).f === 3, "année");
  });
}
await essai("clavier : on atteint et on ouvre chaque entrée", async () => {
  const p = await page({ viewport: { width: 1440, height: 900 } }); await p.goto(U + "/");
  let n = 0; for (; n < 40; n++) { await p.keyboard.press("Tab"); if (await p.evaluate(() => document.activeElement.matches(".besoins div a"))) break; }
  vrai(n < 40, "jamais atteint"); const s = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle); vrai(s !== "none", "focus invisible");
  await p.keyboard.press("Tab"); await p.keyboard.press("Enter"); await vers(p, "/contact?format=renfort"); console.log("      tabulations avant la première entrée : " + (n + 1));
});
await essai("sans JavaScript : les liens mènent à un formulaire lisible (choix non précoché)", async () => {
  const p = await page({ javaScriptEnabled: false }); await p.goto(U + "/"); await p.locator(".besoins div a").first().click(); await p.waitForURL((u) => u.pathname.includes("/contact"));
  vrai(await p.locator("#contact-form").isVisible(), "formulaire caché");
});
await essai("réseau lent (400 kb/s) : les entrées répondent", async () => {
  const p = await page(); const c = await p.context().newCDPSession(p); await c.send("Network.enable"); await c.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: 5e4, uploadThroughput: 5e4 });
  const t = Date.now(); await p.goto(U + "/", { waitUntil: "commit" }); await p.locator(".besoins div a").first().waitFor({ timeout: 25000 }); console.log("      visible en " + (Date.now() - t) + " ms"); await p.locator(".besoins div a").nth(2).click({ timeout: 25000 }); await vers(p, "/contact?format=mission", 25000);
});
await essai("formulaire vide : erreurs affichées, rien n'est envoyé", async () => {
  const p = await page(); await p.goto(U + "/contact?format=renfort"); await p.locator("#contact-form button[type=submit]").click();
  vrai(await p.locator("#err-projet").isVisible(), "erreur absente"); vrai(!p.bloques.some((x) => x.startsWith("POST")), "envoi tenté");
});
for (const [l, b] of [["FR", ""], ["EN", "/en"]]) await essai(`${l} : six cartes au doigt, mission publiée puis devis avec la bonne prestation`, async () => {
  const p = await page({ hasTouch: true, isMobile: true }); await p.goto(U + b + "/metiers");
  vrai(await p.locator(".mpaire").count() === 6, "cartes"); let n = 0;
  for (let i = 0; i < 6; i++) {
    const c = p.locator(".mpaire").nth(i), slug = (await c.locator(".mcard").getAttribute("href")).split("/").filter(Boolean).pop();
    if (await c.locator(".mission").count()) {
      n++; await c.locator(".ml a").first().tap(); await vers(p, "/references/"); vrai(await p.locator("h1").count() === 1, "fiche"); await p.goBack(); await p.waitForURL((u) => /\/metiers\/?$/.test(u.pathname));
      await c.locator(".ml a").nth(1).tap(); await vers(p, "/contact?type=" + slug); vrai((await etat(p)).t === String(["direction-technique", "bureau-etudes", "design-lumiere", "regie-generale", "stage-management", "expertise-securite"].indexOf(slug)), slug); await p.goBack(); await p.waitForURL((u) => /\/metiers\/?$/.test(u.pathname));
    }
    await c.locator(".mcard h2").tap(); await vers(p, "/metiers/" + slug); await p.goBack(); await p.waitForURL((u) => /\/metiers\/?$/.test(u.pathname));
  }
  vrai(n === 5, "missions : " + n);
});
await essai("six cartes au clavier, dans l'ordre carte, mission, devis", async () => {
  const p = await page({ viewport: { width: 1440, height: 900 } }); await p.goto(U + "/metiers"); await p.locator(".mpaire .mcard").first().focus(); const v = [];
  for (let i = 0; i < 16; i++) { v.push(await p.evaluate(() => document.activeElement.closest(".mpaire") ? 1 : 0)); await p.keyboard.press("Tab"); }
  vrai(v.every(Boolean), "ordre : " + v.join("")); });
await essai("en-tête de 320 à 820 : logo, langue et menu entiers, sans chevauchement (FR, EN, contact)", async () => {
  for (const w of [320, 340, 360, 375, 390, 414, 768, 820]) for (const u of ["/", "/en", "/contact"]) {
    const p = await page({ viewport: { width: w, height: 800 } }); await p.goto(U + u);
    const [l, g, m] = await p.evaluate(() => [".hdr .lockup span", ".hdr .lang", ".hdr .menu-btn"].map((s) => { const e = document.querySelector(s), b = e.getBoundingClientRect(); return [b.left, b.left + Math.max(b.width, e.scrollWidth)]; }));
    vrai(l[1] <= g[0] + 1 && g[1] <= m[0] + 1 && m[1] <= w, `${u} à ${w} : ${JSON.stringify([l, g, m])}`); await p.context().close();
  }
});
await essai("aucun débordement à 360, 820 et 1024, accueil et métiers", async () => {
  for (const w of [360, 820, 1024]) for (const u of ["/", "/en", "/metiers"]) { const p = await page({ viewport: { width: w, height: 800 } }); await p.goto(U + u); vrai(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), w + " " + u); await p.context().close(); }
});
console.log(`${ok} réussis, ${ko} échec(s)`); await nav.close(); process.exit(ko ? 1 : 0);
