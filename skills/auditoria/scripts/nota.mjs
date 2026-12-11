#!/usr/bin/env node
// Nota do diretor: mede a página aberta num navegador de verdade (celular 390 e 360, computador 1440),
// dá uma nota de 0 a 10 para cada uma de 8 categorias e uma nota geral de 0 a 100.
// É a metade "medível" da avaliação. A outra metade (ideia, público, gosto) vem do júri: o agente
// `critico` preenche skills/critica/RUBRICA.md num arquivo juri.json, e este script junta as duas.
//
// Uso:
//   node nota.mjs <url|arquivo.html>                      nota medida, relatório no terminal
//   node nota.mjs <alvo> --saida design/notas             grava nota.json, nota.md e os prints
//   node nota.mjs <alvo> --juri juri.json                 junta a nota do júri (40% medida, 60% júri)
//   node nota.mjs <alvo> --json                           só o JSON na saída padrão
//   node nota.mjs <alvo> --min 80                         sai com código 1 se a nota final ficar abaixo
//
// Precisa do Playwright (npm i -D playwright; npx playwright install chromium).
// Cada verificação diz de onde vem o limite (WCAG 2.2, web.dev, regras do diretor) em CRITERIOS.md.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { extname as ext } from 'node:path';
import { verificar } from './lint.mjs';
import { sinaisDeIA, faixaIA, regrasDosSinais } from './cara-de-ia.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- pesos
// Somam 100. Mudou um peso? Atualize CRITERIOS.md e o teste.
export const CATEGORIAS = {
  'primeira-tela': { peso: 15, nome: 'Primeira tela' },
  celular: { peso: 15, nome: 'Celular' },
  leitura: { peso: 15, nome: 'Leitura e contraste' },
  acesso: { peso: 15, nome: 'Acessibilidade' },
  sistema: { peso: 10, nome: 'Sistema visual' },
  desempenho: { peso: 5, nome: 'Desempenho' },
  acabamento: { peso: 10, nome: 'Acabamento técnico' },
  ia: { peso: 15, nome: 'Cara de IA e tiques' },
};

// Eixos do júri (RUBRICA.md), nota 1 a 5. Somam 100.
export const EIXOS = {
  publico: 15, ideia: 15, hierarquia: 10, tipografia: 10, cor: 10,
  composicao: 10, imagem: 10, texto: 10, movimento: 5, acabamento: 5,
};

// Travas: uma só segura a nota final em 69, por melhor que seja o resto (como o piso do Hallmark).
export const TETO_TRAVA = 69;

export const FAIXAS = [
  [93, 'nível de prêmio'], [85, 'pronto para mostrar'], [75, 'bom, falta acabamento'],
  [60, 'corrigir antes de mostrar'], [0, 'refazer'],
];
export const faixa = n => FAIXAS.find(([min]) => n >= min)[1];

