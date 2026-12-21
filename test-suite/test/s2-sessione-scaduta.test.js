// ── P113 — sessione che scade: un solo rinnovo, scritture mai col pass scaduto ──
// Scritti PRIMA del rimedio (21 dic 2026): descrivono il comportamento VOLUTO.
// Finché P113 non è implementata, i test di difetto devono essere ROSSI;
// quelli marcati CONTROLLO devono essere verdi prima e dopo.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const { extractMainScript } = require('./_extract');

const CODE = extractMainScript();
const risposta = (status, body) => ({ ok: status >= 200 && status < 300, status,
  json: async () => body, text: async () => JSON.stringify(body) });

// Finto server: il refresh_token vale UNA volta sola; si scrive solo col pass nuovo.
function finto({ rete = true, erroreServer = false, rifiutaRinnovo = false, pianiRemoti = [] } = {}) {
  const s = { rinnovi: 0, usati: new Set(), scritture: [], rifiutaRinnovo, rete, erroreServer };
  s.fetch = async (url, opt = {}) => {
    await new Promise(r => setTimeout(r, 5));
    if (String(url).includes('grant_type=refresh_token')) {
      if (!s.rete) throw new TypeError('Load failed');
      if (s.erroreServer) return risposta(503, { error: 'down' });
      s.rinnovi++;
      const rt = JSON.parse(opt.body).refresh_token;
      if (s.rifiutaRinnovo || s.usati.has(rt)) return risposta(400, { error: 'invalid_grant' });
      s.usati.add(rt);
      return risposta(200, { access_token: 'NUOVO', refresh_token: rt + '+', expires_at: Date.now() / 1000 + 3600, user: { email: 'a@b.it' } });
    }
    const nuovo = (opt.headers || {}).Authorization === 'Bearer NUOVO';
    if ((opt.method || 'GET') !== 'GET') {
      s.scritture.push({ url: String(url), passValido: nuovo });
      return nuovo ? risposta(201, []) : risposta(401, { code: '42501' });
    }
    return risposta(200, String(url).includes('/piani') ? pianiRemoti.map(data => ({ id: data.id, data })) : []);
  };
  return s;
}

function avvia(server) {
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>',
    { runScripts: 'dangerously', url: 'https://example.com/', virtualConsole: new VirtualConsole() });
  const w = dom.window;
  const el = w.document.createElement('script');
  el.textContent = CODE;
  w.document.body.appendChild(el);
  w.fetch = server.fetch;
  w.localStorage.setItem(w.eval('NG_SESSION_KEY'), JSON.stringify({ access_token: 'SCADUTO', refresh_token: 'r1', expires_at: Date.now() / 1000 - 60 }));
  w.salvaCredenzialiPersistenti('a@b.it', 'r1');
  return w;
}

test('P113 — due richieste di rinnovo insieme fanno UN solo rinnovo', async () => {
  const s = finto(); const w = avvia(s);
  const [a, b] = await Promise.all([w.assicuraTokenValido(), w._aiTokenPerProxy(false)]);
  assert.strictEqual(s.rinnovi, 1, 'il buono è monouso');
  assert.ok(a === true && b === 'NUOVO', 'entrambi ottengono il pass nuovo');
});

for (const [nome, prepara, salva] of [
  ['piani', "", "pushPianoSupabase({id:'p1',pazienteId:'x',pianoJSON:[]})"],
  ['ricette', "db.ricette=[{id:'mia'}];", 'pushRicetteSupabase()'],
  ['eventi', "db.eventi=[{id:'e1'}];", 'pushEventiSupabase()'],
  ['entrate', "db.entrate=[{id:'n1'}];", 'pushEntrateSupabase()'],
]) {
  test(`P113 — ${nome}: col pass scaduto si rinnova PRIMA di scrivere`, async () => {
    const s = finto(); const w = avvia(s);
    w.eval(prepara);
    const ok = await w.eval(salva);
    assert.ok(s.scritture.length >= 1, 'la scrittura è partita');
    assert.ok(s.scritture.every(x => x.passValido), 'nessuna scrittura col pass scaduto');
    assert.strictEqual(ok, true);
  });
}

test('P113 — senza rete all\'avvio il «resta connesso» NON si cancella', async () => {
  const s = finto({ rete: false }); const w = avvia(s);
  w.localStorage.removeItem(w.eval('NG_SESSION_KEY'));
  await w.verificaSessioneEAvvia();
  assert.ok(w.getCredenzialiPersistenti(), 'un errore di rete non è un rifiuto del server');
});

test('P113 — CONTROLLO: se il server RIFIUTA il buono, il «resta connesso» si cancella', async () => {
  const s = finto({ rifiutaRinnovo: true }); const w = avvia(s);
  w.localStorage.removeItem(w.eval('NG_SESSION_KEY'));
  await w.verificaSessioneEAvvia();
  assert.strictEqual(w.getCredenzialiPersistenti(), null);
});

