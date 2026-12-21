// ── S2 — P158 tappa 1: nessuna scelta del dialogo conflitti perde una versione (21 dic 2026) ──
// Prima: «Ricarica» buttava la versione locale, «Sovrascrivi» quella remota,
// «Esporta» salvava solo la propria. Ora ogni scelta passa da _p158Esegui, che
// PRIMA mette da parte entrambe le versioni; se la remota non si legge, non fa
// niente. Il file di conflitto è una copia di consultazione e `importa()` lo
// rifiuta (sostituirebbe tutti i dati con due schede).
//
// COSA NON VEDE: Supabase vero, e il salvataggio su un IndexedDB reale (qui il
// ripiego localStorage di JSDOM). L'archivio in IndexedDB è lo stesso codice
// di P71, provato da s2-memoria-indexeddb.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const { loadApp } = require('./_loadApp');
const { INDEX_PATH } = require('./_extract');

const LOCALE = { id: 'c1', nome: 'Prova', cognome: 'Uno', note: 'scritto sul Mac', inbody: [{ id: 'a', data: '2026-01-10', peso: 80 }] };
const REMOTO = { id: 'c1', nome: 'Prova', cognome: 'Uno', note: 'scritto sull iPhone', inbody: [{ id: 'a', data: '2026-01-10', peso: 80 }, { id: 'b', data: '2026-12-01', peso: 78 }] };

function prepara(opz) {
  opz = opz || {};
  const w = loadApp();
  w.eval("save=function(){};saveLocal=function(){};notif=function(m){window.__notif=(window.__notif||[]);window.__notif.push(m);};renderPaz=function(){};");
  w.eval('assicuraTokenValido=async function(){return true;};');
  w.eval('db.pazienti=[' + JSON.stringify(LOCALE) + '];window._dirtyIds=new Set(["c1"]);window._p69Pending=new Set(["c1"]);window._p69ForceOverwrite=new Set();');
  w.eval("localStorage.removeItem('ng_conflitti_copie');");
  w.eval('window.__scaricati=[];_p158ScaricaFile=function(o,n){window.__scaricati.push({o:o,n:n});return true;};');
  w.__chiamate = [];
  w.fetch = async function (url) {
    w.__chiamate.push(String(url));
    if (opz.reteGiu) throw new Error('rete giù');
    return { ok: true, status: 200, json: async () => [{ id: 'c1', data: REMOTO, updated_at: '2026-12-21T20:00:00.000+00:00' }], text: async () => '' };
  };
  return w;
}
const archivio = w => JSON.parse(w.eval("localStorage.getItem('ng_conflitti_copie')||'[]'"));

test('«Ricarica dal cloud»: prima mette da parte ENTRAMBE le versioni, poi ricarica', async () => {
  const w = prepara();
  const esito = await w.eval("_p158Esegui(['c1'],'ricarica')");
  assert.strictEqual(esito, 'ricarica');
  const a = archivio(w);
  assert.strictEqual(a.length, 1);
  assert.strictEqual(a[0].record[0].locale.note, 'scritto sul Mac', 'la versione locale (che sta per essere scartata) è salvata');
  assert.strictEqual(a[0].record[0].remoto.note, 'scritto sull iPhone');
  assert.strictEqual(a[0].tipo, 'nutrigest-conflitto');
  assert.strictEqual(w.eval('db.pazienti[0].note'), 'scritto sull iPhone', 'poi la scheda è quella del server');
});

test('«Sovrascrivi»: la versione dell\'altro dispositivo, che sta per essere cancellata, ha una copia', async () => {
  const w = prepara();
  assert.strictEqual(await w.eval("_p158Esegui(['c1'],'sovrascrivi')"), 'sovrascrivi');
  const a = archivio(w);
  assert.strictEqual(a[0].record[0].remoto.inbody.length, 2, 'il referto in più dell\'altro dispositivo è nella copia');
  assert.strictEqual(w.eval('window._p69ForceOverwrite.has("c1")'), true, 'poi la sovrascrittura parte come prima');
  assert.strictEqual(w.eval('db.pazienti[0].note'), 'scritto sul Mac');
});

test('«Scarica entrambe le versioni»: il file contiene entrambe e si dichiara copia di consultazione', async () => {
  const w = prepara();
  await w.eval("_p158Esegui(['c1'],'esporta')");
  const s = w.eval('window.__scaricati');
  assert.strictEqual(s.length, 1);
  assert.ok(/^nutrigest_conflitto_\d{4}-\d{2}-\d{2}_\d{4}\.json$/.test(s[0].n), s[0].n);
  assert.strictEqual(s[0].o.record[0].locale.note, 'scritto sul Mac');
  assert.strictEqual(s[0].o.record[0].remoto.note, 'scritto sull iPhone');
  assert.ok(/NON si reimporta/.test(s[0].o.avviso));
});

test('senza rete NON si esegue nessuna scelta: niente perso, niente cambiato', async () => {
  for (const scelta of ['ricarica', 'sovrascrivi', 'esporta']) {
    const w = prepara({ reteGiu: true });
    assert.strictEqual(await w.eval("_p158Esegui(['c1'],'" + scelta + "')"), 'annullato', scelta);
    assert.strictEqual(w.eval('db.pazienti[0].note'), 'scritto sul Mac', scelta);
    assert.strictEqual(w.eval('window._p69ForceOverwrite.has("c1")'), false, scelta);
    assert.strictEqual(w.eval('window._dirtyIds.has("c1")'), true, scelta + ': la modifica locale resta da inviare');
    assert.strictEqual(archivio(w).length, 0, scelta);
    assert.ok(w.eval('window.__notif.join(" ")').indexOf('Non ho cambiato niente') !== -1, scelta);
  }
});

test('l\'archivio tiene le ultime 20 copie', async () => {
  const w = prepara();
  for (let i = 0; i < 23; i++) await w.eval("_p158CopiaSicurezza(['c1'],'ricarica')");
  assert.strictEqual(archivio(w).length, 20);
});

test('importa() rifiuta un file di conflitto e non tocca i dati', async () => {
  const w = prepara();
  w.eval('window.__alert=[];alert=function(m){window.__alert.push(m);};window.__confirm=0;confirm=function(){window.__confirm++;return true;};');
  const file = new w.File([JSON.stringify({ tipo: 'nutrigest-conflitto', versione: 1, record: [] })], 'x.json', { type: 'application/json' });
  w.importa({ target: { files: [file], value: 'x' } });
  await new Promise(r => setTimeout(r, 200));
  assert.strictEqual(w.eval('window.__confirm'), 0, 'non deve nemmeno chiedere «Sostituire tutti i dati?»');
  assert.ok(/CONFLITTO/.test(w.eval('window.__alert[0]||""')));
  assert.strictEqual(w.eval('db.pazienti.length'), 1);
});

test('GUARDIA — i pulsanti del dialogo passano tutti dalla rete di sicurezza', () => {
  const src = fs.readFileSync(INDEX_PATH, 'utf-8');
  const i = src.indexOf('function _p69DialogoConflitti');
  const corpo = src.slice(i, src.indexOf('\n}\n', i));
  assert.ok(corpo.length > 200);
  assert.strictEqual((corpo.match(/_p158Esegui\(/g) || []).length, 3, 'tre scelte, tre passaggi da _p158Esegui');
  assert.ok(!/_p69RisolviRicarica\(|_p69RisolviSovrascrivi\(|_p69EsportaLocali\(/.test(corpo),
    'il dialogo non deve chiamare direttamente una scelta che scarta una versione');
});
