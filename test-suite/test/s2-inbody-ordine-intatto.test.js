// ── S2 — P160: chi LEGGE lo storico InBody non deve riordinarlo (21 dic 2026) ──
// Lo storico p.inbody è tenuto in ordine di data CRESCENTE (P120): l'ultima
// posizione è «la misura attuale» per ~25 lettori (TDEE, macro, contesto AI,
// badge, PDF). Dal 30 luglio 2026 il riquadro «Scadenze pazienti» della
// dashboard faceva `misure.sort(...)` sull'array VERO, in ordine DECRESCENTE:
// a ogni ridisegno della dashboard l'ultima posizione diventava il referto più
// VECCHIO, e le schede con 2+ referti risultavano «cambiate» e venivano
// riscritte sul server a ogni sincronizzazione (57 schede, 21 dic 2026).
//
// Due prove:
//   1. COMPORTAMENTO — dopo renderScadenzeAlert l'ordine è quello di prima, e
//      l'avviso usa comunque la misura più recente;
//   2. GUARDIA MECCANICA — nel sorgente nessuno ordina o rigira in place
//      p.inbody, né direttamente né tramite una variabile che lo punta. L'unica
//      eccezione dichiarata è _ibOrdinaPerData, che ESISTE per farlo.
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { test } = require('node:test');
const { loadApp } = require('./_loadApp');

const win = loadApp();
const SORGENTE = fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf-8');
win.eval('save=function(){};saveLocal=function(){};notif=function(){};');

const giorniFa = n => win.eval("(function(){var d=new Date();d.setDate(d.getDate()-(" + n + "));return ymdLoc(d);})()");

test('COMPORTAMENTO — le Scadenze non rigirano lo storico InBody del paziente', () => {
  win.eval("document.body.innerHTML='<div id=\"dash-scadenze-content\"></div><span id=\"dash-scadenze-badge\"></span>'");
  const ib = [
    { id: 'a', data: giorniFa(300), peso: 90 },
    { id: 'b', data: giorniFa(200), peso: 85 },
    { id: 'c', data: giorniFa(10),  peso: 80 }   // la più recente: deve restare in fondo
  ];
  win.eval('db.eventi=[];db.piani=[];db.pazienti=' + JSON.stringify([
    { id: 'x1', nome: 'Lia', cognome: 'V', tel: '333', visitaData: giorniFa(300), inbody: ib }
  ]) + ';');
  win.eval('renderScadenzeAlert()');
  const ordine = win.eval("db.pazienti[0].inbody.map(function(x){return x.id;}).join('|')");
  assert.strictEqual(ordine, 'a|b|c', 'l\'ordine crescente (P120) deve restare intatto');
  assert.strictEqual(win.eval('db.pazienti[0].inbody[db.pazienti[0].inbody.length-1].peso'), 80,
    'la «misura attuale» deve restare la più recente');
  // e l'avviso ragiona sulla misura più recente (10 giorni fa → niente «InBody da fare»)
  const html = win.eval("document.getElementById('dash-scadenze-content').innerHTML");
  assert.strictEqual(html.indexOf('InBody da fare'), -1, 'ultima misura 10 giorni fa: nessun avviso');
});

// Trova nel sorgente gli ordinamenti/rovesciamenti IN PLACE dello storico InBody:
//  (a) direttamente: `<qualcosa>.inbody.sort(` / `.inbody.reverse(`, anche con
//      `(p.inbody||[]).sort(`;
//  (b) tramite alias: `const X = (... .inbody ...)` senza copia, poi `X.sort(` o
//      `X.reverse(` nelle righe seguenti.
// Una copia (`[...x]`, `.slice()`, `.filter(`, `.map(`, `Array.from(`) è lecita.
function ordinamentiInPlace(src) {
  const trovati = [];
  const righe = src.split('\n');
  const reDiretto = /\.inbody(?:\s*\|\|\s*\[\]\s*\))?\s*\.(sort|reverse)\(/;
  righe.forEach((r, i) => { if (reDiretto.test(r)) trovati.push({ riga: i + 1, testo: r.trim() }); });
  const reAlias = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]*\.inbody\b[^;]*);/g;
  let m;
  while ((m = reAlias.exec(src))) {
    const nome = m[1], expr = m[2];
    if (/\[\s*\.\.\.|\.slice\(|\.filter\(|\.map\(|Array\.from\(|\.concat\(/.test(expr)) continue;
    // si guarda solo il tratto che segue la dichiarazione (stessa funzione, in pratica)
    const dopo = src.slice(m.index, m.index + 3000);
    const reUso = new RegExp('(^|[^\\w$.])' + nome.replace(/\$/g, '\\$') + '\\s*\\.(sort|reverse)\\(');
    const u = reUso.exec(dopo);
    if (u) {
      const riga = src.slice(0, m.index + u.index).split('\n').length;
      trovati.push({ riga, testo: nome + '.' + u[2] + '( — alias di: ' + expr.trim().slice(0, 60) });
    }
  }
  return trovati;
}

test('GUARDIA — nessun ordinamento in place di p.inbody fuori da _ibOrdinaPerData', () => {
  const corpoOrdina = SORGENTE.slice(SORGENTE.indexOf('function _ibOrdinaPerData'),
                                     SORGENTE.indexOf('function _ibOrdinaPerData') + 600);
  const trovati = ordinamentiInPlace(SORGENTE).filter(t => corpoOrdina.indexOf(t.testo) === -1);
  assert.deepStrictEqual(trovati, [],
    'Ordinare/rovesciare p.inbody in place rompe l\'invariante P120 (ultima posizione = misura attuale). ' +
    'Ordina una copia: [...p.inbody].sort(...). Trovati: ' + JSON.stringify(trovati));
});

test('CONTROPROVA — la guardia riconosce il difetto originale del 30 luglio', () => {
  const vecchio = [
    'function f(p){',
    '    const misure = (p.misurazioni || p.inbody || []);',
    '    const ultimaMis = misure.length',
    '      ? misure.sort((a,b) => b.data > a.data ? 1 : -1)[0].data',
    '      : null;',
    '}',
    'function g(p){ p.inbody.reverse(); }'
  ].join('\n');
  const t = ordinamentiInPlace(vecchio);
  assert.strictEqual(t.length, 2, 'deve trovare sia l\'alias (misure.sort) sia il diretto (p.inbody.reverse)');
  // e una copia non è un falso allarme
  assert.deepStrictEqual(ordinamentiInPlace('const m = [...(p.inbody||[])]; m.sort(x);'), []);
  assert.deepStrictEqual(ordinamentiInPlace('const s=[...(p.inbody||[])].sort((a,b)=>1);'), []);
});