// ---------------------------------------------------------------- medição na página
// Roda dentro do navegador. Devolve números crus; quem dá nota é o Node.
function medir() {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const visivel = el => {
    const s = getComputedStyle(el); const b = el.getBoundingClientRect();
    return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05;
  };
  const rgba = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mistura = (cima, baixo) => { const a = cima[3]; return [0, 1, 2].map(i => cima[i] * a + baixo[i] * (1 - a)).concat(1); };
  // fundo efetivo: sobe pelos pais somando as cores; foto, degradê, canvas ou vídeo atrás = não dá para medir
  const midias = [...document.querySelectorAll('canvas,video,img,svg,picture,iframe')].map(m => {
    const b = m.getBoundingClientRect(); return { m, x0: b.left + scrollX, y0: b.top + scrollY, x1: b.right + scrollX, y1: b.bottom + scrollY };
  }).filter(r => r.x1 - r.x0 > 40 && r.y1 - r.y0 > 40);
  const sobreMidia = el => {
    const b = el.getBoundingClientRect(); const x = b.left + b.width / 2 + scrollX, y = b.top + b.height / 2 + scrollY;
    return midias.some(r => !el.contains(r.m) && !r.m.contains(el) && x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1);
  };
  const fundo = el => {
    if (sobreMidia(el)) return null;
    const camadas = [];
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor); if (c && c[3] > 0) { camadas.push(c); if (c[3] >= 1) break; }
    }
    let base = [255, 255, 255, 1];
    for (const c of camadas.reverse()) base = mistura(c, base);
    return base;
  };
  const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  // elementos com texto próprio
  const comTexto = [...document.body.querySelectorAll('*')].filter(el =>
    !['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'TEMPLATE'].includes(el.tagName) &&
    [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1) && visivel(el));

  // contraste
  let cOk = 0, cTotal = 0, cSemMedida = 0; const cRuins = [];
  for (const el of comTexto) {
    const s = getComputedStyle(el); const cor = rgba(s.color); const bg = fundo(el);
    if (!cor || !bg) { cSemMedida++; continue; }
    const fg = cor[3] < 1 ? mistura(cor, bg) : cor;
    const tam = parseFloat(s.fontSize); const negrito = parseInt(s.fontWeight) >= 700;
    const grande = tam >= 24 || (tam >= 18.66 && negrito);
    const r = contraste(fg, bg); cTotal++;
    if (r >= (grande ? 3 : 4.5)) cOk++; else if (cRuins.length < 6) cRuins.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 30)}" ${r.toFixed(2)}:1`);
  }
  const h1 = document.querySelector('h1');
  let h1Contraste = null;
  if (h1 && visivel(h1)) { const bg = fundo(h1); const c = rgba(getComputedStyle(h1).color); if (bg && c) h1Contraste = contraste(c[3] < 1 ? mistura(c, bg) : c, bg); }

  // primeira tela
  const naDobra = el => { const b = el.getBoundingClientRect(); return visivel(el) && b.top < vh && b.bottom > 0; };
  const h1Dobra = !!(h1 && naDobra(h1));
  const pareceBotao = el => { const s = getComputedStyle(el); const bg = rgba(s.backgroundColor); return el.tagName === 'BUTTON' || (bg && bg[3] > 0.2) || parseFloat(s.borderTopWidth) > 0 || el.getAttribute('role') === 'button'; };
  const acoes = [...document.querySelectorAll('a[href],button,[role=button],input[type=submit]')].filter(visivel);
  const acaoDobra = acoes.some(a => naDobra(a) && pareceBotao(a) && a.textContent.trim().length > 2);
  let palavrasDobra = 0;
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());) {
    const p = n.parentElement; if (!p || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(p.tagName) || !n.textContent.trim()) continue;
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect();
    if (b.height && b.top < vh && b.bottom > 0 && visivel(p)) palavrasDobra += n.textContent.trim().split(/\s+/).length;
  }
  const h1Tam = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0;
  // quanto da primeira tela é imagem de verdade (foto, vídeo, canvas; desenho pequeno não conta)
  let areaImg = 0;
  for (const el of document.querySelectorAll('img,video,canvas,picture>img')) {
    if (!visivel(el)) continue;
    const b = el.getBoundingClientRect(); if (b.width * b.height < 4000) continue;
    const x = Math.max(0, Math.min(b.right, vw) - Math.max(b.left, 0)), y = Math.max(0, Math.min(b.bottom, vh) - Math.max(b.top, 0));
    areaImg += x * y;
  }
  const imagemDobra = Math.min(1, areaImg / (vw * vh));

  // celular: rolagem lateral e alvos de toque (link dentro de parágrafo é exceção da WCAG 2.5.8)
  const lateral = document.documentElement.scrollWidth > vw + 1;
  const vazando = lateral ? [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.width && b.right > vw + 1 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 4).map(el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '')) : [];
  let alvos = 0, alvos24 = 0, alvos44 = 0; const pequenos = [];
  for (const a of acoes) {
    const emTexto = getComputedStyle(a).display === 'inline' && a.parentElement && /^(P|LI|SPAN|EM|STRONG|SMALL|TD|DD)$/.test(a.parentElement.tagName);
    if (emTexto) continue;
    const b = a.getBoundingClientRect(); alvos++;
    if (b.width >= 24 && b.height >= 24) alvos24++; else if (pequenos.length < 5) pequenos.push(`${a.tagName.toLowerCase()} "${a.textContent.trim().slice(0, 20)}" ${Math.round(b.width)}×${Math.round(b.height)}`);
    if (b.width >= 44 && b.height >= 44) alvos44++;
  }

  // leitura: corpo e medida
  const paragrafos = [...document.querySelectorAll('p')].filter(el => visivel(el) && el.textContent.trim().length > 40);
  const tamanhos = paragrafos.map(p => parseFloat(getComputedStyle(p).fontSize)).sort((a, b) => a - b);
  const corpo = tamanhos.length ? tamanhos[Math.floor(tamanhos.length / 2)] : null;
  const medidas = []; const entrelinhas = [];
  for (const p of paragrafos) {
    const s = getComputedStyle(p); const lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.2;
    entrelinhas.push(lh / parseFloat(s.fontSize));
    // medida pela largura da caixa: um caractere médio tem cerca de meio corpo de largura
    if (p.textContent.trim().length > 80 && parseFloat(s.fontSize) <= 22) medidas.push(p.getBoundingClientRect().width / (parseFloat(s.fontSize) * 0.5));
  }

  // acessibilidade
  const lang = document.documentElement.getAttribute('lang') || '';
  const niveis = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visivel).map(h => +h.tagName[1]);
  let pulos = 0; for (let i = 1; i < niveis.length; i++) if (niveis[i] > niveis[i - 1] + 1) pulos++;
  const imgs = [...document.images];
  const semAlt = imgs.filter(i => !i.hasAttribute('alt')).length;
  const campos = [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea')];
  const semRotulo = campos.filter(c => !(c.labels && c.labels.length) && !c.getAttribute('aria-label') && !c.getAttribute('aria-labelledby')).length;
  const semNome = acoes.filter(a => !(a.textContent.trim() || a.getAttribute('aria-label') || a.getAttribute('title') || a.querySelector('img[alt]:not([alt=""]),svg title'))).length;
  const marcos = { main: !!document.querySelector('main,[role=main]'), nav: !!document.querySelector('nav,[role=navigation]') };

  // sistema visual
  const familias = new Set(), cores = new Set(), corpos = new Set();
  for (const el of comTexto) {
    const s = getComputedStyle(el);
    familias.add(s.fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase());
    corpos.add(Math.round(parseFloat(s.fontSize)));
    cores.add(s.color);
  }
  for (const el of document.body.querySelectorAll('*')) { const c = getComputedStyle(el).backgroundColor; const v = rgba(c); if (v && v[3] > 0) cores.add(c); }

  // acabamento
  const meta = n => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.content || '';
  const quebradas = imgs.filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).length;

  return {
    vw, vh, contraste: { ok: cOk, total: cTotal, semMedida: cSemMedida, ruins: cRuins, h1: h1Contraste },
    dobra: { h1: h1Dobra, acao: acaoDobra, palavras: palavrasDobra, h1Tam, imagem: imagemDobra },
    celular: { lateral, vazando, alvos, alvos24, alvos44, pequenos },
    leitura: { corpo, medidas, entrelinhas },
    acesso: { lang, h1s: document.querySelectorAll('h1').length, pulos, imgs: imgs.length, semAlt, campos: campos.length, semRotulo, semNome, acoes: acoes.length, marcos },
    sistema: { familias: [...familias], cores: cores.size, corpos: corpos.size },
    acabamento: { titulo: document.title.trim(), descricao: meta('description'), og: meta('og:image'), icone: !!document.querySelector('link[rel~="icon"]'), tema: meta('theme-color'), viewport: !!document.querySelector('meta[name=viewport]'), quebradas },
    dom: document.getElementsByTagName('*').length,
  };
}

