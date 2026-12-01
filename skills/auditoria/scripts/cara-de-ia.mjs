#!/usr/bin/env node
// Detector de "cara de site feito por IA".
// Abre a página num navegador e procura, no DOM e nos estilos calculados, os sinais que designers e estudos
// apontam como padrão de IA (fontes de sempre, roxo, degradê, brilho, herói centralizado com selo, cartões com
// ícone, faixa de números, texto genérico...). Cada sinal vale 1. É a mesma ideia do levantamento de Adrian
// Krebs em 1.590 páginas do Show HN (2026): checagens determinísticas, sem IA julgando print.
//
//   0 ou 1 sinal   limpa      (um padrão isolado pode ser escolha)
//   2 ou 3 sinais  leve       (começa a parecer template)
//   4 ou mais      forte      (cara de IA: trava a nota em 69)
//
// Uso: node cara-de-ia.mjs <url|arquivo.html> [--json]
// Cada sinal tem uma regra em regras/ia-*.md (campo "detector") com o porquê e o que fazer no lugar.
import { createRequire } from 'node:module';
import { resolve, dirname, join } from 'node:path';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

// id do sinal -> regra (lida do campo "detector" das regras, para nunca sair do lugar)
export const SINAIS = ['fonte-padrao', 'fonte-da-moda', 'roxo-padrao', 'degrade', 'brilho-colorido', 'vidro', 'heroi-centralizado',
  'selo-acima-do-titulo', 'rotulo-acima', 'borda-lateral', 'cartoes-com-icone', 'faixa-de-numeros', 'passos-123', 'tudo-em-cartao',
  'escuro-cinza', 'emoji-icone', 'palavra-destacada', 'texto-generico', 'titulo-em-fragmentos', 'travessao', 'aparece-em-tudo'];
export function regrasDosSinais() {
  const pasta = join(dirname(fileURLToPath(import.meta.url)), '..', 'regras');
  const mapa = { 'fonte-da-moda': 'ia-fonte-padrao' };
  for (const f of readdirSync(pasta).filter(f => f.endsWith('.md') && !f.startsWith('_'))) {
    const m = readFileSync(join(pasta, f), 'utf8').match(/^detector:\s*(\S+)/m); if (m) mapa[m[1]] = f.replace(/\.md$/, '');
  }
  return mapa;
}

export const FAIXAS_IA = [[4, 'forte'], [2, 'leve'], [0, 'limpa']];
export const faixaIA = n => FAIXAS_IA.find(([min]) => n >= min)[1];

