// ── S2 — Le marche temporali si confrontano come ISTANTI, non come testo (21 dic 2026) ──
// Dopo un push la baseline P69 la scrive il client (`…602Z`); il server
// restituisce lo stesso istante come `…602+00:00`. I tre confronti che usavano
// `===`/`!==` fra stringhe le davano diverse: la sincronizzazione successiva
// riscaricava ogni scheda appena inviata, ed era il meccanismo che teneva
// vivo il giro delle 57 riscritture di P160. Non dipende dal fuso del
// dispositivo (Italia o America): entrambe le forme sono UTC.
//
// Prove: l'helper; i tre punti che lo usano; una guardia meccanica che vieta
// di confrontare di nuovo baseline e updated_at come stringhe.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const { loadApp } = require('./_loadApp');
const { INDEX_PATH } = require('./_extract');

const CLIENT = '2026-12-21T17:43:06.602Z';
const SERVER = '2026-12-21T17:43:06.602+00:00';
const DOPO   = '2026-12-21T17:43:07.000+00:00';

let win;
test.before(() => { win = loadApp(); });

test('helper: stesso istante in due scritture → uguali; istanti diversi o vuoti → diversi', () => {
  const f = (a, b) => win.eval('_tsStessoIstante(' + JSON.stringify(a) + ',' + JSON.stringify(b) + ')');
  assert.strictEqual(f(CLIENT, SERVER), true);
  assert.strictEqual(f(SERVER, CLIENT), true);
  assert.strictEqual(f('2026-12-21T18:43:06.602+01:00', CLIENT), true, 'stesso istante con fuso italiano');
  assert.strictEqual(f(CLIENT, DOPO), false);
  assert.strictEqual(f(CLIENT, null), false);
  assert.strictEqual(f('', ''), false, 'due vuoti non sono «lo stesso istante»');
  assert.strictEqual(f('illeggibile', CLIENT), false);
});

test('_p157Decidi: baseline del client e updated_at del server sullo stesso istante → salta-allineato', () => {
  const st = { esisteInLocale: true, remotoNoto: true, baseline: CLIENT, remotoUpdatedAt: SERVER, sporco: false };
  assert.strictEqual(win.eval('_p157Decidi(' + JSON.stringify(st) + ')'), 'salta-allineato');
  // e un server davvero più nuovo resta «ricarica», come prima
  const st2 = Object.assign({}, st, { remotoUpdatedAt: DOPO });
  assert.strictEqual(win.eval('_p157Decidi(' + JSON.stringify(st2) + ')'), 'ricarica');
});

function preparaRete(w) {
  const chiamate = [];
  w.fetch = async function (url) {
    chiamate.push(String(url));
    return { ok: true, status: 200, json: async () => [{ id: 'pz1', updated_at: SERVER, data: { id: 'pz1', nome: 'A', cognome: 'B' } }], text: async () => '' };
  };
  return chiamate;
}

test('_pazIdrataCambiatiOra: la scheda appena inviata NON si riscarica', async () => {
  const w = loadApp();
  w.eval("save=function(){};saveLocal=function(){};notif=function(){};");
  w.eval("db.pazienti=[{id:'pz1',nome:'A',cognome:'B'}];window._dirtyIds=new Set();"
    + "window._pazIndex=[{id:'pz1',updated_at:" + JSON.stringify(SERVER) + "}];"
    + "_p69SetBaseline('pz1'," + JSON.stringify(CLIENT) + ");");
  const chiamate = preparaRete(w);
  await w.eval('_pazIdrataCambiatiOra()');
  assert.strictEqual(chiamate.filter(u => u.indexOf('pazienti') !== -1).length, 0, 'nessun riscaricamento: ' + chiamate.join(' | '));
  // controprova: se il server è davvero più nuovo, si riscarica
  w.eval("window._pazIndex=[{id:'pz1',updated_at:" + JSON.stringify(DOPO) + "}];");
  await w.eval('_pazIdrataCambiatiOra()');
  assert.ok(chiamate.some(u => u.indexOf('pazienti') !== -1), 'con il server più nuovo deve riscaricare');
});

test('_pazAssicuraBlob: copia locale fresca → nessuna rete', async () => {
  const w = loadApp();
  w.eval("save=function(){};saveLocal=function(){};notif=function(){};");
  w.eval("db.pazienti=[{id:'pz1',nome:'A',cognome:'B'}];window._dirtyIds=new Set();"
    + "window._pazIndex=[{id:'pz1',updated_at:" + JSON.stringify(SERVER) + "}];"
    + "_p69SetBaseline('pz1'," + JSON.stringify(CLIENT) + ");");
  const chiamate = preparaRete(w);
  await w.eval("_pazAssicuraBlob('pz1')");
  assert.strictEqual(chiamate.length, 0, 'nessuna chiamata di rete: ' + chiamate.join(' | '));
});

// Righe che confrontano una baseline con un updated_at usando ===/!== (testo).
function confrontiTestuali(src) {
  return src.split('\n').map((r, i) => ({ riga: i + 1, testo: r.trim() })).filter(x =>
    /\bbase(line)?\b(\[[^\]]*\])?\s*(===|!==)\s*[\w.\[\]]*(updated_at|UpdatedAt)/.test(x.testo)
    || /(updated_at|UpdatedAt)\s*(===|!==)\s*[\w.]*\bbase/.test(x.testo));
}

test('GUARDIA — nessun confronto testuale fra baseline e updated_at', () => {
  const trovati = confrontiTestuali(fs.readFileSync(INDEX_PATH, 'utf-8'));
  assert.deepStrictEqual(trovati, [], 'Usa _tsStessoIstante(a,b): ' + JSON.stringify(trovati));
});

test('CONTROPROVA — la guardia riconosce le tre righe di prima', () => {
  const vecchio = [
    "    if(base && base===idx.updated_at) return loc;",
    "    return base[r.id]!==r.updated_at;",
    "  if(noto && base!==null && base===st.remotoUpdatedAt) return 'salta-allineato';"
  ].join('\n');
  assert.strictEqual(confrontiTestuali(vecchio).length, 3);
});
