#!/usr/bin/env node
// Verificador do diretor de design: procura no código os tiques de IA e as quebras do piso
// que dá para achar sem olhar a página. O resto (ideia, público, contraste sobre foto) pede olho.
//
// Uso:
//   node lint.mjs <arquivo|pasta> [...]      saída "arquivo:linha - NÍVEL regra: mensagem"
//   node lint.mjs <...> --json               saída em JSON
//   node lint.mjs --hook                     lê o evento PostToolUse do Claude Code na entrada padrão
// Sai com código 1 se houver FALHA.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const EXT = new Set(['.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.vue', '.svelte', '.astro', '.js', '.mjs', '.ts']);
const MARCACAO = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const IGNORAR = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.astro', 'vendor', 'coverage']);

// id da verificação -> regra em regras/<id>.md
const REGRA = {
  'transition-all': 'movimento-sem-transition-all', 'anima-layout': 'movimento-transform-opacity',
  'reduced-motion': 'movimento-reduzido', 'sobe-e-aparece': 'movimento-um-momento',
  'outline-none': 'a11y-foco-visivel', 'img-sem-alt': 'a11y-alt', 'semantica': 'a11y-semantica',
  'zoom-bloqueado': 'a11y-zoom', 'gradiente': 'cor-sem-gradiente-enfeite', 'vidro': 'ideia-uma-assinatura',
  'tokens': 'cor-tokens', 'familias': 'tipo-duas-familias', 'palavra-destacada': 'tipo-sem-destaque-reflexo',
  'rotulo-caixa-alta': 'layout-sem-rotulo-acima', 'numeracao': 'layout-numeracao-falsa',
  'metrica-suspeita': 'verdade-nada-inventado', 'botao-vago': 'texto-botao-diz-acao',
  'palavras-vazias': 'texto-palavras-vazias', 'superficies': 'detalhe-superficies',
  'emoji-icone': 'detalhe-sem-emoji-icone', 'setas': 'detalhe-setas',
  'roxo-padrao': 'ia-roxo-padrao', 'fonte-padrao': 'ia-fonte-padrao', 'brilho-colorido': 'ia-brilho-colorido',
  'borda-lateral': 'ia-borda-lateral', 'titulo-em-fragmentos': 'ia-titulo-em-fragmentos',
};

function arquivos(alvos) {
  const lista = [];
  const anda = (p) => {
    const st = statSync(p);
    if (st.isDirectory()) { for (const f of readdirSync(p)) if (!IGNORAR.has(f) && !f.startsWith('.')) anda(join(p, f)); }
    else if (EXT.has(extname(p).toLowerCase()) && !/\.min\.(js|css)$/.test(p)) lista.push(p);
  };
  for (const a of alvos) if (existsSync(a)) anda(a);
  return lista;
}

const linhaDe = (txt, idx) => txt.slice(0, idx).split('\n').length;
function hue(hex) {
  let h = hex.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join('');
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return null; let x;
  if (max === r) x = ((g - b) / d) % 6; else if (max === g) x = (b - r) / d + 2; else x = (r - g) / d + 4;
  return (x * 60 + 360) % 360;
}

