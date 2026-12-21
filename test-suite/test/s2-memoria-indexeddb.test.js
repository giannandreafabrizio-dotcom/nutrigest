// ── P71 (20 dic 2026) — memoria locale in IndexedDB + salvataggio che non lancia ──
// Perché esiste: su Safari (Mac e iPhone) localStorage si ferma a ~5 MB. Superato il
// limite, saveLocal() lanciava un'eccezione non gestita e il chiamante si fermava
// PRIMA del push al server: un paziente nuovo era visibile a schermo e non arrivava
// mai su Supabase (incidente reale, nov 2026). Questi test fissano:
//   1. la migrazione localStorage → IndexedDB (copia verificata, poi spazio liberato);
//   2. che dopo la migrazione il db si salva e si rilegge da IndexedDB;
//   3. che un residuo scritto da una versione vecchia non vince su IndexedDB;
//   4. che saveLocal() NON lancia mai, anche a memoria piena (il push prosegue);
//   5. che prima del caricamento saveLocal() non scrive il db vuoto sopra quello vero.
// IndexedDB è simulato con fake-indexeddb: JSDOM non lo implementa.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const { IDBFactory } = require('fake-indexeddb');
const { extractMainScript } = require('./_extract');

const CODE = extractMainScript();

function avvia({ idb, ls } = {}) {
  const vc = new VirtualConsole(); // silenzio: l'init senza markup reale genera errori attesi
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>',
    { runScripts: 'dangerously', url: 'https://example.com/', virtualConsole: vc });
  const w = dom.window;
  if (idb) w.indexedDB = idb;
  if (ls) Object.keys(ls).forEach(k => w.localStorage.setItem(k, ls[k]));
  const el = w.document.createElement('script');
  el.textContent = CODE;
  w.document.body.appendChild(el);
  return w;
}
async function aspetta(cond, ms = 4000) {
  const t0 = Date.now();
  while (!cond()) {
    if (Date.now() - t0 > ms) throw new Error('timeout in attesa della condizione');
    await new Promise(r => setTimeout(r, 10));
  }
}
const pronto = w => () => w._ngStorage && w._ngStorage.precaricato && !w._ngStorage.scritturaInCorso;
function idbGet(idb, k) {
  return new Promise((res, rej) => {
    const rq = idb.open('nutrigest', 1);
    rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
    rq.onsuccess = () => {
      const g = rq.result.transaction('kv', 'readonly').objectStore('kv').get(k);
      g.onsuccess = () => { rq.result.close(); res(g.result === undefined ? null : g.result); };
      g.onerror = () => rej(g.error);
    };
    rq.onerror = () => rej(rq.error);
  });
}
function idbPut(idb, k, v) {
  return new Promise((res, rej) => {
    const rq = idb.open('nutrigest', 1);
    rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
    rq.onsuccess = () => {
      const tx = rq.result.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(v, k);
      tx.oncomplete = () => { rq.result.close(); res(); };
      tx.onerror = () => rej(tx.error);
    };
    rq.onerror = () => rej(rq.error);
  });
}
const dbJson = (...ids) => JSON.stringify({ pazienti: ids.map(id => ({ id, nome: 'P-' + id })) });

test('P71 — MIGRAZIONE: il db in localStorage passa in IndexedDB, verificato, e libera localStorage', async () => {
  const idb = new IDBFactory();
  const originale = dbJson('a', 'gianluca');
  const w = avvia({ idb, ls: { ng_db: originale } });
  await aspetta(pronto(w));
  assert.strictEqual(w._ngStorage.modo, 'indexeddb');
  assert.strictEqual(w.eval('db.pazienti.length'), 2, 'i pazienti caricati sono quelli migrati');
  assert.strictEqual(w.localStorage.getItem('ng_db'), null, 'localStorage liberato dopo la verifica');
  assert.strictEqual(await idbGet(idb, 'ng_db'), originale, 'copia identica in IndexedDB');
  assert.strictEqual(await idbGet(idb, 'ng_db_copia_migrazione'), originale, 'copia di sicurezza conservata');
});

