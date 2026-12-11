import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Liens internes avec barre finale, comme la balise canonical et le sitemap.
// Sans elle, Google voit deux adresses par page (/contact et /contact/) : 39 doublons relevés le 11/12/2026.
// Les sources gardent leur forme courte ; on corrige les href des pages construites. Les scripts ne sont pas touchés (empreintes CSP intactes).
const barreFinale = () => ({
  name: "barre-finale",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const racine = fileURLToPath(dir);
      const estPage = (p) => fs.existsSync(path.join(racine, p, "index.html"));
      const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(path.join(d, f.name)) : f.name.endsWith(".html") ? [path.join(d, f.name)] : []));
      for (const f of walk(racine)) {
        const s = fs.readFileSync(f, "utf8");
        const t = s.replace(/href="(\/[^"?#]*?)([?#][^"]*)?"/g, (m, p, suite = "") => (p !== "/" && !p.endsWith("/") && !path.extname(p) && estPage(p) ? `href="${p}/${suite}"` : m));
        if (t !== s) fs.writeFileSync(f, t);
      }
    },
  },
});

// https://astro.build/config
export default defineConfig({
  site: "https://ese-techsolutions.com",
  integrations: [sitemap(), barreFinale()],
  // Astro 7 applique par défaut les règles d'espaces du JSX, qui collent des mots entre balises : on garde la compression sans perte.
  compressHTML: true,
});
