#!/usr/bin/env node
// Confere uma página em celular, tablet e computador e tira prints.
// Uso: node conferir.mjs <url> [--saida pasta] [--pior-caso]
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const USO = 'Uso: node conferir.mjs <url> [--saida pasta] [--pior-caso]';
const args = process.argv.slice(2);
let url;
let saida = 'prints';
let piorCaso = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--saida') saida = args[++i];
  else if (args[i] === '--pior-caso') piorCaso = true;
  else if (!args[i].startsWith('--') && !url) url = args[i];
  else sair(`Opção desconhecida: ${args[i]}\n${USO}`);
}
if (!url || !saida) sair(USO);

const TELAS = [
  { nome: 'celular', width: 360, height: 740, toque: true },
  { nome: 'tablet', width: 820, height: 1180, toque: true },
  { nome: 'computador', width: 1440, height: 900, toque: false },
];
const EXTREMOS = [
  ['curto', 'Lu'],
  ['longo', 'Maria Fernanda de Albuquerque Cavalcanti e Convidados do Sul'],
  ['palavra', 'Inconstitucionalissimamentelonguis'],
];

function sair(texto) {
  console.error(texto);
  process.exit(2);
}

// Procura o Playwright no projeto atual, ao lado da skill e nos módulos globais.
function carregarPlaywright() {
  for (const base of [path.join(process.cwd(), 'x.js'), import.meta.url]) {
    for (const pacote of ['playwright', '@playwright/test']) {
      try {
        return createRequire(base)(pacote);
      } catch (erro) {
        if (erro.code !== 'MODULE_NOT_FOUND') throw erro;
      }
    }
  }
  sair('Playwright não encontrado. Instale no projeto:\n  npm i -D playwright\n  npx playwright install chromium');
}

// Rola até o fim para disparar imagens lazy e entradas por rolagem.
const rolar = (page) =>
  page.evaluate(async () => {
    const passo = innerHeight * 0.7;
    for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 80; y += passo, n++) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 700));
  });

// Roda dentro da página. Devolve [nível, mensagem][].
function examinar({ toque, soLayout }) {
  const achados = [];
  const nome = (el) => {
    const classe = typeof el.className === 'string' && el.className.trim().split(/\s+/)[0];
    const texto = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return `<${el.tagName.toLowerCase()}${el.id ? '#' + el.id : classe ? '.' + classe : ''}>${texto ? ` "${texto}"` : ''}`;
  };
  const somar = (nivel, texto, els) => {
    if (!els.length) return;
    const resto = els.length > 4 ? ` e mais ${els.length - 4}` : '';
    achados.push([nivel, `${texto}: ${els.slice(0, 4).map(nome).join(', ')}${resto}`]);
  };
  const visivel = (el) =>
    el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 1 && el.getBoundingClientRect().height > 1;
  const textoProprio = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
  const bordaDoTexto = (el) => {
    const alcance = document.createRange();
    alcance.selectNodeContents(el);
    return alcance.getBoundingClientRect().right;
  };
  const todos = [...document.body.querySelectorAll('*')].filter(visivel);
  // Campo-isca contra robôs fica fora do teclado e dos leitores de tela: não é para pessoas.
  const paraPessoas = (el) => el.tabIndex >= 0 && !el.closest('[aria-hidden=true]');
  const largura = document.documentElement.clientWidth;

  // Elementos dentro de uma área que corta ou rola de lado não alargam a página.
  const contido = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (getComputedStyle(p).overflowX !== 'visible') return true;
    }
    return false;
  };
  if (document.documentElement.scrollWidth > largura + 1) {
    const fora = todos.filter((el) => {
      const direita = Math.max(el.getBoundingClientRect().right, textoProprio(el) ? bordaDoTexto(el) : 0);
      return direita > largura + 1 && !contido(el);
    });
    achados.push(['ERRO', `a página rola de lado (${document.documentElement.scrollWidth}px em ${largura}px)`]);
    somar('ERRO', 'passa da borda', fora);
  }

  // Texto mais largo que uma caixa que esconde a sobra, fora as reticências intencionais.
  const cortados = todos.filter((el) => {
    if (!textoProprio(el)) return false;
    const direita = bordaDoTexto(el);
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/auto|scroll/.test(s.overflowX)) return false;
      if (/hidden|clip/.test(s.overflowX)) {
        return s.textOverflow !== 'ellipsis' && direita > p.getBoundingClientRect().right + 2;
      }
    }
    return false;
  });
  somar('AVISO', 'texto cortado pela caixa (ignore se for letreiro ou carrossel)', cortados);
  if (soLayout) return achados;

  somar('AVISO', 'texto invisível (opacidade 0) depois de rolar a página', todos.filter((el) => {
    if (!textoProprio(el)) return false;
    for (let p = el; p; p = p.parentElement) if (Number(getComputedStyle(p).opacity) === 0) return true;
    return false;
  }));

  if (toque) {
    const campos = todos.filter((el) =>
      paraPessoas(el) && el.matches('select, textarea, input:not([type=checkbox], [type=radio], [type=range], [type=color], [type=file], [type=submit], [type=button])'));
    somar('ERRO', 'campo com letra menor que 16px (dá zoom no iPhone)', campos.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16));
    somar('AVISO', 'alvo de toque menor que 24px', todos.filter((el) => {
      if (!el.matches('a[href], button, input, select, [role=button]')) return false;
      if (getComputedStyle(el).display === 'inline') return false; // link no meio do texto
      const area = (el.closest('label') ?? el).getBoundingClientRect();
      return Math.min(area.width, area.height) < 24;
    }));
  }

  const rotulado = (el) => el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title;
  somar('ERRO', 'campo sem rótulo', todos.filter((el) =>
    paraPessoas(el) && el.matches('select, textarea, input:not([type=submit], [type=button], [type=reset], [type=image])') && !rotulado(el)));

  const imagens = [...document.images];
  somar('ERRO', 'imagem sem atributo alt', imagens.filter((i) => !i.hasAttribute('alt')));
  somar('ERRO', 'imagem que não carregou', imagens.filter((i) => i.complete && !i.naturalWidth && i.currentSrc));
  somar('AVISO', 'imagem sem width e height (pode empurrar a página)', imagens.filter((i) => {
    const s = getComputedStyle(i);
    return visivel(i) && !(i.hasAttribute('width') && i.hasAttribute('height')) && s.position !== 'absolute' && s.aspectRatio === 'auto';
  }));

  const h1 = document.querySelectorAll('h1').length;
  if (h1 !== 1) achados.push(['AVISO', `a página tem ${h1} títulos h1 (o ideal é 1)`]);
  if (!document.documentElement.lang) achados.push(['ERRO', 'falta lang no <html>']);
  if (!document.title.trim()) achados.push(['ERRO', 'falta <title>']);
  if (!document.querySelector('meta[name=viewport]')) achados.push(['ERRO', 'falta viewport (o celular mostra a página encolhida)']);
  for (const [seletor, oque] of [
    ['meta[name=description]', 'description'],
    ['meta[property="og:image"]', 'og:image (prévia do link)'],
    ['link[rel=canonical]', 'canonical'],
  ]) if (!document.querySelector(seletor)) achados.push(['AVISO', `falta ${oque}`]);
  if (document.querySelector('meta[name=robots][content*=noindex]')) achados.push(['AVISO', 'página com noindex: não aparece no Google']);
  return achados;
}