// Roda dentro do navegador, depois de a página carregar (antes de rolar).
export function sinaisDeIA() {
  const sinais = [];
  const add = (id, detalhe) => sinais.push({ id, detalhe });
  const vh = innerHeight;
  const todos = [...document.body.querySelectorAll('*')];
  const visivel = el => { const s = getComputedStyle(el), b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
  const rgb = c => { const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const hsl = ({ r, g, b }) => {
    r /= 255; g /= 255; b /= 255; const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
    if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h;
    if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    return { h: (h * 60 + 360) % 360, s, l };
  };
  const cores = txt => [...String(txt).matchAll(/rgba?\([^)]+\)/g)].map(m => rgb(m[0])).filter(Boolean);
  const viva = c => { const x = hsl(c); return c.a > 0.15 && x.s > 0.35 && x.l > 0.15 && x.l < 0.9; };
  const roxa = c => { const x = hsl(c); return viva(c) && x.h >= 235 && x.h <= 290; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const texto = el => (el.innerText || el.textContent || '').trim();
  const familia = el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase();
  const h1 = [...document.querySelectorAll('h1')].find(visivel);
  const corpoTam = (() => { const p = [...document.querySelectorAll('p')].find(visivel); return p ? parseFloat(getComputedStyle(p).fontSize) : 16; })();

  // 1. Fontes de sempre (primeira linha) e as que viraram moda quando a primeira foi proibida (segunda linha)
  const PADRAO = ['inter', 'roboto', 'arial', 'helvetica', 'helvetica neue', 'open sans', 'lato', 'poppins', 'montserrat', 'system-ui', '-apple-system', 'blinkmacsystemfont', 'segoe ui', 'sans-serif'];
  const MODA = ['space grotesk', 'geist', 'instrument serif', 'playfair display', 'cormorant garamond', 'cormorant', 'dm sans', 'plus jakarta sans', 'outfit', 'manrope', 'satoshi', 'sora', 'clash display'];
  const fontesTitulo = [...document.querySelectorAll('h1,h2')].filter(visivel).map(familia);
  const fonteCorpo = (() => { const p = [...document.querySelectorAll('p')].find(visivel); return p ? familia(p) : ''; })();
  const ft = fontesTitulo[0] || '';
  if (PADRAO.includes(ft) && (PADRAO.includes(fonteCorpo) || !fonteCorpo)) add('fonte-padrao', `títulos e corpo em ${ft}: a fonte que todo gerador escolhe`);
  else if (MODA.includes(ft) || (PADRAO.includes(ft) && MODA.includes(fonteCorpo))) add('fonte-da-moda', `título em ${ft}${fonteCorpo ? ', corpo em ' + fonteCorpo : ''}: fonte da moda dos geradores`);

  // 2. Roxo/índigo como acento (o bg-indigo-500 que o Tailwind UI espalhou) e 3. degradê
  const acentos = [];
  for (const el of document.querySelectorAll('a,button,[role=button],h1,h2,h1 *,h2 *')) {
    if (!visivel(el)) continue; const s = getComputedStyle(el);
    for (const c of [rgb(s.backgroundColor), rgb(s.color), rgb(s.borderTopColor)]) if (c && viva(c)) acentos.push(c);
    acentos.push(...cores(s.backgroundImage).filter(viva));
  }
  let degrade = 0, degradeRoxo = 0, textoDegrade = 0;
  for (const el of todos) {
    const s = getComputedStyle(el);
    if (/gradient/.test(s.backgroundImage)) {
      const cs = cores(s.backgroundImage).filter(viva); const hs = new Set(cs.map(c => Math.round(hsl(c).h / 25)));
      if (cs.length >= 2 && hs.size >= 2 && el.getBoundingClientRect().width > 120) { degrade++; if (cs.some(roxa)) degradeRoxo++; }
      if (/text/.test(s.webkitBackgroundClip || s.backgroundClip || '')) textoDegrade++;
    }
  }
  const roxos = acentos.filter(roxa).length;
  if (roxos >= 2 || degradeRoxo) add('roxo-padrao', `${roxos} acento(s) roxo/índigo${degradeRoxo ? ` e ${degradeRoxo} degradê(s) com roxo` : ''}`);
  if (degrade >= 2 || textoDegrade) add('degrade', `${degrade} degradê(s) colorido(s)${textoDegrade ? ` e ${textoDegrade} texto(s) em degradê` : ''}`);

  // 4. Brilho colorido (sombra colorida grande, glow) e 5. vidro
  let brilho = 0, vidro = 0;
  for (const el of todos) {
    const s = getComputedStyle(el);
    for (const parte of String(s.boxShadow + ',' + s.textShadow).split(/,(?![^(]*\))/)) {
      const c = rgb(parte); const nums = (parte.replace(/rgba?\([^)]*\)/, '').match(/-?\d+(\.\d+)?px/g) || []).map(parseFloat);
      if (c && viva(c) && (nums[2] || 0) >= 16) { brilho++; break; }
    }
    if (/blur/.test(s.backdropFilter || s.webkitBackdropFilter || '')) vidro++;
  }
  if (brilho >= 2) add('brilho-colorido', `${brilho} elemento(s) com sombra colorida que brilha`);
  if (vidro >= 2) add('vidro', `${vidro} superfícies de vidro (backdrop-filter: blur)`);

  // 6. Herói centralizado com selo acima do título e dois botões
  if (h1 && h1.getBoundingClientRect().top < vh) {
    const s = getComputedStyle(h1); const b = h1.getBoundingClientRect();
    const pai = getComputedStyle(h1.parentElement);
    const centro = s.textAlign === 'center' || (/flex|grid/.test(pai.display) && /center/.test(pai.alignItems + pai.justifyItems) && pai.flexDirection !== 'row');
    const bloco = h1.closest('section,header,main,div') || h1.parentElement;
    const botoes = [...bloco.querySelectorAll('a,button')].filter(a => visivel(a) && a.getBoundingClientRect().top < vh * 1.1 && a.getBoundingClientRect().top > b.top);
    if (centro && innerWidth >= 900 && botoes.length >= 1) add('heroi-centralizado', `título, frase e ${botoes.length} botão(ões) empilhados no centro`);
    // selo: pílula pequena logo acima do h1
    let ant = h1.previousElementSibling || h1.parentElement?.previousElementSibling;
    if (ant && visivel(ant)) {
      const sa = getComputedStyle(ant); const ba = ant.getBoundingClientRect();
      const pilula = ba.height < 44 && texto(ant).length < 60 && (parseFloat(sa.borderTopLeftRadius) >= 10 || /pill|badge|chip|tag/.test(ant.className));
      const temFundo = (rgb(sa.backgroundColor)?.a || 0) > 0.05 || parseFloat(sa.borderTopWidth) > 0;
      if (pilula && temFundo) add('selo-acima-do-titulo', `selo "${texto(ant).slice(0, 30)}" acima do título`);
      else if (sa.textTransform === 'uppercase' && parseFloat(sa.fontSize) <= 14 && parseFloat(sa.letterSpacing) > 0.5) add('rotulo-acima', `rótulo "${texto(ant).slice(0, 30)}" em caixa alta acima do título`);
    }
  }

  // 7. Rótulos em caixa alta espaçados acima de vários títulos (eyebrow)
  let rotulos = 0;
  for (const h of document.querySelectorAll('h2,h3')) {
    const a = h.previousElementSibling; if (!a || !visivel(a)) continue; const s = getComputedStyle(a);
    if (s.textTransform === 'uppercase' && parseFloat(s.fontSize) <= 14 && parseFloat(s.letterSpacing) > 0.5 && texto(a).length < 40) rotulos++;
  }
  if (rotulos >= 2 && !sinais.some(x => x.id === 'rotulo-acima')) add('rotulo-acima', `${rotulos} rótulos em caixa alta acima dos títulos`);

  // 8. Cartões com borda colorida só de um lado
  const bordaLado = todos.filter(el => {
    const s = getComputedStyle(el); const l = parseFloat(s.borderLeftWidth), t = parseFloat(s.borderTopWidth), r = parseFloat(s.borderRightWidth);
    const lado = (l >= 2 && r < 1) ? rgb(s.borderLeftColor) : (t >= 2 && r < 1 && parseFloat(s.borderBottomWidth) < 1) ? rgb(s.borderTopColor) : null;
    return lado && viva(lado) && el.getBoundingClientRect().height > 40 && el.tagName !== 'BLOCKQUOTE';
  }).length;
  if (bordaLado >= 2) add('borda-lateral', `${bordaLado} cartões com borda colorida de um lado só`);

  // 9. Grupos de cartões iguais com ícone em cima e 10. faixa de números grandes
  let gruposIcone = 0, faixaNumeros = 0, passos = 0;
  for (const pai of todos) {
    const filhos = [...pai.children].filter(visivel); if (filhos.length < 3 || filhos.length > 8) continue;
    const assinatura = f => f.tagName + '.' + (typeof f.className === 'string' ? f.className.split(' ')[0] : '');
    const iguais = filhos.filter(f => assinatura(f) === assinatura(filhos[0]));
    if (iguais.length < 3) continue;
    const comIcone = iguais.filter(f => { const p = f.querySelector('svg,img,i,[class*=icon],[class*=Icon]'); const h = f.querySelector('h2,h3,h4,strong'); if (!p || !h) return false; const bp = p.getBoundingClientRect(), bh = h.getBoundingClientRect(); return bp.height > 0 && bp.height <= 64 && bp.top <= bh.top; }).length
      + iguais.filter(f => /^\p{Extended_Pictographic}/u.test(texto(f))).length;
    if (comIcone >= 3) gruposIcone++;
    const numeros = iguais.filter(f => { const t = texto(f); const prim = f.querySelector('*') || f; return /^[+~]?\s?\d[\d.,/]*\s?(%|k|x|mil|mi|h|min|s)?\+?(\s|$)/i.test(t) && parseFloat(getComputedStyle(prim).fontSize) >= corpoTam * 1.6; }).length;
    if (numeros >= 3) faixaNumeros++;
    const seq = iguais.map(f => texto(f).match(/^(passo\s*|step\s*|etapa\s*)?0?(\d)\b/i)?.[2]).filter(Boolean);
    if (seq.length >= 3 && seq.slice(0, 3).join('') === '123') passos++;
  }
  if (gruposIcone) add('cartoes-com-icone', `${gruposIcone} grupo(s) de cartões iguais com ícone em cima`);
  if (faixaNumeros) add('faixa-de-numeros', `${faixaNumeros} faixa(s) de números grandes lado a lado`);
  if (passos) add('passos-123', `${passos} sequência(s) 1, 2, 3 de "como funciona"`);

  // 11. Tudo em cartão: muitas caixas arredondadas com borda fina ou sombra suave
  const cartoes = todos.filter(el => {
    const s = getComputedStyle(el); const b = el.getBoundingClientRect();
    return b.width > 160 && b.height > 80 && parseFloat(s.borderTopLeftRadius) >= 8 && (s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) >= 1) && !el.querySelector('img:only-child');
  });
  const aninhados = cartoes.filter(c => cartoes.some(o => o !== c && o.contains(c))).length;
  if (cartoes.length >= 10 || aninhados >= 2) add('tudo-em-cartao', `${cartoes.length} caixas arredondadas com borda ou sombra${aninhados ? `, ${aninhados} dentro de outra` : ''}`);

  // 12. Escuro por padrão com corpo cinza médio
  const fundo = rgb(getComputedStyle(document.body).backgroundColor);
  const fundoHtml = rgb(getComputedStyle(document.documentElement).backgroundColor);
  const f = fundo && fundo.a > 0.5 ? fundo : fundoHtml;
  if (f && lum(f) < 0.03) {
    const p = [...document.querySelectorAll('p')].filter(visivel).slice(0, 8);
    const cinzas = p.filter(x => { const c = rgb(getComputedStyle(x).color); if (!c) return false; const r = (lum(c) + 0.05) / (lum(f) + 0.05); return r < 9 && hsl(c).s < 0.15; }).length;
    if (p.length && cinzas >= Math.ceil(p.length / 2)) add('escuro-cinza', `fundo quase preto com ${cinzas} parágrafo(s) em cinza médio`);
  }

  // 13. Emoji como ícone e 14. palavra do título em itálico ou serifa de destaque
  const emojis = [...document.querySelectorAll('h1,h2,h3,h4,li,button,a,nav *')].filter(el => visivel(el) && /^\p{Extended_Pictographic}/u.test(texto(el))).length;
  if (emojis >= 2) add('emoji-icone', `${emojis} emoji(s) no lugar de ícone`);
  if (h1) {
    const fh = familia(h1);
    const destaque = [...h1.querySelectorAll('em,i,span,mark')].find(e => { const s = getComputedStyle(e); return s.fontStyle === 'italic' || familia(e) !== fh || (rgb(s.color) && viva(rgb(s.color)) && !viva(rgb(getComputedStyle(h1).color) || { r: 0, g: 0, b: 0, a: 0 })); });
    if (destaque) add('palavra-destacada', `"${texto(destaque).slice(0, 30)}" destacada no título por itálico, outra fonte ou cor`);
  }

  // 15. Texto genérico, 16. título em fragmentos e 17. travessão demais
  const corpo = document.body.innerText || '';
  const GENERICO = /\b(eleve|potencialize|transforme|revolucione|impulsione|desbloqueie|alavanque|turbine|maximize|simplifique)\s+(o|a|os|as|seu|sua|seus|suas)\b|soluç(ão|ões)\s+(inovador|complet|integrad|personalizad|sob medida)\w*|experiência(s)?\s+(única|incrível|excepcional|inesquecível)|próximo nível|sem (complicação|enrolação|frescura|mistério|burocracia)|tudo (o )?que você precisa|feito para (quem|você)|supercharge|seamless(ly)?|unlock (your|the)|elevate your|take (your|it) to the next level|all-in-one|built for (teams|you)|ship (faster|smarter)|game[- ]chang/gi;
  const gen = [...corpo.matchAll(GENERICO)].map(m => m[0].toLowerCase());
  if (gen.length >= 2) add('texto-generico', `frases de template: ${[...new Set(gen)].slice(0, 4).map(x => '"' + x + '"').join(', ')}`);
  const fragmentos = [...document.querySelectorAll('h1,h2')].filter(h => { const partes = texto(h).split(/(?<=\.)\s+/).filter(Boolean); return partes.length >= 2 && partes.every(p => p.split(/\s+/).length <= 3 && /\.$/.test(p)); }).length;
  if (fragmentos) add('titulo-em-fragmentos', `${fragmentos} título(s) em frases curtas com ponto ("Rápido. Simples.")`);
  const travessoes = (corpo.match(/\s—\s/g) || []).length;
  const palavras = corpo.split(/\s+/).length;
  if (travessoes >= 3 && travessoes / palavras > 1 / 250) add('travessao', `${travessoes} travessões no texto (tique de texto de IA)`);

  // 18. "Sobe e aparece" em tudo: muitos blocos escondidos abaixo da dobra esperando a rolagem
  const escondidos = todos.filter(el => { const b = el.getBoundingClientRect(); if (b.top < vh || !texto(el)) return false; const s = getComputedStyle(el); return parseFloat(s.opacity) < 0.05 && el.children.length; }).length;
  if (escondidos >= 4) add('aparece-em-tudo', `${escondidos} blocos invisíveis esperando a rolagem para aparecer`);

  return { sinais, total: sinais.length };
}

async function rodar(alvo) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const url = /^https?:|^file:/.test(alvo) ? alvo : pathToFileURL(resolve(alvo)).href;
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await pag.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  await pag.waitForTimeout(400);
  const r = await pag.evaluate(sinaisDeIA);
  await nav.close();
  const regras = regrasDosSinais();
  return { ...r, sinais: r.sinais.map(x => ({ ...x, regra: regras[x.id] })), faixa: faixaIA(r.total) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const alvo = process.argv.slice(2).find(a => !a.startsWith('--'));
  if (!alvo) { console.error('Uso: node cara-de-ia.mjs <url|arquivo.html> [--json]'); process.exit(2); }
  const r = await rodar(alvo);
  if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`Cara de IA: ${r.total} sinal(is), ${r.faixa}.`);
    for (const s of r.sinais) console.log(`  - ${s.id}: ${s.detalhe}  (regra ${s.regra})`);
  }
  process.exit(r.total >= 4 ? 1 : 0);
}