test('P71 — dopo la migrazione saveLocal scrive in IndexedDB e al riavvio si rilegge da lì', async () => {
  const idb = new IDBFactory();
  const w = avvia({ idb, ls: { ng_db: dbJson('a') } });
  await aspetta(pronto(w));
  w.eval("db.pazienti.push({id:'nuovo',nome:'Gianluca'}); saveLocal();");
  await aspetta(pronto(w));
  assert.strictEqual(w.localStorage.getItem('ng_db'), null, 'niente torna in localStorage');
  assert.match(await idbGet(idb, 'ng_db'), /"id":"nuovo"/);
  // riavvio: stesso IndexedDB, localStorage vuoto
  const w2 = avvia({ idb });
  await aspetta(pronto(w2));
  assert.deepStrictEqual(w2.eval("db.pazienti.map(p=>p.id).join(',')"), 'a,nuovo');
});

test('P71 — salvataggi ravvicinati: vince sempre l\'ultimo stato, nessuna scrittura persa in coda', async () => {
  const idb = new IDBFactory();
  const w = avvia({ idb });
  await aspetta(pronto(w));
  w.eval("for(let i=0;i<25;i++){ db.pazienti.push({id:'p'+i}); saveLocal(); }");
  await aspetta(pronto(w));
  const salvato = JSON.parse(await idbGet(idb, 'ng_db'));
  assert.strictEqual(salvato.pazienti.length, 25);
});

test('P71 — RESIDUO: con dati sia in IndexedDB sia in localStorage vale IndexedDB, il residuo si conserva', async () => {
  const idb = new IDBFactory();
  await idbPut(idb, 'ng_db', dbJson('buono1', 'buono2'));
  const residuo = dbJson('vecchio');
  const w = avvia({ idb, ls: { ng_db: residuo } });
  await aspetta(pronto(w));
  assert.strictEqual(w.eval("db.pazienti.map(p=>p.id).join(',')"), 'buono1,buono2');
  assert.strictEqual(w.localStorage.getItem('ng_db'), null);
  assert.strictEqual(await idbGet(idb, 'ng_db_residuo_localstorage'), residuo);
});

test('P71 — senza IndexedDB l\'app resta su localStorage, con avvio sincrono come prima', () => {
  const w = avvia({ ls: { ng_db: dbJson('x') } });
  assert.strictEqual(w._ngStorage.modo, 'localStorage');
  assert.strictEqual(w.eval('db.pazienti.length'), 1, 'caricato subito, senza attese');
});

test('P71 — MEMORIA PIENA: saveLocal NON lancia, registra l\'errore e il codice dopo prosegue (push)', () => {
  const w = avvia({ ls: { ng_db: dbJson('x') } });
  const orig = w.Storage.prototype.setItem;
  w.Storage.prototype.setItem = function (k, v) {
    if (k === 'ng_db') { const e = new Error('The quota has been exceeded.'); e.name = 'QuotaExceededError'; throw e; }
    return orig.call(this, k, v);
  };
  const proseguito = w.eval("var _dopo=false; saveLocal(); _dopo=true; _dopo");
  assert.strictEqual(proseguito, true, 'prima del P71 qui partiva un\'eccezione e il push non avveniva');
  assert.ok(w._ngStorage.ultimoErrore, 'errore registrato');
  assert.strictEqual(w._ngStorage.ultimoErrore.quota, true, 'riconosciuto come memoria piena');
  w.Storage.prototype.setItem = orig;
  w.eval('saveLocal()');
  assert.strictEqual(w._ngStorage.ultimoErrore, null, 'il salvataggio successivo riuscito spegne l\'errore');
});

test('P71 — prima del caricamento saveLocal non scrive il db vuoto sopra la copia vera', () => {
  const w = avvia({ ls: { ng_db: dbJson('vero') } });
  w._ngStorage.precaricato = false;
  w.eval('db={pazienti:[]}; saveLocal();');
  assert.strictEqual(w.localStorage.getItem('ng_db'), dbJson('vero'));
});

test('P71 — il db non si scrive in localStorage da nessun altro punto del codice', () => {
  const scritture = CODE.match(/localStorage\.setItem\(\s*DB_KEY/g) || [];
  assert.strictEqual(scritture.length, 1, 'l\'unica scrittura diretta è il ripiego dentro saveLocal()');
  assert.ok(!/localStorage\.setItem\(\s*['"]ng_db['"]/.test(CODE));
});