const { chromium } = carregarPlaywright();
await mkdir(saida, { recursive: true });
const browser = await chromium.launch();
const relatorio = new Map(); // mensagem -> telas em que apareceu
const anotar = (tela, [nivel, texto]) => {
  const chave = `${nivel}  ${texto}`;
  relatorio.set(chave, [...new Set([...(relatorio.get(chave) ?? []), tela])]);
};

try {
  await Promise.all(TELAS.map(async ({ nome, width, height, toque }) => {
    const contexto = await browser.newContext({ viewport: { width, height }, isMobile: toque, hasTouch: toque });
    const page = await contexto.newPage();
    page.on('pageerror', (e) => anotar(nome, ['ERRO', `erro de script: ${e.message.split('\n')[0]}`]));
    page.on('console', (m) => m.type() === 'error' && anotar(nome, ['ERRO', `console: ${m.text().split('\n')[0].slice(0, 160)}`]));
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; }))
        .observe({ type: 'layout-shift', buffered: true });
    });

    const resposta = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    if (resposta && !resposta.ok()) anotar(nome, ['ERRO', `o endereço respondeu ${resposta.status()}`]);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.waitForTimeout(1200); // saltos tardios contam antes de a rolagem começar
    await rolar(page);

    const achados = await page.evaluate(examinar, { toque, soLayout: false });
    achados.forEach((a) => anotar(nome, a));
    const jaVistos = new Set(achados.map(([, texto]) => texto));
    const cls = await page.evaluate(() => window.__cls);
    if (cls > 0.1) anotar(nome, ['ERRO', `a página pula ao carregar (CLS ${cls.toFixed(2)}, meta até 0,10)`]);
    await page.screenshot({ path: path.join(saida, `${nome}.png`), fullPage: true });

    if (piorCaso && (await page.locator('h1').count())) {
      for (const [caso, texto] of EXTREMOS) {
        await page.evaluate((t) => {
          document.querySelector('h1').textContent = t;
          dispatchEvent(new Event('resize'));
        }, texto);
        await page.waitForTimeout(300);
        for (const [nivel, achado] of await page.evaluate(examinar, { toque, soLayout: true })) {
          if (!jaVistos.has(achado)) anotar(nome, [nivel, `[título ${caso}] ${achado}`]);
        }
        await page.screenshot({ path: path.join(saida, `${nome}-titulo-${caso}.png`) });
      }
    }
    await contexto.close();
  }));
} catch (erro) {
  await browser.close();
  sair(`Não consegui conferir ${url}: ${erro.message.split('\n')[0]}`);
}
await browser.close();

const linhas = [...relatorio].sort(([a], [b]) => b.startsWith('ERRO') - a.startsWith('ERRO'));
for (const [texto, telas] of linhas) console.log(`${texto}  (${telas.sort().join(', ')})`);
const erros = linhas.filter(([t]) => t.startsWith('ERRO')).length;
console.log(`\n${erros} erro(s), ${linhas.length - erros} aviso(s). Prints em ${path.resolve(saida)}`);
console.log('Abra os prints: o verificador não julga beleza nem substitui um aparelho de verdade.');
process.exitCode = erros ? 1 : 0;