// foco: aperta Tab até 12 vezes e compara o estilo do elemento com e sem foco
async function focoVisivel(pag) {
  let total = 0, visiveis = 0; const sem = [];
  for (let i = 0; i < 12; i++) {
    await pag.keyboard.press('Tab');
    const r = await pag.evaluate(() => {
      const a = document.activeElement; if (!a || a === document.body) return null;
      const pega = () => { const s = getComputedStyle(a); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.color, s.textDecorationLine, s.borderColor].join('|'); };
      const comFoco = pega(); const s = getComputedStyle(a);
      const contorno = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
      a.blur(); const semFoco = pega(); a.focus({ focusVisible: true });
      return { nome: a.tagName.toLowerCase() + ' "' + (a.textContent || '').trim().slice(0, 20) + '"', ok: contorno || comFoco !== semFoco };
    });
    if (!r) break; total++; if (r.ok) visiveis++; else if (sem.length < 4) sem.push(r.nome);
  }
  return { total, visiveis, sem };
}

// movimento reduzido: com a preferência ligada, rola tudo e conta texto que ficou escondido
async function textoEscondido(pag) {
  await pag.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } });
  await pag.waitForTimeout(500);
  return pag.evaluate(() => [...document.querySelectorAll('h1,h2,h3,p,li,a,button')].filter(el => {
    if (!el.textContent.trim()) return false; const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false;
    let o = 1; for (let e = el; e; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity);
    return o < 0.1 || getComputedStyle(el).visibility === 'hidden';
  }).length);
}