test('P113 — un piano rifiutato dal server NON sparisce alla sincronizzazione dopo', async () => {
  const vecchio = { id: 'gia-sul-server', pazienteId: 'x', pianoJSON: [] };
  const s = finto({ rifiutaRinnovo: true, pianiRemoti: [vecchio] }); const w = avvia(s);
  w.eval("db.piani=[{id:'gia-sul-server',pazienteId:'x',pianoJSON:[]},{id:'nuovo',pazienteId:'x',pianoJSON:[]}];");
  assert.strictEqual(await w.eval('pushPianoSupabase(db.piani[1])'), false, 'premessa: il server lo rifiuta');
  await w.pullPianiSupabase();
  assert.ok(w.eval("db.piani.some(p=>p.id==='nuovo')"), 'il piano mai arrivato deve restare sul dispositivo');
});

test('P113 — il piano rimasto in attesa parte da solo appena il server lo accetta', async () => {
  const s = finto({ rifiutaRinnovo: true }); const w = avvia(s);
  w.eval("db.piani=[{id:'nuovo',pazienteId:'x',pianoJSON:[]}];");
  assert.strictEqual(await w.eval('pushPianoSupabase(db.piani[0])'), false);
  assert.deepStrictEqual(Array.from(w._pianiNonInviati()), ['nuovo'], 'segnato in attesa');
  s.rifiutaRinnovo = false;
  assert.strictEqual(await w._pianiRiprovaInvio(), 1);
  assert.strictEqual(w._pianiNonInviati().length, 0, 'tolto dall\'attesa solo dopo la conferma');
  assert.ok(s.scritture[s.scritture.length - 1].passValido);
});

test('P113 — CONTROLLO: un piano NON in attesa e assente dal server sparisce al pull (eliminato altrove)', async () => {
  const s = finto({ pianiRemoti: [] }); const w = avvia(s);
  w.eval("db.piani=[{id:'eliminato-altrove',pazienteId:'x',pianoJSON:[]}];");
  await w.pullPianiSupabase();
  assert.strictEqual(w.eval('db.piani.length'), 0, 'la protezione vale solo per i piani in attesa');
});

test('P113 — chi arriva subito dopo col buono appena speso non ne spende un altro', async () => {
  const s = finto(); const w = avvia(s);
  const a = await w.rinnovaSessioneConRefreshToken('r1');
  const b = await w.rinnovaSessioneConRefreshToken('r1');
  assert.strictEqual(s.rinnovi, 1);
  assert.ok(a && b && b.access_token === 'NUOVO', 'stesso esito, nessun rifiuto');
});

test('P113 — server in errore (503) all\'avvio: il «resta connesso» NON si cancella', async () => {
  const s = finto({ erroreServer: true }); const w = avvia(s);
  w.localStorage.removeItem(w.eval('NG_SESSION_KEY'));
  await w.verificaSessioneEAvvia();
  assert.ok(w.getCredenzialiPersistenti());
});

test('P113 — un errore di rete non viene ricordato: quando la rete torna, il rinnovo riesce', async () => {
  const s = finto({ rete: false }); const w = avvia(s);
  assert.strictEqual(await w.assicuraTokenValido(), false);
  s.rete = true;
  assert.strictEqual(await w.assicuraTokenValido(), true);
  assert.strictEqual(s.rinnovi, 1);
});

// Guardia meccanica (regola 26): ogni funzione che SCRIVE su Supabase controlla il
// pass, oppure sta qui sotto col motivo. Se diventa rosso: aggiungere
// `await assicuraTokenValido();` prima della scrittura, NON allargare l'elenco
// senza un motivo vero.
const SENZA_CONTROLLO_MOTIVATO = {
  _analisiSangueUpsert: 'chiamata solo da pushToSheets e _pushRigaPerId, gia\' controllate a monte',
  _pushRigaPerId: 'chiamata solo da _flushDirtyIds, che usa _garantiscoSessionePerSync',
  _rinnovaSessioneUnaVolta: 'e\' il rinnovo stesso',
  aiCall: 'usa _aiTokenPerProxy, che rinnova da se\'',
  eseguiLogin: 'accesso: il pass non esiste ancora',
  eseguiLogout: 'uscita',
  eseguiRegistrazione: 'accesso: il pass non esiste ancora',
  eseguiRecuperoPassword: 'accesso: il pass non esiste ancora',
  testConn: 'prova di connessione dalle Impostazioni, non salva dati',
};
test('P113 — GUARDIA: nessuna funzione scrive su Supabase senza controllare il pass', () => {
  const fs = require('fs');
  const righe = fs.readFileSync(require('./_extract').INDEX_PATH, 'utf-8').split('\n');
  const scrive = new Set(), controlla = new Set(); let fn = null;
  for (const r of righe) {
    const m = r.match(/^(?:async )?function ([A-Za-z0-9_$]+)/); if (m) fn = m[1];
    if (!fn) continue;
    if (/method: *.(POST|PATCH|DELETE)/.test(r)) scrive.add(fn);
    if (/assicuraTokenValido\(\)|_garantiscoSessionePerSync\(\)/.test(r)) controlla.add(fn);
  }
  const scoperte = [...scrive].filter(f => !controlla.has(f) && !SENZA_CONTROLLO_MOTIVATO[f]);
  assert.deepStrictEqual(scoperte, [], 'scritture senza controllo del pass');
  const superflue = Object.keys(SENZA_CONTROLLO_MOTIVATO).filter(f => !scrive.has(f) || controlla.has(f));
  assert.deepStrictEqual(superflue, [], 'eccezioni non piu\' necessarie: toglierle dall\'elenco');
});
