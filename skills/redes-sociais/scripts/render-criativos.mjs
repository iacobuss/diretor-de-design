#!/usr/bin/env node
// Renderiza cada elemento [data-lamina] de um HTML num PNG do tamanho exato (1080×1350, 1080×1920...).
// Uso: node render-criativos.mjs <arquivo.html> [pasta-de-saida]
// O tamanho vem do próprio elemento (width/height no CSS). O nome vem de data-lamina="01-capa".
// Precisa do Playwright (npm i -D playwright).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const [arquivo, saida = 'criativos'] = process.argv.slice(2);
if (!arquivo) { console.error('Uso: node render-criativos.mjs <arquivo.html> [saida]'); process.exit(1); }
mkdirSync(saida, { recursive: true });
const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
await pag.goto(pathToFileURL(resolve(arquivo)).href, { waitUntil: 'networkidle' });
await pag.evaluate(() => document.fonts.ready);
const laminas = await pag.$$('[data-lamina]');
if (!laminas.length) { console.error('Nenhum elemento com data-lamina.'); process.exit(1); }
for (const [i, el] of laminas.entries()) {
  const nome = (await el.getAttribute('data-lamina')) || String(i + 1).padStart(2, '0');
  const caixa = await el.boundingBox();
  await el.screenshot({ path: `${saida}/${nome}.png` });
  console.log(`${saida}/${nome}.png  ${Math.round(caixa.width)}×${Math.round(caixa.height)}`);
}
await nav.close();