async function desempenho(pag) {
  return pag.evaluate(() => new Promise(ok => {
    let lcp = 0, cls = 0;
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch {}
    setTimeout(() => ok({ lcp: Math.round(lcp), cls: +cls.toFixed(3) }), 300);
  }));
}

// ---------------------------------------------------------------- notas
// Cada verificação vira um número de 0 a 1 com um peso dentro da categoria.
const faixaLinear = (v, bom, ruim) => v == null ? null : bom < ruim ? (v <= bom ? 1 : v >= ruim ? 0 : (ruim - v) / (ruim - bom)) : (v >= bom ? 1 : v <= ruim ? 0 : (v - ruim) / (bom - ruim));
const fracao = (a, b) => b ? a / b : null;

export function avaliar(m) {
  const { cel, cel360, pc, foco, escondido, perf, bytes, pedidos, erros, lint, ia } = m;
  const itens = []; const travas = [];
  const item = (cat, id, valor, peso, detalhe) => { if (valor == null) return; itens.push({ cat, id, valor: Math.max(0, Math.min(1, valor)), peso, detalhe }); };

  // primeira tela (no celular de 390, que é onde a maior parte do público chega)
  item('primeira-tela', 'titulo-visivel', cel.dobra.h1 ? 1 : 0, 3, cel.dobra.h1 ? 'h1 na primeira tela' : 'sem h1 visível na primeira tela');
  item('primeira-tela', 'acao-visivel', cel.dobra.acao ? 1 : 0, 3, cel.dobra.acao ? 'há um botão na primeira tela' : 'nenhum botão na primeira tela');
  item('primeira-tela', 'palavras', faixaLinear(cel.dobra.palavras, 80, 160), 2, `${cel.dobra.palavras} palavras na primeira tela (até 80)`);
  if (cel.dobra.imagem != null) item('primeira-tela', 'imagem', faixaLinear(cel.dobra.imagem, 0.4, 0.1), 2, `${Math.round(cel.dobra.imagem * 100)}% da primeira tela é foto ou vídeo (as páginas aprovadas em campo têm 40% ou mais; regra layout-foto-na-primeira-tela)`);
  item('primeira-tela', 'titulo-tamanho', faixaLinear(cel.dobra.h1Tam, 32, 20), 1, `título com ${Math.round(cel.dobra.h1Tam)} px no celular`);
  if (!cel.dobra.acao) travas.push('nenhuma ação na primeira tela do celular');

  // celular
  const lat = [cel, cel360].filter(t => t.celular.lateral);
  item('celular', 'sem-rolagem-lateral', lat.length ? 0 : 1, 4, lat.length ? `rolagem lateral em ${lat.map(t => t === cel ? 390 : 360).join(' e ')} px: ${lat[0].celular.vazando.join(', ')}` : 'sem rolagem lateral em 390 e 360');
  if (lat.length) travas.push('rolagem lateral no celular');
  item('celular', 'alvo-minimo', fracao(cel.celular.alvos24, cel.celular.alvos), 2, `${cel.celular.alvos24}/${cel.celular.alvos} alvos com 24 px ou mais (WCAG 2.5.8)${cel.celular.pequenos.length ? ': ' + cel.celular.pequenos.join(', ') : ''}`);
  item('celular', 'alvo-confortavel', fracao(cel.celular.alvos44, cel.celular.alvos), 2, `${cel.celular.alvos44}/${cel.celular.alvos} alvos com 44 px (o confortável para o polegar)`);
  item('celular', 'corpo-16', faixaLinear(cel.leitura.corpo, 16, 13), 2, `corpo do texto com ${cel.leitura.corpo ?? '?'} px no celular`);

  // leitura
  const cTot = cel.contraste.total + pc.contraste.total, cOk = cel.contraste.ok + pc.contraste.ok;
  item('leitura', 'contraste-aa', cTot ? faixaLinear(cOk / cTot, 1, 0.8) : null, 4, `${cOk}/${cTot} textos com contraste AA${pc.contraste.ruins.length ? ': ' + pc.contraste.ruins.slice(0, 3).join('; ') : ''}`);
  if (cel.contraste.h1 != null && cel.contraste.h1 < 3) travas.push(`título com contraste ${cel.contraste.h1.toFixed(2)}:1`);
  const sem = cel.contraste.semMedida + pc.contraste.semMedida;
  if (sem) itens.push({ cat: 'leitura', id: 'contraste-sobre-imagem', valor: null, peso: 0, detalhe: `${sem} texto(s) sobre foto ou degradê: confira no olho` });
  const med = pc.leitura.medidas; const medOk = med.filter(c => c >= 35 && c <= 90).length;
  item('leitura', 'medida', fracao(medOk, med.length), 2, med.length ? `${medOk}/${med.length} parágrafos com 35 a 90 caracteres por linha no computador` : null);
  const lh = cel.leitura.entrelinhas; const lhOk = lh.filter(x => x >= 1.35).length;
  item('leitura', 'entrelinha', fracao(lhOk, lh.length), 1, lh.length ? `${lhOk}/${lh.length} parágrafos com entrelinha 1,35 ou mais` : null);

  // acessibilidade
  const a = cel.acesso;
  item('acesso', 'idioma', a.lang ? 1 : 0, 1, a.lang ? `lang="${a.lang}"` : 'sem lang no <html>');
  item('acesso', 'um-h1', a.h1s === 1 ? 1 : 0, 1, `${a.h1s} h1`);
  item('acesso', 'ordem-titulos', a.pulos ? Math.max(0, 1 - a.pulos * 0.34) : 1, 1, a.pulos ? `${a.pulos} pulo(s) na ordem dos títulos` : 'títulos em ordem');
  item('acesso', 'alt', a.imgs ? 1 - a.semAlt / a.imgs : null, 2, a.imgs ? `${a.imgs - a.semAlt}/${a.imgs} imagens com alt` : null);
  item('acesso', 'rotulos', a.campos ? 1 - a.semRotulo / a.campos : null, 2, a.campos ? `${a.campos - a.semRotulo}/${a.campos} campos com rótulo` : null);
  item('acesso', 'nomes', a.acoes ? 1 - a.semNome / a.acoes : null, 2, a.acoes ? `${a.acoes - a.semNome}/${a.acoes} botões e links com nome` : null);
  item('acesso', 'foco', foco.total ? foco.visiveis / foco.total : 0, 3, foco.total ? `${foco.visiveis}/${foco.total} paradas do Tab com foco visível${foco.sem.length ? ': falta em ' + foco.sem.join(', ') : ''}` : 'o Tab não chega a nada');
  item('acesso', 'movimento-reduzido', escondido === 0 ? 1 : faixaLinear(escondido, 0, 6), 2, escondido ? `${escondido} texto(s) escondidos com movimento reduzido` : 'com movimento reduzido nada some');
  item('acesso', 'marcos', (a.marcos.main ? 0.5 : 0) + (a.marcos.nav || a.acoes < 4 ? 0.5 : 0), 1, `main ${a.marcos.main ? 'sim' : 'não'}, nav ${a.marcos.nav ? 'sim' : 'não'}`);

  // sistema visual (no computador, onde tudo aparece)
  const s = pc.sistema;
  const fam = s.familias.filter(f => !/^(ui-monospace|monospace|system-ui|-apple-system)$/.test(f)).length;
  item('sistema', 'familias', faixaLinear(fam, 2, 5), 2, `${fam} família(s) de letra: ${s.familias.join(', ')}`);
  item('sistema', 'cores', faixaLinear(s.cores, 12, 28), 2, `${s.cores} cores diferentes em texto e fundo`);
  item('sistema', 'escala', faixaLinear(s.corpos, 8, 16), 2, `${s.corpos} tamanhos de letra diferentes`);
  const tokens = lint.filter(x => x.id === 'tokens' || x.id === 'familias').length;
  item('sistema', 'tokens', faixaLinear(tokens, 0, 6), 1, tokens ? `${tokens} aviso(s) de cor ou fonte fora das variáveis` : 'cores e fontes em variáveis');

  // desempenho (local mede o melhor caso: rede de verdade é mais lenta)
  item('desempenho', 'peso', faixaLinear(bytes / 1e6, 1.5, 5), 3, `${(bytes / 1e6).toFixed(2)} MB baixados`);
  item('desempenho', 'pedidos', faixaLinear(pedidos, 40, 120), 1, `${pedidos} pedidos de rede`);
  item('desempenho', 'lcp', faixaLinear(perf.lcp, 2500, 4000), 2, perf.lcp ? `maior pintura em ${perf.lcp} ms (sem rede lenta)` : null);
  item('desempenho', 'cls', faixaLinear(perf.cls, 0.1, 0.25), 2, `mudança de layout ${perf.cls}`);
  item('desempenho', 'dom', faixaLinear(cel.dom, 1500, 3000), 1, `${cel.dom} elementos na página`);

  // acabamento
  const c = cel.acabamento;
  item('acabamento', 'titulo', c.titulo ? 1 : 0, 1, c.titulo ? 'tem <title>' : 'sem <title>');
  item('acabamento', 'descricao', c.descricao ? 1 : 0, 1, c.descricao ? 'tem meta description' : 'sem meta description');
  item('acabamento', 'og', c.og ? 1 : 0, 1, c.og ? 'tem og:image' : 'sem og:image (o link no WhatsApp sai sem imagem)');
  item('acabamento', 'icone', c.icone ? 1 : 0, 1, c.icone ? 'tem favicon' : 'sem favicon');
  item('acabamento', 'cor-tema', c.tema ? 1 : 0, 0.5, c.tema ? 'tem theme-color' : 'sem theme-color');
  item('acabamento', 'viewport', c.viewport ? 1 : 0, 1, c.viewport ? 'tem viewport' : 'sem meta viewport');
  item('acabamento', 'imagens', c.quebradas ? 0 : 1, 1, c.quebradas ? `${c.quebradas} imagem(ns) quebrada(s)` : 'nenhuma imagem quebrada');
  item('acabamento', 'console', faixaLinear(erros.length, 0, 4), 2, erros.length ? `${erros.length} erro(s): ${erros.slice(0, 2).join(' | ')}` : 'console limpo');
  if (erros.some(e => e.startsWith('JS:'))) travas.push('erro de JavaScript na página');

  // tiques e verdade (verificador estático no código)
  // o que já foi medido no navegador (título, alt, superfícies, fontes) não conta duas vezes
  const jaMedido = new Set(['tokens', 'familias', 'superficies', 'semantica', 'img-sem-alt']);
  const falhas = lint.filter(x => x.nivel === 'FALHA' && !jaMedido.has(x.id)), avisos = lint.filter(x => x.nivel === 'AVISO' && !jaMedido.has(x.id));
  const sinais = ia?.sinais || [];
  item('ia', 'cara-de-ia', faixaLinear(sinais.length, 0, 4), 4, `${sinais.length} sinal(is) de cara de IA (${faixaIA(sinais.length)})${sinais.length ? ': ' + sinais.map(x => x.id).join(', ') : ''}`);
  const regrasIA = regrasDosSinais();
  for (const x of sinais) itens.push({ cat: 'ia', id: 'sinal-' + x.id, valor: null, peso: 0, detalhe: `cara de IA, ${x.id}: ${x.detalhe} (regra ${regrasIA[x.id]})` });
  if (sinais.length >= 4) travas.push(`cara de IA forte (${sinais.length} sinais)`);
  item('ia', 'falhas', faixaLinear(falhas.length, 0, 5), 3, `${falhas.length} FALHA(s) do verificador${falhas.length ? ': ' + [...new Set(falhas.map(f => f.id))].join(', ') : ''}`);
  item('ia', 'avisos', faixaLinear(avisos.length, 0, 12), 1, `${avisos.length} AVISO(s)`);
  // número sem fonte só o júri confirma: o verificador avisa (metrica-suspeita) e a trava vem do juri.json

  // nota por categoria
  const categorias = {};
  for (const [id, cat] of Object.entries(CATEGORIAS)) {
    const meus = itens.filter(i => i.cat === id && i.valor != null);
    const p = meus.reduce((t, i) => t + i.peso, 0);
    const n = p ? meus.reduce((t, i) => t + i.valor * i.peso, 0) / p : 1;
    categorias[id] = { nome: cat.nome, peso: cat.peso, nota: +(n * 10).toFixed(1) };
  }
  let medida = +Object.values(categorias).reduce((t, c) => t + c.nota * c.peso / 10, 0).toFixed(1);
  const semTeto = medida;
  if (travas.length && medida > TETO_TRAVA) medida = TETO_TRAVA;
  return { medida, semTeto, categorias, itens, travas };
}

