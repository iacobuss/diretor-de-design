#!/usr/bin/env node
// Confere uma página como um diretor confere antes de mostrar:
// prints em 390, 360 e 1440, rolagem lateral, erros de console, imagens quebradas,
// título/descrição/og:image e foco visível no primeiro botão ou link.
// Uso: node scripts/checar.mjs <url ou arquivo.html> [pasta-de-saida]
// Precisa do Playwright (npm i -D playwright; npx playwright install chromium).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// require comum aceita NODE_PATH (útil quando o Playwright está instalado globalmente)
const { chromium } = createRequire(import.meta.url)('playwright');

const alvo = process.argv[2];
if (!alvo) { console.error('Uso: node scripts/checar.mjs <url|arquivo.html> [saida]'); process.exit(1); }
const url = /^https?:|^file:/.test(alvo) ? alvo : pathToFileURL(resolve(alvo)).href;
const saida = process.argv[3] || 'checagem';
mkdirSync(saida, { recursive: true });

const telas = [
  { nome: 'celular-390', width: 390, height: 844, mobile: true },
  { nome: 'celular-360', width: 360, height: 740, mobile: true },
  { nome: 'computador-1440', width: 1440, height: 900, mobile: false },
];

const nav = await chromium.launch();
let falhas = 0;
for (const t of telas) {
  const ctx = await nav.newContext({ viewport: { width: t.width, height: t.height }, isMobile: t.mobile, hasTouch: t.mobile, deviceScaleFactor: 1 });
  const pag = await ctx.newPage();
  const erros = [];
  pag.on('pageerror', e => erros.push('JS: ' + e.message));
  pag.on('console', m => { if (m.type() === 'error') erros.push('console: ' + m.text()); });
  pag.on('requestfailed', r => erros.push('falhou: ' + r.url()));
  await pag.goto(url, { waitUntil: 'networkidle' }).catch(e => erros.push('abrir: ' + e.message));
  // rola até o fim para disparar carregamentos tardios e animações de entrada
  await pag.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
  await pag.waitForTimeout(600);
  const r = await pag.evaluate(() => {
    const largura = document.documentElement.clientWidth;
    const lateral = document.documentElement.scrollWidth > largura + 1;
    const vazando = [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.width && (b.right > largura + 1 || b.left < -1) && getComputedStyle(el).position !== 'fixed'; }).slice(0, 5).map(el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
    const quebradas = [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src).slice(0, 5);
    const semAlt = [...document.images].filter(i => !i.hasAttribute('alt')).length;
    const h1 = document.querySelectorAll('h1').length;
    const meta = n => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.content || '';
    const pequenos = [...document.querySelectorAll('a,button,input,select,textarea,[role=button]')].filter(el => { const b = el.getBoundingClientRect(); return b.width && b.height && (b.height < 32 || b.width < 32); }).length;
    return { lateral, vazando, quebradas, semAlt, h1, titulo: document.title, descricao: meta('description'), og: meta('og:image'), pequenos };
  });
  // foco visível: tab no primeiro interativo e compara o estilo
  await pag.keyboard.press('Tab');
  const foco = await pag.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return null; const s = getComputedStyle(a); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 || s.boxShadow !== 'none'; });
  await pag.screenshot({ path: `${saida}/${t.nome}.png`, fullPage: true });
  await pag.screenshot({ path: `${saida}/${t.nome}-primeira-tela.png` });
  const avisos = [];
  if (r.lateral) avisos.push('ROLAGEM LATERAL: ' + r.vazando.join(', '));
  if (r.quebradas.length) avisos.push('imagens quebradas: ' + r.quebradas.join(', '));
  if (r.semAlt) avisos.push(`${r.semAlt} imagem(ns) sem alt`);
  if (r.h1 !== 1) avisos.push(`${r.h1} h1 (o certo é 1)`);
  if (!r.titulo) avisos.push('sem <title>');
  if (!r.descricao) avisos.push('sem meta description');
  if (!r.og) avisos.push('sem og:image');
  if (t.mobile && r.pequenos) avisos.push(`${r.pequenos} alvo(s) de toque com menos de 32 px`);
  if (foco === false) avisos.push('foco do teclado não aparece no primeiro interativo');
  avisos.push(...erros);
  falhas += avisos.length;
  console.log(`\n${t.nome} (${t.width}×${t.height})`);
  console.log(avisos.length ? avisos.map(a => '  - ' + a).join('\n') : '  ok');
  await ctx.close();
}
await nav.close();
console.log(`\nPrints em ${saida}/. Olhe-os antes de mostrar. ${falhas ? falhas + ' aviso(s).' : 'Sem avisos.'}`);
process.exit(falhas ? 2 : 0);