export function verificar(caminhos, base = process.cwd()) {
  const achados = [];
  const vistos = new Set();
  const add = (arq, linha, nivel, id, msg) => { const k = `${arq}:${linha}:${id}:${nivel}`; if (vistos.has(k)) return; vistos.add(k); achados.push({ arquivo: relative(base, arq) || arq, linha, nivel, id, regra: REGRA[id], msg }); };
  const projeto = { animacao: null, reduzido: false, familias: new Map() };

  for (const arq of caminhos) {
    const txt = readFileSync(arq, 'utf8');
    const ext = extname(arq).toLowerCase();
    const ehMarcacao = MARCACAO.has(ext);
    const ehJsPuro = ['.js', '.mjs', '.ts'].includes(ext);
    const cada = (re, fn) => { for (const m of txt.matchAll(re)) fn(m, linhaDe(txt, m.index)); };

    if (/prefers-reduced-motion/.test(txt)) projeto.reduzido = true;
    if (!projeto.animacao) {
      const m = txt.match(/@keyframes|animation\s*:|transition\s*:[^;]*transform|gsap\.|\.animate\(|requestAnimationFrame/);
      if (m) projeto.animacao = { arq, linha: linhaDe(txt, m.index) };
    }
    if (ehJsPuro) continue; // o resto vale para CSS e marcação

    // --- movimento
    cada(/transition(?:-property)?\s*:\s*all\b/g, (m, l) => add(arq, l, 'FALHA', 'transition-all', 'transition: all; liste as propriedades'));
    cada(/transition\s*:([^;}{]*)/g, (m, l) => {
      const p = m[1].match(/(?:^|,)\s*(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\b/);
      if (p) add(arq, l, 'FALHA', 'anima-layout', `transição em "${p[1]}"; use transform/opacity`);
    });
    cada(/@keyframes\s+[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g, (m, l) => {
      const p = m[1].match(/[{;\s](width|height|top|left|margin[\w-]*)\s*:/);
      if (p) add(arq, l, 'AVISO', 'anima-layout', `@keyframes anima "${p[1]}"; prefira transform`);
    });
    const revela = txt.match(/\b(fade-?up|fade-?in-?up|fadeInUp|slide-?up|data-aos|reveal)\b/gi) || [];
    if (revela.length >= 3) add(arq, linhaDe(txt, txt.search(/\b(fade-?up|fade-?in-?up|fadeInUp|slide-?up|data-aos|reveal)\b/i)), 'AVISO', 'sobe-e-aparece', `${revela.length} entradas "sobe e aparece"; guarde o movimento para um momento`);

    // --- foco e acessibilidade
    if (!/:focus-visible/.test(txt)) cada(/outline\s*:\s*(none|0)\b/g, (m, l) => add(arq, l, 'FALHA', 'outline-none', 'contorno removido sem :focus-visible no lugar'));
    if (ehMarcacao) {
      cada(/<img\b(?![^>]*\balt\s*=)[^>]*>/gi, (m, l) => add(arq, l, 'FALHA', 'img-sem-alt', '<img> sem alt (use alt="" se for decorativa)'));
      cada(/<(div|span|li|p)\b[^>]*\bon[Cc]lick\s*=/g, (m, l) => add(arq, l, 'FALHA', 'semantica', `<${m[1]}> clicável; use <button> ou <a>`));
      cada(/<meta[^>]*name=["']viewport["'][^>]*>/gi, (m, l) => {
        if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(m[0])) add(arq, l, 'FALHA', 'zoom-bloqueado', 'viewport bloqueia o zoom');
      });
    }

    // --- cor
    cada(/background-clip\s*:\s*text|bg-clip-text/g, (m, l) => add(arq, l, 'FALHA', 'gradiente', 'texto em gradiente'));
    cada(/linear-gradient\(([^)]*)\)/g, (m, l) => {
      const hs = (m[1].match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) || []).map(hue).filter(h => h !== null);
      if (hs.some(h => h >= 250 && h <= 300) && hs.some(h => h >= 195 && h < 250)) add(arq, l, 'AVISO', 'gradiente', 'gradiente roxo-azul (padrão de template)');
    });
    // --- cara de IA (o detector no navegador vê mais; aqui só o que o código entrega sozinho)
    cada(/#(6366f1|4f46e5|818cf8|8b5cf6|7c3aed|a855f7|667eea|764ba2)\b|\b(bg|from|to|via|text|border|ring)-(indigo|violet|purple)-[3-7]00\b/gi,
      (m, l) => add(arq, l, 'AVISO', 'roxo-padrao', `"${m[0]}": roxo/índigo de template; a cor vem do mundo do público`));
    cada(/box-shadow\s*:[^;}{]*\d+px\s+(\d{2,})px[^;}{]*rgba?\((?![^)]*\b0\s*,\s*0\s*,\s*0\b)[^)]*\)/g, (m, l) => {
      if (+m[1] >= 20) add(arq, l, 'AVISO', 'brilho-colorido', 'sombra colorida grande (glow)');
    });
    cada(/border-(left|top)\s*:\s*([3-9]|\d{2})px\s+solid\s+(#[0-9a-f]{3,8}|var\(--[\w-]*(acento|accent|primary|brand|roxo|violet|cor)[\w-]*\))/gi,
      (m, l) => add(arq, l, 'AVISO', 'borda-lateral', `borda colorida só no ${m[1] === 'left' ? 'lado esquerdo' : 'topo'}: tique de cartão de IA`));
    cada(/font-family\s*:\s*["']?(Inter|Roboto|Poppins|Montserrat|Open Sans|Lato)\b/g, (m, l) => {
      if (!/--[\w-]+\s*:\s*$/.test(txt.slice(Math.max(0, m.index - 40), m.index))) add(arq, l, 'AVISO', 'fonte-padrao', `${m[1]}: a fonte que todo gerador escolhe; só com motivo no DESIGN.md`);
    });
    cada(/backdrop-filter\s*:\s*blur|backdrop-blur/g, (m, l) => add(arq, l, 'AVISO', 'vidro', 'vidro/desfoque; só com motivo registrado'));
    const soltas = txt.split('\n').filter(li => /#[0-9a-f]{3,8}\b/i.test(li) && !/--[\w-]+\s*:/.test(li) && !/<meta|href=|src=|&#/.test(li)).length;
    if (soltas > 15) add(arq, 1, 'AVISO', 'tokens', `${soltas} linhas com cor solta; defina variáveis em :root`);

    // --- tipo
    cada(/font-family\s*:\s*([^;}{"\n]+|"[^"]+"[^;}{\n]*)/g, (m, l) => {
      const primeira = m[1].trim().split(',')[0].replace(/["']/g, '').trim();
      if (!primeira || /^(var\(|inherit|initial|unset|system-ui|sans-serif|serif|monospace|ui-)/.test(primeira)) return;
      if (!projeto.familias.has(primeira)) projeto.familias.set(primeira, { arq, linha: l });
    });
    if (ehMarcacao) cada(/<h[1-3][^>]*>[^<]{0,80}<(em|span|i|strong|mark)\b[^>]*class=["'][^"']*(grad|destaque|highlight|accent|colorid|text-(?:primary|accent|brand))/gi,
      (m, l) => add(arq, l, 'AVISO', 'palavra-destacada', 'palavra do título destacada por cor/estilo'));

    // --- layout (tiques)
    cada(/\{[^{}]*\}/g, (m, l) => {
      const b = m[0];
      if (/text-transform\s*:\s*uppercase/.test(b) && /letter-spacing\s*:\s*(0?\.(0[8-9]|[1-9])\d*em|[1-9]\d*(\.\d+)?px|0?\.[1-9]\d*rem)/.test(b)
        && /font-size\s*:\s*(1[0-4]px|0?\.[5-8]\d*(r?em)|0?\.875r?em|x?x-small|small)/.test(b))
        add(arq, l, 'AVISO', 'rotulo-caixa-alta', 'rótulo pequeno em caixa alta e espaçado (eyebrow)');
    });
    if (ehMarcacao) {
      cada(/class(Name)?=["'][^"']*\b(eyebrow|kicker|overline|pre-?title|subtitle-top)\b/g, (m, l) => add(arq, l, 'AVISO', 'rotulo-caixa-alta', `classe "${m[2]}": rótulo acima do título`));
      const nums = txt.match(/>\s*0[1-9]\s*[.\/—–-]?\s*</g) || [];
      if (nums.length >= 3) add(arq, linhaDe(txt, txt.search(/>\s*0[1-9]\s*[.\/—–-]?\s*</)), 'AVISO', 'numeracao', `${nums.length} números 01/02/03; só se for sequência real`);

      // --- verdade e texto
      cada(/\+\s?\d[\d.,]*\s?(mil\s)?(k\s)?(clientes|projetos|usuários|empresas|vendas|downloads|customers|users|projects)|\d{2,3}\s?%\s?(de\s)?(satisfa|aumento|crescimento|mais|conversão)|★★★★★|⭐⭐⭐⭐⭐/gi,
        (m, l) => add(arq, l, 'AVISO', 'metrica-suspeita', `"${m[0].trim()}": confirme que é real e tem fonte`));
      cada(/>\s*(Saiba mais|Clique aqui|Leia mais|Ver mais|Learn more|Click here|Read more)\s*</gi, (m, l) => add(arq, l, 'AVISO', 'botao-vago', `"${m[1]}": diga o que acontece`));
      let vazias = 0;
      cada(/<h[12]\b[^>]*>\s*([^<\s][^<.]{0,20}\.\s+){2,}[^<.]{0,20}\.?\s*<\/h[12]>/gi, (m, l) => add(arq, l, 'AVISO', 'titulo-em-fragmentos', 'título em fragmentos com ponto ("Rápido. Simples."); escreva uma frase com fato'));
      cada(/\b(soluç(ão|ões) (inovador|digita|complet|integrad|personalizad)\w*|inovador(a|es|as)?|excelência|disruptiv\w+|alavanc\w+|sinergia|de ponta|next[- ]level|cutting[- ]edge|seamless|elevate|potencializ\w+|desbloquei\w+|próximo nível|experiência (única|incrível|excepcional)|sem (complicaç\w+|enrolação|frescura|mistério|burocracia)|tudo (o )?que você precisa|supercharge|unlock your)\b/gi,
        (m, l) => { if (vazias++ < 3) add(arq, l, 'AVISO', 'palavras-vazias', `"${m[0]}": troque por um fato`); });
      cada(/<(button|a|h[1-3]|li)\b[^>]*>\s*(\p{Extended_Pictographic})/gu, (m, l) => add(arq, l, 'AVISO', 'emoji-icone', `emoji "${m[2]}" como ícone em <${m[1]}>`));
      const setas = txt.match(/<(a|button)\b[^>]*>[^<]*(→|->|&rarr;)\s*<\/(a|button)>/g) || [];
      if (setas.length >= 4) add(arq, linhaDe(txt, txt.search(/(→|&rarr;)\s*<\/(a|button)>/)), 'AVISO', 'setas', `${setas.length} links com seta; seta só onde há movimento`);

      // --- documento HTML completo
      // página montada por modelo (head vem de um parcial): não dá para conferir o <head> aqui
      const parcial = /\{\{>|\{%\s*include|<%|<!--#include|\{\{\s*>/.test(txt);
      if (/<html[\s>]/i.test(txt)) {
        if (!/<html[^>]*\blang=/i.test(txt)) add(arq, linhaDe(txt, txt.search(/<html/i)), 'FALHA', 'semantica', '<html> sem lang');
        const h1 = (txt.match(/<h1\b/gi) || []).length;
        if (h1 !== 1) add(arq, 1, 'AVISO', 'semantica', `${h1} <h1> na página (o certo é 1)`);
        if (!parcial && !/<meta[^>]*name=["']viewport/i.test(txt)) add(arq, 1, 'FALHA', 'zoom-bloqueado', 'sem meta viewport');
        const falta = [];
        if (!/<title>[^<]+<\/title>/i.test(txt)) falta.push('<title>');
        if (!/name=["']description["']/i.test(txt)) falta.push('description');
        if (!/property=["']og:image["']/i.test(txt)) falta.push('og:image');
        if (!/rel=["'][^"']*icon/i.test(txt)) falta.push('favicon');
        if (!/name=["']theme-color["']/i.test(txt)) falta.push('theme-color');
        if (falta.length && !parcial) add(arq, 1, 'AVISO', 'superficies', `falta ${falta.join(', ')}`);
      }
    }
  }

  // --- nível do projeto
  if (projeto.animacao && !projeto.reduzido) add(projeto.animacao.arq, projeto.animacao.linha, 'FALHA', 'reduced-motion', 'há animação e nenhum prefers-reduced-motion no projeto');
  if (projeto.familias.size > 2) {
    const [nome, onde] = [...projeto.familias][2];
    add(onde.arq, onde.linha, 'AVISO', 'familias', `${projeto.familias.size} famílias de fonte (${[...projeto.familias.keys()].join(', ')}); no máximo 2`);
  }
  return achados.sort((a, b) => a.arquivo.localeCompare(b.arquivo) || a.linha - b.linha);
}

function imprimir(achados, n) {
  if (!achados.length) { console.log(`✓ ${n} arquivo(s), nenhum achado.`); return; }
  let atual = '';
  for (const a of achados) {
    if (a.arquivo !== atual) { console.log(`\n## ${a.arquivo}\n`); atual = a.arquivo; }
    console.log(`${a.arquivo}:${a.linha} - ${a.nivel} ${a.regra}: ${a.msg}`);
  }
  const f = achados.filter(a => a.nivel === 'FALHA').length;
  console.log(`\n${n} arquivo(s): ${f} falha(s), ${achados.length - f} aviso(s). Regras em REGRAS.md.`);
}

const args = process.argv.slice(2);
if (args.includes('--hook')) {
  // Gancho PostToolUse: confere só o arquivo escrito e devolve as FALHAS ao agente, sem bloquear.
  let evento = {}; try { evento = JSON.parse(readFileSync(0, 'utf8')); } catch {}
  const arq = evento?.tool_input?.file_path;
  if (!arq || !EXT.has(extname(arq).toLowerCase()) || !existsSync(arq) || ['.js', '.mjs', '.ts'].includes(extname(arq))) process.exit(0);
  // FALHAS e os avisos de cara de IA (regras ia-*): checagem mecânica funciona melhor que instrução escrita
  const IA = new Set(['gradiente', 'vidro', 'rotulo-caixa-alta', 'palavra-destacada', 'emoji-icone', 'palavras-vazias', 'numeracao']);
  const falhas = verificar([arq], evento.cwd || process.cwd()).filter(a => (a.nivel === 'FALHA' && a.id !== 'reduced-motion') || a.regra?.startsWith('ia-') || IA.has(a.id));
  if (falhas.length) {
    const texto = 'Diretor de design (lint; cara de IA e piso; corrija ou registre o motivo no DESIGN.md): ' + falhas.map(a => `${a.arquivo}:${a.linha} ${a.regra}: ${a.msg}`).join(' | ');
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: texto } }));
  }
  process.exit(0);
} else if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const alvos = args.filter(a => !a.startsWith('--'));
  if (!alvos.length) { console.error('Uso: node lint.mjs <arquivo|pasta> [...] [--json]'); process.exit(2); }
  const lista = arquivos(alvos);
  const achados = verificar(lista);
  if (args.includes('--json')) console.log(JSON.stringify({ arquivos: lista.length, achados }, null, 2));
  else imprimir(achados, lista.length);
  process.exit(achados.some(a => a.nivel === 'FALHA') ? 1 : 0);
}