export function juntarJuri(resultado, juri) {
  const ok = Object.keys(EIXOS).filter(k => typeof juri?.eixos?.[k] === 'number');
  if (ok.length < Object.keys(EIXOS).length) throw new Error('juri.json incompleto: faltam ' + Object.keys(EIXOS).filter(k => !ok.includes(k)).join(', '));
  const jNota = +ok.reduce((t, k) => t + Math.max(1, Math.min(5, juri.eixos[k])) * 20 * EIXOS[k] / 100, 0).toFixed(1);
  const travas = [...resultado.travas, ...(juri.travas || [])];
  let final = +(0.4 * resultado.semTeto + 0.6 * jNota).toFixed(1);
  if (travas.length && final > TETO_TRAVA) final = TETO_TRAVA;
  return { ...resultado, juri: { nota: jNota, ...juri }, travas, final, faixa: faixa(final) };
}

// ---------------------------------------------------------------- relatório
export function relatorio(r, alvo) {
  const L = [];
  const final = r.final ?? r.medida;
  L.push(`# Nota do diretor: ${final}/100 (${r.final != null ? r.faixa : 'só a parte medida'})`, '', `Página: ${alvo}`, '');
  if (r.final != null) L.push(`- Medida no navegador: **${r.medida}** (40%)`, `- Júri (RUBRICA.md): **${r.juri.nota}** (60%)`, '');
  if (r.travas.length) L.push(`**Travas** (seguram a nota em ${TETO_TRAVA}): ${r.travas.join('; ')}`, '');
  L.push('| Categoria | Peso | Nota |', '|---|---|---|');
  for (const c of Object.values(r.categorias)) L.push(`| ${c.nome} | ${c.peso} | ${c.nota.toFixed(1)} |`);
  if (r.juri) {
    L.push('', '| Eixo do júri | Peso | Nota (1–5) |', '|---|---|---|');
    for (const [k, p] of Object.entries(EIXOS)) L.push(`| ${k} | ${p} | ${r.juri.eixos[k]} |`);
    if (r.juri.palavra) L.push('', `Palavra provável do público: **${r.juri.palavra}**`);
  }
  const perdas = r.itens.filter(i => i.valor != null && i.valor < 1).sort((a, b) => (1 - b.valor) * b.peso * CATEGORIAS[b.cat].peso - (1 - a.valor) * a.peso * CATEGORIAS[a.cat].peso);
  L.push('', '## Onde a nota cai (em ordem de pontos perdidos)', '');
  for (const i of perdas.slice(0, 10)) L.push(`- **${CATEGORIAS[i.cat].nome}**: ${i.detalhe}`);
  const sinais = r.itens.filter(i => i.id.startsWith('sinal-'));
  if (sinais.length) { L.push('', `## Cara de IA (${sinais.length} sinal(is); 4 ou mais travam a nota)`, ''); for (const i of sinais) L.push(`- ${i.detalhe.replace(/^cara de IA, /, '')}`); }
  const olhar = r.itens.filter(i => i.valor == null && i.detalhe && !i.id.startsWith('sinal-'));
  if (olhar.length) { L.push('', '## Para conferir no olho', ''); for (const i of olhar) L.push(`- ${i.detalhe}`); }
  if (r.final == null) L.push('', 'Falta o júri: chame o agente `critico` com os prints e `skills/critica/RUBRICA.md`, grave a resposta em juri.json e rode de novo com `--juri juri.json`.');
  return L.join('\n');
}

