// Flux RSS du Journal de terrain, pour les lecteurs de flux et les IA.
// Lit le tableau A de journal/index.astro (que la tâche bimensuelle tient à jour)
// et la date maj de chaque article : rien à maintenir à la main.
import fs from "node:fs";
import path from "node:path";

const site = "https://ese-techsolutions.com";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const dossier = path.join(process.cwd(), "src/pages/journal");
const src = (f) => fs.readFileSync(path.join(dossier, f), "utf8");

export function GET() {
  const index = src("./index.astro");
  const ligne = /^\s*\["([a-z0-9-]+)", "((?:[^"\\]|\\.)*)", "[^"]*", "((?:[^"\\]|\\.)*)"\],?$/gm;
  const items = [...index.matchAll(ligne)].map(([, slug, titre, resume]) => {
    const maj = (src(`./${slug}.astro`).match(/maj="(\d{4}-\d{2}-\d{2})"/) || [])[1];
    const url = `${site}/journal/${slug}/`;
    return `    <item>
      <title>${esc(titre)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${maj ? `<pubDate>${new Date(`${maj}T08:00:00Z`).toUTCString()}</pubDate>` : ""}
      <description>${esc(resume)}</description>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Journal de terrain · ESE</title>
    <link>${site}/journal/</link>
    <atom:link href="${site}/journal/rss.xml" rel="self" type="application/rss+xml" />
    <description>Retours d'exploitation d'ESE sur la production technique événementielle : météo, coordination, régie, sécurité.</description>
    <language>fr-FR</language>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