// ---------------------------------------------------------------- execução
// Arquivo local é servido por http em 127.0.0.1: em file:// o navegador bloqueia coisas que funcionam no ar
// (canvas com imagem, fetch, módulos), e a nota mediria um erro que o público não vê.
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
function servir(arquivo) {
  const raiz = dirname(arquivo);
  const srv = createServer((req, res) => {
    const caminho = resolve(raiz, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!caminho.startsWith(raiz) || !existsSync(caminho)) { res.writeHead(404); res.end(); return; }
    try { const corpo = readFileSync(caminho); res.writeHead(200, { 'content-type': TIPOS[ext(caminho).toLowerCase()] || 'application/octet-stream' }); res.end(corpo); }
    catch { res.writeHead(404); res.end(); }
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok({ srv, url: `http://127.0.0.1:${srv.address().port}/${encodeURIComponent(arquivo.slice(raiz.length + 1))}` })));
}

async function rodar(alvo, opc) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const local = !/^https?:/.test(alvo) && existsSync(resolve(alvo.replace(/^file:\/\//, '')));
  const servidor = local ? await servir(resolve(alvo.replace(/^file:\/\//, ''))) : null;
  const url = servidor ? servidor.url : alvo;
  const nav = await chromium.launch();
  const telas = { cel: { width: 390, height: 844, mobile: true }, cel360: { width: 360, height: 740, mobile: true }, pc: { width: 1440, height: 900, mobile: false } };
  const m = { erros: [], bytes: 0, pedidos: 0 };
  let html = '';
  for (const [nome, t] of Object.entries(telas)) {
    const ctx = await nav.newContext({ viewport: { width: t.width, height: t.height }, isMobile: t.mobile, hasTouch: t.mobile, deviceScaleFactor: 1 });
    const pag = await ctx.newPage();
    if (nome === 'cel') {
      pag.on('pageerror', e => m.erros.push('JS: ' + e.message));
      pag.on('console', x => { if (x.type() === 'error') m.erros.push('console: ' + x.text().slice(0, 120)); });
      pag.on('requestfailed', x => m.erros.push('falhou: ' + x.url().slice(-60)));
      pag.on('response', async x => { m.pedidos++; try { m.bytes += (await x.body()).length; } catch {} });
    }
    await pag.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await pag.waitForTimeout(400);
    if (nome === 'cel') { m.perf = await desempenho(pag); html = await pag.content(); }
    if (nome === 'pc') m.ia = await pag.evaluate(sinaisDeIA);
    m[nome] = await pag.evaluate(medir);
    if (nome === 'cel') m.foco = await focoVisivel(pag);
    if (opc.saida) {
      await pag.evaluate(() => scrollTo(0, 0));
      await pag.screenshot({ path: join(opc.saida, `${t.width}-primeira-tela.png`) });
      await pag.screenshot({ path: join(opc.saida, `${t.width}-inteira.png`), fullPage: true });
    }
    await ctx.close();
  }
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, reducedMotion: 'reduce' });
  const pag = await ctx.newPage(); await pag.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  m.escondido = await textoEscondido(pag);
  await nav.close();
  servidor?.srv.close();

  // verificador estático: no arquivo (e CSS/JS locais) se for arquivo; senão, no HTML que o navegador montou
  if (local) {
    const arq = resolve(alvo.replace(/^file:\/\//, '')); const pasta = dirname(arq);
    const txt = readFileSync(arq, 'utf8');
    const locais = [...txt.matchAll(/(?:href|src)=["']([^"':?#]+\.(?:css|js|mjs))["']/g)].map(x => resolve(pasta, x[1])).filter(existsSync);
    m.lint = verificar([arq, ...locais], pasta);
  } else {
    const tmp = mkdtempSync(join(tmpdir(), 'nota-')); const f = join(tmp, 'pagina.html');
    writeFileSync(f, html); m.lint = verificar([f], tmp); rmSync(tmp, { recursive: true, force: true });
  }
  return avaliar(m);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const val = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const alvo = args.find((a, i) => !a.startsWith('--') && !['--saida', '--juri', '--min'].includes(args[i - 1]));
  if (!alvo) { console.error('Uso: node nota.mjs <url|arquivo.html> [--saida pasta] [--juri juri.json] [--min 80] [--json]'); process.exit(2); }
  const opc = { saida: val('--saida') };
  if (opc.saida) mkdirSync(opc.saida, { recursive: true });
  let r = await rodar(alvo, opc);
  if (val('--juri')) r = juntarJuri(r, JSON.parse(readFileSync(val('--juri'), 'utf8')));
  const texto = relatorio(r, alvo);
  if (opc.saida) {
    writeFileSync(join(opc.saida, 'nota.json'), JSON.stringify({ alvo, data: new Date().toISOString().slice(0, 10), ...r }, null, 2));
    writeFileSync(join(opc.saida, 'nota.md'), texto + '\n');
  }
  console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : texto);
  const min = val('--min');
  if (min && (r.final ?? r.medida) < +min) process.exit(1);
}
