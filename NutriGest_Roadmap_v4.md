# NutriGest — Roadmap unificata (pianificazione + analisi CTO)

**Documento di lavoro operativo.** Unifica la Roadmap Due (pianificazione: priorità, dipendenze, categorie) e l'Analisi Critica CTO (per ogni voce: critica + soluzione ottimizzata + scheda C/I/R + modello + autonomia). Erano due documenti separati con lo stesso scheletro P-numerato — fusi l'8 luglio 2026 in un'unica fonte per eliminare la duplicazione (chunk concorrenti nel retrieval) e avere **una sola casa per voce**. Ogni critica è ancorata a comportamenti verificati nel codice.

> **REGOLA FONDAMENTALE E PERMANENTE:** il File di Contesto descrive SEMPRE il presente, questa Roadmap SEMPRE il futuro. Quando una voce è sviluppata, chiusa e testata: esce da qui ed entra nel Contesto (funzionalità) + CHANGELOG (commit), nello stesso momento. Nessuna voce vive in entrambi.

> **Numerazione:** P1–P58 = storica (voci chiuse nel Contesto/CHANGELOG). Voci nuove da P59.

**Come si legge questo file (regola dal 18 lug 2026):** lo stato ufficiale di ogni voce vive **SOLO nella sua SCHEDA** qui sotto (Stato · Priorità · dipendenze · note di chiusura). La cronologia completa — cosa è successo, quando, con quale commit — vive **SOLO nel CHANGELOG.md**. Questo file non contiene più riepiloghi di stato duplicati: se una frase fuori dalle schede contraddice una scheda, **fa fede la scheda**. Il vecchio riepilogo che stava qui è stato spostato integralmente nel CHANGELOG (voce del 18 lug 2026).

**Ultimo allineamento — PARZIALE: 4 agosto 2026, codice al commit `c9fffac`.** Attenzione a cosa vuol dire «parziale»: in quella passata sono state riverificate riga per riga contro `index.html` e `CHANGELOG.md` **soltanto** le voci **P61, P4, P37, P122, P124b, P73, P66c, P40, P35, P65** e la sigla **F5** (ogni correzione è marcata «verificato 4 ago 2026» nella scheda relativa). **Tutto il resto del file NON è stato riverificato al commit `c9fffac`**: per le altre voci l'ultimo allineamento generale resta quello del **18 lug 2026, commit `e536b95`**. Questa riga non è una garanzia sull'intero documento.

**12 luglio 2026:** scoperto (screenshot console + Supabase Advisor) che `sincronizzaTutto()` andava in `42501` (RLS violation su `pazienti`) dopo ~1h di sessione. Diagnosi: schema/RLS/policy `owner_all_*` erano corretti (colonna `user_id default auth.uid()`, `NOT NULL`, policy `WITH CHECK (user_id = auth.uid())`); il bug era in `index.html` — `getSessioneSalvata()` cancellava la sessione scaduta perdendo il `refresh_token`, poi `supaHeaders()` ripiegava in silenzio sulla chiave anonima → scrittura anonima → RLS la respingeva. **P105 chiude questo** (commit `d32f6aa`). Restano da fare, dal Security Advisor visto nella stessa sessione: **P106** (funzione `rls_auto_enable()` SECURITY DEFINER eseguibile da public/signed-in) e **P107** (Leaked Password Protection disabilitata) — voci nuove sotto. **Aggiornamento 13 lug 2026:** **P106 chiusa** (REVOKE, non DROP — scoperta dipendenza da event trigger `ensure_rls`, v. voce sotto); **P107 bloccata**, non eseguibile sul piano Supabase attuale (richiede Pro).

**Tentata 9 lug 2026, rimandata:** P72 (SRI CDN) — bloccata da un limite d'ambiente, non da una decisione di prodotto: vedi voce sotto.

**Legenda scheda:** Complessità / Impatto / Rischio su scala 1-5 · Autonomia LLM: **L0** = esegue solo ciò che è scritto, zero iniziativa (dati pazienti / clinica) · **L1** = micro-ottimizzazioni locali ammesse (naming, refactor nel file toccato) · **L2** = può proporre alternative ma NON applicarle senza ok.

---

## Guida modello/effort (quale Claude usare per ogni blocco)

> Regola pratica: **decidere o toccare dati pazienti reali → Opus/Fable, effort High/Max, Thinking ON. Eseguire una decisione già presa, lavoro meccanico → Sonnet, effort Low/Medium, Thinking OFF.**
> Il selettore modello+effort è nell'app, accanto al tasto invio (clic sul nome del modello).
> **Procedura:** prima di iniziare un punto della roadmap, Claude dichiara modello/effort consigliato per quel punto specifico, così Fabrizio può cambiarlo nel selettore prima di procedere.

> 🚫 **QUESTA TABELLA NON È UNA FONTE DI STATO. (verificato 4 ago 2026)** Serve a **una cosa sola**: dire *quale modello e quale effort* usare quando si lavora su una voce. Se una riga qui dice o lascia intendere che una voce è aperta, chiusa, da fare o bloccata, **quell'informazione non conta**: lo stato ufficiale vive **solo nella SCHEDA della voce**, più in basso in questo file. La presenza di una voce in questa tabella **non significa che sia da fare**.
> **Perché sta scritto qui:** l'audit del 4 agosto 2026 ha trovato che è proprio da questa tabella che sono nate le due divergenze più gravi del file — **P73** (elencata qui come lavoro da fare, Opus/High/ON, mentre la sua scheda la dà CHIUSA dal 16 lug 2026, commit `34dd1ae`) e **P61** (che la tabella non barrava e la cui scheda diceva ancora «Da fare», mentre è chiusa dal 7 lug 2026, commit `ed1e3e9`). Entrambe corrette il 4 ago 2026. Regola operativa: **quando una voce si chiude, la sua riga qui si barra** (`~~P__~~ ✅`), come già fatto per P68, P105, P106, P108, P109, P111, P112, P55, P119-P122, F5-salvaPaz, F6, F7, F9.

| Voce / blocco | Modello | Effort | Thinking | Perché |
|---|---|---|---|---|
| **P63b** controlli coerenza import InBody | Opus | Alto | ON | ✅ Chiusa 31 lug 2026 in forma ridotta (no tabella-spunte, sì controlli aritmetici) — da collaudare |
| **P65** repo privato | — (manuale) | — | — | Operazione GitHub di Fabrizio, 5 minuti |
| ~~**P66c**~~ ✅ chiusa 18 lug 2026 (chiusura trasporto diretto legacy, commit `e536b95` — v. scheda) | — | — | — | — |
| **P66d** proxy Fase 2 (quota) | Opus/Fable | High | ON | Costi per utente multi-tenant |
| **P67** pacchetto GDPR | — | — | — | T1 chiusa (eu-west-1), T2 sospesa (da confermare con consulente), T3 bozza tecnica pronta, T4 da fare |
| ~~**P68**~~ ✅ chiusa 9 lug 2026 (v. sopra) | — | — | — | — |
| ~~**P105**~~ ✅ chiusa 12 lug 2026 (fix sessione, v. sopra) | — | — | — | — |
| ~~**P106**~~ ✅ chiusa 13 lug 2026 (REVOKE su `rls_auto_enable()`, event trigger `ensure_rls` intatto, v. sotto) | — | — | — | — |
| **P107** attivare Leaked Password Protection | — (manuale) | — | — | 🔴 Bloccata: richiede piano Supabase Pro (verificato 13 lug 2026) |
| **P70** escaping XSS | Sonnet | Medium | OFF | Meccanico ma esteso (186 innerHTML), a lotti |
| **P71** IndexedDB | Opus | High | ON | ✅ Chiusa e collaudata 21 dic 2026 (G1+G3, commit `f55a6ad`) |
| **P72** SRI CDN | — | — | — | ✅ Chiusa 13 lug — self-hosting invece di SRI |
| ~~**P73**~~ ✅ chiusa 16 lug 2026 (revisione linguaggio prescrittivo, commit `34dd1ae` — v. scheda; resta solo il punto 4, lista sentinella come test, spostato dentro P78) | — | — | — | — |
| **P75** SMTP proprio | Sonnet | Low | OFF | Configurazione Supabase + DNS |
| **P76** gestione errori visibile | Sonnet | Medium | OFF | Sostituzione catch vuoti, notifiche |
| **P79** billing Stripe | Opus | Max | ON | Denaro reale, webhook, stati abbonamento |
| ~~**P108 Fase 0**~~ ✅ chiusa 13 lug 2026 (catalogo unico + id stabile, commit `f574bb5`) | — | — | — | — |
| ~~**P108 Fase 1**~~ ✅ chiusa 13 lug 2026 sera (sezione Alimenti, v. sotto) | — | — | — | — |
| ~~**P109**~~ ✅ chiusa 13 lug 2026 (valori CREA-INRAN, 68/95 buchi colmati, commit `937cf17`) | — | — | — | — |
| ~~**P111**~~ ✅ chiusa 13 lug 2026 (badge piano parziale, commit `737b790`) | — | — | — | — |
| ~~**P110**~~ ✅ chiusa 13 lug 2026 (scanner barcode Open Food Facts, commit `689cfd8`) | — | — | — | — |
| ~~**P112**~~ ✅ chiusa 14 lug 2026 sera (pannello alimenti unificato + Componi a mano col Generatore AI, commit `2cd0230`→`5173a75`→`c421a07`) | — | — | — | — |
| ~~**P55**~~ ✅ chiusa 9 lug 2026 (`getTargetAttivi`, commit `85b18ea`) | — | — | — | — |
| **P33b** aggancio auto alternative | Opus | High | ON | Evoluzione P33, decisione dopo uso sul campo |
| **P33c** piano lungo a ricetta singola | Opus | High | ON | Tocca struttura piano + export |
| ~~P37~~ ❌ escluso, ~~P80~~ ✅ chiusa parziale, ~~P83~~ ❌ annullato (14 lug 2026) | — | — | — | — |
| ~~**P119**~~ ✅ chiusa e collaudata 25 lug 2026 (pescata bilanciata ispirazione, fase 2 da fare — v. scheda) | Sonnet | Medium | OFF | Selezione dell'ispirazione, non regola clinica |
| ~~**P120**~~ ✅ chiusa e collaudata 25 lug 2026 (storico InBody ordinato + data del test, fase 2 da fare — v. scheda) | Sonnet | Medium | OFF | Ordine e data del dato, nessuna soglia clinica |
| ~~**P121**~~ ✅ chiusa 25 lug e **collaudata 26 lug 2026** (motore unico grammature alternative — v. scheda) | Opus | High | ON | Tocca le grammature del piano: regole cliniche decise da Fabrizio |
| ~~**P122**~~ ✅ **CHIUSA E COLLAUDATA 26 lug 2026** — 5 tappe + 5 correzioni, provata in studio su paziente reale (v. scheda) | Opus/Fable | High | ON | Le soglie di grasso essenziale e le regole dei cicli sono sicurezza clinica, non parametri |
| ~~**F6**~~ ✅ chiusa 25 lug 2026 (campo obiettivo sparito dal modal: ogni salvataggio lo azzerava — v. scheda P122) | Fable | High | ON | Perdita silenziosa di un dato di anamnesi |
| ~~**F7**~~ ✅ chiusa 26 lug 2026 (altezza, peso e «non rinuncia a» spariti dal modulo: azzerati a ogni salvataggio — audit su tutti i 56 campi) | Opus | High | ON | Perdita silenziosa di dati anagrafici |
| **F8 — nota TDEE**: il selettore LAF manuale non esiste più nel markup (`mac-laf`) — per il paziente senza alcun dato di attività il ripiego fissa 1.20 in silenzio e la UI dice "da selezione manuale". Da decidere: ricreare il selettore o cambiare il messaggio. Trovata dall'audit globale del 26/7; `testConn()`/`cfg-url` è codice morto da rimuovere con P49. | Sonnet | Low | OFF | Nessuna perdita dati: default prudente, ma il messaggio mente |
| **P123** ✅ chiusa e **collaudata** 26 lug 2026 (le strade: dal traguardo alle calorie e alle settimane — v. scheda) · **resta la parte keto** | Opus/Fable | High | ON | Ritmi di dimagrimento e guardrail: decisioni cliniche |
| **P124** ✅ chiusa 26 lug 2026 — **da collaudare** (import referti del sangue: valori correggibili a mano + tre controlli anti-errore — v. scheda) | Opus | High | ON | Un valore di laboratorio sbagliato che entra nella cartella clinica è sicurezza clinica |
| **P125** ✅ chiusa 26 lug 2026 — **da collaudare** (ricerca fra i 119 parametri + LDL stimato con Friedewald — v. scheda) · **resta l'elettroforesi in frazioni** | Opus | High | ON | Una formula clinica fuori dal suo campo di validità è un numero che sembra un risultato |
| **P126** ✅ chiusa 26 lug 2026 — **da collaudare** (il contesto AI citava ore/tipo/intensità: i campi che il motore MET scarta — v. scheda) | Opus | High | ON | L'AI commentava un carico allenante diverso da quello su cui erano calcolati i macro |
| **P127** ✅ chiusa 26 lug 2026 — **da collaudare** (la verifica al controllo: cos'è successo davvero e la strada da ritarare — v. scheda) | Opus | High | ON | Ritmo reale, soglie di leggibilità del dato e proposta di ritaratura: decisioni cliniche |
| **P128** — colorazione automatica quando il DB alimenti diventerà grande (codice a barre): regole sui numeri d'etichetta invece che su liste di nomi + stato "non valutato" — v. scheda | Opus | High | ON | Soglie nutrizionali e significato del "bianco": sicurezza clinica |
| ~~**F9**~~ ✅ **CHIUSA 26 lug 2026** — tabella vecchia e secondo motore eliminati, un solo vocabolario di colori, migrazione idempotente sui dati esistenti — v. scheda | Opus | High | ON | Colori clinici invisibili ai controlli di sicurezza |
| **P129** — riscrivere le 9 condizioni che vivevano solo nella tabella vecchia (stitichezza, gonfiore, menopausa, ciclo abbondante + 5 interazioni con i farmaci) — v. scheda | Opus | High | ON | Liste cliniche e interazioni farmacologiche: le decide Fabrizio |
| ~~**F5-salvaPaz**~~ ✅ chiusa 25 lug 2026 (l'anagrafica cancellava percorso/referti/richieste — v. scheda P122) | Opus | High | ON | Perdita silenziosa di dati clinici |
| P19, P25, P4, P3 (prodotto) | Opus | High | ON | Sono decisioni, non esecuzione |
| P84–P89 (nuove funzioni prodotto) | Opus prima (decisione), Sonnet poi | High→Medium | ON→OFF | Prima il disegno, poi l'esecuzione |
| P35, P43, P90–P101 (UX/pulizia) | Sonnet | Low/Medium | OFF | Meccaniche o estetiche, rischio basso |
| P38–P42 (trigger futuri) | da valutare al momento | — | — | Dipende dalla natura specifica quando si attivano |
| P47–P53, P102–P104 (long-term) | Opus/Fable | High | ON | Conversazioni di strategia/business |

---

## Blocchi di esecuzione e findings trasversali

> ⚠️ **FOTOGRAFIA STORICA — congelata il 18 lug 2026.** Questi blocchi erano il piano di battaglia dell'8 luglio 2026 e **non vengono più aggiornati**: lo stato reale di ogni voce è nella sua SCHEDA. Conservati come documento di pianificazione d'epoca. (Lo stato scritto qui dentro può essere superato — es. il Blocco C dà P66c ancora da fare, ma è chiusa dal 18 lug.)

> Riconciliati l'8 lug 2026 con lo stato reale: **P78, P61, P62, P77 sono chiusi** (vedi CHANGELOG). Ciò che resta dei blocchi è segnato sotto.

**F1 — "Resurrezione" dei pazienti eliminati. ✅ CHIUSO.** Con il sync a push completo, last-write-wins, un paziente eliminato dal dispositivo A veniva ripubblicato da B al primo `save()`: mancava un marcatore di eliminazione. Risolto con un **tombstone** (`db._deleted` con timestamp, TTL 90gg, consultato da push e pull) integrato in **P64** (commit `ffec363`/`1ba666a`→`cd5a14a`, 8 lug 2026) — prerequisito logico anche di P69 (chiusa il 9 lug 2026).

**F2 — I test prima del validatore. ✅ ASSORBITO.** P78 era classificata MEDIA ma è la rete dell'intero blocco clinico (P61 senza golden test è un validatore non validato). Chiusa il 7 lug (commit `ba5c109`) come prerequisito pratico prima di P61: il principio ha tenuto.

**F3 — Blocchi di esecuzione consigliati** (stato aggiornato):
- **Blocco A — Rete clinica:** P78 ✅ → P61 ✅ + P62 ✅ + P77 ✅ + P55 ✅ (9 lug 2026). *(chiuso)*
- **Blocco B — Integrità del dato:** tombstone + P64 ✅ → P68 ✅ (9 lug 2026) → P69 ✅ (9 lug 2026). *(chiuso)*
- **Blocco C — Fondamenta SaaS:** P65 (scan storico fatto, resta decisione Vercel/GitHub a pagamento) + P72 ✅ → P66 (Fase 0+1 ✅, resta Fase 2 quota + commit di chiusura) → P75 → P67 (T1 ✅, T2 sospesa, T3/T4 in corso) → P79. *(in corso)*
- **Blocco D — Prodotto:** P90 (riprogettato, vedi FOCUS) → ~~P82~~ ✅ chiusa 12 lug 2026 (v. archivio) → P37 → ~~P84~~ ✅ chiusa 17 lug 2026. *(aperto)*

**F4 — "Aggiungi un avviso" dove serve "elimina la doppia fonte".** P55 e parte di P76: la soluzione non è notificare la divergenza ma renderla impossibile (funzione sorgente unica). Principio permanente (Scoperta tecnica #13).

**F5 — Vittoria gratuita non in roadmap:** PostgREST permette proiezioni nel JSON (`select=id,data->>nome,updated_at`): la lista pazienti può smettere di scaricare i blob interi **oggi**, senza migrazione. Inserita come fase 0.5 di P74.

> ⚠️ **COLLISIONE DI SIGLA — «F5» ha significato due cose diverse. (verificato 4 ago 2026)** Fino al 4 agosto 2026 la sigla `F5` indicava **due findings distinti**, entrambi veri: **(1) F5 — Vittoria gratuita** (questa qui sopra: proiezioni PostgREST sulla lista pazienti, poi diventata fase 0.5 di P74, dei findings trasversali dell'8 lug 2026); **(2) F5** = il bug del 25 lug 2026 in cui `salvaPaz` cancellava in silenzio percorso, referti del sangue e richieste esami. Per togliere l'ambiguità il **secondo** è stato rinominato **`F5-salvaPaz`** in tutto questo file; `F5` senza suffisso resta la vittoria gratuita PostgREST. Nel **CHANGELOG.md** la serie `F5/F6/F7` (voci del 25-26 lug 2026) si riferisce sempre a **`F5-salvaPaz`**, e il CHANGELOG non è stato rinominato: è storia già scritta.

---

# PRIORITÀ 0 — Sicurezza clinica e del dato

### P63 — Conferma con diff per gli import AI dei referti ✅ CHIUSA (commit `8c9e77a`, 8 lug 2026 — Analisi del sangue; l'InBody è coperto in forma diversa da P63b, 31 lug 2026)
**L'APPROCCIO ORIGINARIO:** tabella campo→attuale→estratto con checkbox, evidenza fuori-range, scrittura solo dopo conferma.
**LA CRITICA DEL CTO:** giusto, ma se la tabella viene costruita a mano per ~117 voci analisi + campi InBody diventa un muro di codice fragile e non riusabile. E manca la memoria: dopo la conferma non resta traccia di COSA è arrivato da AI.
**LA SOLUZIONE OTTIMIZZATA:** componente **generico guidato dallo schema**: `RANGE_RIF` enumera già campi, label e range → il diff per le analisi si genera da lì; per InBody si definisce una piccola mappa campi equivalente. Pattern staging: l'estrazione scrive in `_staging`, mai su `p.*`; la conferma applica solo le righe spuntate. Normalizzazione input (virgole decimali, unità note) PRIMA del confronto; delta anomalo (>50% dal valore precedente) evidenziato. Provenienza per campo: `{fonte:'ai-import', data, file}` nel meta — costa nulla e serve a GDPR (P67) e a P100/P101 (debug estrazioni).
**FOCUS COMPONENTI COINVOLTI:** Frontend (componente diff riusabile) + struttura dati (meta provenienza, additivo, retrocompatibile). AI Layer invariato.
**SCHEDA:** Stato: **CHIUSA** (commit `8c9e77a`) · Priorità: Alta · C: 3 | I: 4 | R: 1 · Modello: Sonnet (Media), design del componente dichiarato prima · Autonomia: L1. — *Nota di chiusura: implementata come da soluzione ottimizzata (componente generico su ANALISI/RANGE_RIF esistenti, staging + modal diff, provenienza p._analisiMeta). Scope ridotto rispetto all'originale su decisione di Fabrizio: solo Analisi del sangue in questa sessione, InBody resta aperto.*

### P124 — Import referti del sangue a prova di errore di lettura ✅ CHIUSA E COLLAUDATA 26 luglio 2026 (collaudo in due giri: il primo ha generato P124b, il secondo superato)
**DA DOVE NASCE:** caso reale del 26/7. Su un referto fotografato (una pagina ruotata di 90°), su 16 valori estratti **7 erano sbagliati**: cinque erano l'intervallo di riferimento copiato al posto del risultato (Creatinina `0.72-1.18`, e-GFR `89-98`, Azotemia `30-25`, B12 `197-771`, Folati `4.5-23.2`), uno aveva perso la virgola (TSH `1560` invece di `1,560`) e uno una cifra (Vitamina D `2.3` invece di `21,3`). Fabrizio se n'è accorto guardando, e **non è potuto intervenire**: la finestra di conferma di P63 era di sola lettura.
**IL PROBLEMA DI FONDO:** l'estrazione AI veniva trattata come un dato e non come una proposta. Gli unici avvisi esistenti (fuori range, delta >50%) giudicavano la *clinica* del valore, non la *plausibilità della lettura* — e tacevano proprio sui valori inventati, perché `0.72-1.18` non è un numero e `1560` non ha un precedente con cui confrontarsi.
**LA SOLUZIONE (tre pezzi, tutti nella stessa consegna):**
**A — correzione a mano nella finestra di conferma.** La colonna "Estratto" è un campo scrivibile, col riferimento dell'esame stampato accanto al nome. Correggere una riga sospetta **rimette la spunta da sola**. Il valore corretto a mano è tracciato come `ai-import-corretto` in `p._analisiMeta` (distinto da `ai-import`): misura nel tempo quanto e dove l'AI sbaglia.
**B — tre controlli deterministici** (`_impControllaValore`), indipendenti dall'AI e quindi funzionanti *proprio quando* l'AI sbaglia: forma di intervallo · stesse cifre del range stampato dal laboratorio · ordine di grandezza oltre il fattore 10 rispetto a `RANGE_STD`. Righe sospette **deselezionate**, in rosso, con banner esplicativo.
**C — prompt riscritto:** copiare il numero cifra per cifra come stampato (virgola italiana compresa; la conversione la fa `_impNormalizzaNumero`), istruzione esplicita colonna Esito/Risultato vs colonna dei riferimenti, e **omettere** l'esame quando la lettura è incerta.
**LA DECISIONE CHIAVE — quando NON suggerire:** la correzione automatica ("usa 1.56") si propone SOLO se lo spostamento della virgola riporta il valore dentro il riferimento. Sulla Vitamina D, 2.3 × 10 = 23 sarebbe stato plausibile e sbagliato (il vero era 21.3): lì l'app dice solo "ricontrollalo sul referto". *Un suggerimento sbagliato è peggio di nessun suggerimento: il primo si accetta, il secondo si controlla.*
**SCARTATO PER ORA (opzione D):** pulsante "rileggi questo valore" con una seconda chiamata AI mirata sul singolo esame. Costa una chiamata a click e i tre controlli prendono già 7 errori su 7 del caso reale. Si riapre se il collaudo mostra errori che sfuggono a tutti e tre — tipicamente un numero plausibile e dentro il riferimento (Trigliceridi 91 letto 21): contro quello esiste solo l'occhio umano, ed è il motivo per cui A viene prima di B.
**COLLAUDO DA FARE:** ricaricare il referto del caso reale e verificare **(1)** che le cinque righe-intervallo arrivino in rosso e deselezionate; **(2)** che il TSH proponga "usa 1.56" e che il click funzioni; **(3)** che la Vitamina D sia segnalata **senza** proporre 23; **(4)** che correggendo a mano `2.3` → `21,3` la spunta si rimetta e il valore salvato sia `21.3`; **(5)** che i valori corretti (Ferritina, Ferro, FT3, FT4…) NON siano segnalati — un allarme che suona sempre è un allarme che si impara a ignorare; **(6)** che il referto creato contenga solo le righe spuntate.
**SECONDO COLLAUDO (26/7, stesso giorno) → P124b.** Ricaricato il referto, stavolta come PDF a 4 pagine: **~25 valori sbagliati su 32**, ma in modo NUOVO — riga sbagliata, non colonna. Piastrine prendeva il valore dell'Emoglobina, TSH quello di FT4; come "riferimento" tornavano `pg` e `migliaia/mmc`. **Causa:** il PDF è una scansione senza testo con le pagine ruotate di 90°, e **la rotazione dichiarata nel file era sbagliata** (`/Rotate 270`, ma l'orientamento giusto è 180 — provate tutte e quattro in un browser vero). Correzione in tre pezzi: **(1)** le pagine le rende l'app con pdf.js, dritte, con la rotazione **rilevata** da una chiamata piccola (vale anche per le foto storte); **(2)** una pagina per chiamata; **(3)** l'**impronta della riga** — voce, valore, unità e riferimento chiesti dalla stessa riga e controllati fra loro: se il riferimento non è un intervallo o l'unità non è quella dell'esame, la riga è disallineata e viene scartata (14 righe sbagliate su 25 prese da questi due soli controlli). Verificato in Chromium headless sul PDF vero. Test 318 → **327**. Nuove dipendenze: `vendor/pdf.min.js`, `vendor/pdf.worker.min.js`.
**COLLAUDO P124b: SUPERATO (26/7), con tre code corrette nella stessa giornata.** La terza: i PREFISSI delle unità (nanomoli/micromoli/millimoli) facevano scattare l'allarme «riga disallineata» su righe giuste — Omocisteina 11,3 e Creatinina 97 µmol/L. `_impStessaGrandezza` ora confronta la grandezza fisica a meno del prefisso; il caso in cui la scala conta davvero resta coperto dall'ordine di grandezza. Test 330 → **334**.
**COLLAUDO P124b: SUPERATO (26/7).** Ricaricato il PDF vero: pagine raddrizzate di 270°, emocromo corretto (GB 5,0 · GR 5,2 · Neutrofili 2,7 · Linfociti 1,7), TSH e FT4 al posto giusto. Niente più scivolamento di riga. Due code corrette subito: **(a)** i leucociti compaiono in percentuale E in valore assoluto e venivano segnalati come conflitto su cinque voci — ora fra due righe dello stesso esame si tiene quella con l'unità attesa, e il conflitto resta solo quando l'unità non decide; **(b)** come data del referto era stata letta la **data di nascita** del paziente (06/03/1990 invece del 17/06/2026): data plausibile e formalmente corretta, quindi invisibile — ora il prompt avverte e l'app rifiuta la data se coincide con `p.nascita` o è nel futuro. Test 327 → **334**.
> 📓 **STORICO — NON È LAVORO DA FARE. (verificato 4 ago 2026)** La lista qui sotto è la **checklist originale** scritta *prima* del collaudo di P124b, conservata per memoria di cosa era stato chiesto di verificare. **Quel collaudo è stato eseguito e SUPERATO il 26/7** — lo dicono le due righe «COLLAUDO P124b: SUPERATO (26/7)» immediatamente sopra, che riportano gli esiti punto per punto (pagine raddrizzate di 270°, emocromo corretto, TSH e FT4 al posto giusto, righe disallineate deselezionate col motivo). **Non rieseguire questa lista credendo che sia aperta**: la dicitura «DA FARE» qui sotto è il testo d'epoca, non lo stato attuale. Lo stato attuale della voce è nella SCHEDA in fondo. *(Titolo storico conservato integralmente sotto.)*
**~~COLLAUDO P124b DA FARE~~ → SUPERATO IL 26/7/2026** *(testo originale, pre-collaudo)*: ricaricare il PDF di Mangini e controllare **(1)** che compaia l'avviso "↻ Pagine raddrizzate di N°"; **(2)** che i valori dell'emocromo corrispondano davvero al referto (Globuli bianchi 5,0 · Emoglobina 15,1 · Piastrine 173 · MCV 85,7); **(3)** che TSH sia 1,560 e FT4 1,17, non scambiati; **(4)** che le righe eventualmente disallineate arrivino deselezionate col motivo scritto.
**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA il 26 lug 2026** *(riga corretta il 10 ago 2026: diceva «CHIUSA, da collaudare» mentre quattro righe più sopra lo stesso blocco scrive due volte «COLLAUDO P124b: SUPERATO (26/7)». Il collaudo è avvenuto in due giri lo stesso giorno: il primo ha trovato ~25 valori sbagliati su 32 in forma nuova — riga sbagliata invece di colonna — e ha generato **P124b**; il secondo, sul PDF vero, è **superato** con tre code corrette in giornata. La correzione del 4 agosto aveva sistemato il corpo della voce e lasciato la scheda, cioè proprio il punto a cui la correzione stessa rimandava.)* · Priorità: Alta · Categoria: Sicurezza clinica / Import AI · Modello: Opus · Autonomia: L1 · Test 305 → **330** (`s2-import-referto-controlli.test.js`), in due tappe: P124 (correzione a mano + controlli) e P124b (pagine dritte + impronta della riga). Estende P63 (staging + diff) e P118 (referti datati, range del laboratorio), che restano invariate.

### P125 — Ricerca fra i parametri + LDL stimato (Friedewald) ✅ CHIUSA 26 luglio 2026 — **DA COLLAUDARE**
**DA DOVE NASCE:** tre proposte di Fabrizio a fine giornata, discusse prima di scrivere codice. Due fatte, una rimandata di proposito.
**1. RICERCA.** 119 voci in 23 sezioni: trovarne una voleva dire aprire le sezioni a una a una. Casella in cima alla scheda, filtro dal vivo, sezioni con risultati aperte da sole e richiuse alla cancellazione, ESC pulisce, ricerca anche sui titoli di sezione. **Il punto tecnico che decide tutto:** corrispondenza per **parole-prefisso** e non per sottostringa — `"vit d"` come sottostringa NON esiste dentro "vitamina d". Un test verifica che tutte e 119 le voci siano raggiungibili dalla loro prima parola.
**2. LDL STIMATO.** `Totale − HDL − TG/5`, nel pannello dei calcoli derivati. **Non scrive nella casella LDL**: un valore calcolato in un campo di valori misurati è una doppia fonte, la famiglia F4/P118/P120. **Nessun semaforo**, coerente con RANGE_RIF livello B: il target LDL dipende dal rischio CV del singolo. **Campo di validità applicato:** sopra 400 di trigliceridi non calcola e dice perché (inapplicabile ≠ impreciso); avvisa se TG>200 (sottostima → non-HDL), se la stima è sotto 70, e se il laboratorio ha misurato un LDL diverso (fa fede il misurato). Agganci `valido`/`avviso`/`dec` aggiunti a `calcolaIndice` in forma **generica**, non come caso speciale dell'LDL.
**RIMANDATA — elettroforesi proteica in frazioni.** Oggi è una sola casella di testo libero: non entra in nessun calcolo, non ha andamento, non ha semaforo. Trasformarla in 5 frazioni (albumina, α1, α2, β, γ) richiede decisioni cliniche. **Decisione già presa: percentuali** (sempre stampate, riferimenti standard) — scelta fatta apposta per non ripetere il pasticcio % / valore assoluto dei leucociti di P124b. Da valutare l'avviso sul picco monoclonale nelle γ: se ci sarà dovrà dire "manda dal medico", non interpretare.
**COLLAUDO DA FARE:** **(1)** scrivere `vit d`, `ferrit`, `glob bianc`, `tiroid` e controllare che trovi quello che ti aspetti; **(2)** cancellare la ricerca → le sezioni tornano come prima (chiuse se vuote); **(3)** su un paziente con colesterolo, HDL e trigliceridi compilati, la scheda **LDL stimato (Friedewald)** nel pannello calcoli; **(4)** che la casella LDL resti **vuota**; **(5)** su un paziente con LDL misurato dal laboratorio, la nota di confronto sotto il numero.
**SCHEDA:** Stato: **CHIUSA, da collaudare** · Priorità: Media · Categoria: Usabilità + calcoli clinici · Modello: Opus · Autonomia: L1 · Test 334 → **350** (`s2-analisi-ricerca-ldl.test.js`).

### P63b — Controlli di coerenza sull'import InBody ✅ CHIUSA in forma ridotta 31 lug 2026 — **DA COLLAUDARE**
**Descrizione:** `loadInbodyPDF` oggi scrive i valori estratti direttamente nei campi del paziente. Estendere a InBody lo stesso pattern staging+diff già chiuso per Analisi del sangue (commit `8c9e77a`): tabella "campo → valore attuale → valore estratto" con checkbox per riga, evidenza dei valori fuori range o con delta anomalo, scrittura solo dopo conferma, provenienza in meta.
**Motivo:** stesso rischio di P63 originaria (errore di estrazione AI che finisce nei dati clinici senza revisione), non ancora coperto per InBody — scelta di Fabrizio di fare prima solo Analisi del sangue, il caso con più campi (~117).
**RIAPERTA E CHIUSA IN FORMA DIVERSA — 31 luglio 2026.** La decisione dell'8 luglio poggiava su un presupposto mai verificato: che gli errori di lettura fossero rari. Il 31 luglio Fabrizio ha caricato **25 referti veri**: circa 1 su 2 con almeno un errore, 1 su 5 con un errore grave (6-7 sul grasso viscerale, 4-5 numeri confusi — il peggiore una **massa magra di 45 kg letta 88 kg**, plausibile a colpo d'occhio e quindi invisibile).
**NON è tornata la tabella con le spunte** — quel no resta valido, costerebbe un clic anche quando è tutto giusto. È entrato invece il **pezzo B di P124** tradotto sull'InBody: controlli deterministici che parlano solo quando i conti non tornano. E qui sono più forti che sul sangue, perché **i valori InBody sono legati da identità aritmetiche** ("peso = massa grassa + massa magra" è la definizione con cui la bilancia stampa il foglio): l'errore si trova con una sottrazione, senza AI e senza il referto.
`_ibControllaCoerenza` (pura) — somma · % grassa · BMI · acqua/massa magra · muscolare ≤ magra · viscerale 1-20. Più l'avviso fisso sotto il pulsante di import, che **nomina i tre campi che hanno davvero sbagliato** (dire "ricontrolla i numeri" non dice all'occhio dove guardare). Tolleranze larghe di proposito; non blocca il salvataggio (a differenza della data di P120).
**PERCHÉ IL CROSS-CHECK MIFFLIN NON BASTAVA:** `calcolaTDEE` usa `lastIb.mb`, il MB **letto dal referto**, non ricavato dalla massa magra — quindi una massa magra sbagliata non sposta le calorie, sposta `_avvisoProteineDeficit` (soglia su g/kg FFM), la linea massa magra del Percorso e la riga del contesto AI. Il danno è nel **giudizio clinico**, non nel numero.
**RESTA FUORI, DICHIARATO:** la scansione retroattiva dei referti già in archivio (Fabrizio ha corretto i 25 a mano). **Non richiede i PDF** — legge i numeri già in cartella — quindi resta disponibile a costo basso se in futuro si vuole sapere quanti dati storti sono ancora in giro. Il parser del grasso viscerale resta **P100**: è un valore isolato, nessuna somma lo smaschera; ora però i referti veri che falliscono esistono.
**SCHEDA:** Stato: ✅ **CHIUSA in forma ridotta** (31 lug 2026) — **DA COLLAUDARE** · Priorità: ALTA · Categoria: Sicurezza clinica / InBody · Dipendenze: nessuna · Autonomia: L1 · Test 452 → **472** (`s2-inbody-coerenza.test.js`).
**COLLAUDO DA FARE:** **(1)** caricare un referto corretto e verificare che **non compaia nulla** (è la prova più importante: un avviso che suona sempre smette di essere letto); **(2)** mettere a mano una massa magra doppia e controllare che compaia il riquadro rosso e che i tre campi si bordino; **(3)** correggere il valore e verificare che l'allarme sparisca **da solo**, senza premere nulla; **(4)** chiudere e riaprire il modale: nessun allarme ereditato; **(5)** che il salvataggio resti possibile anche con l'allarme acceso.
> *Nota di chiusura: a differenza dell'Analisi del sangue, InBody non sostituisce un valore corrente ma aggiunge una nuova misurazione a uno storico (`p.inbody[]`) — il confronto "attuale vs estratto" ha meno senso clinico qui (non si sta correggendo una misura precedente, se ne sta aggiungendo una nuova). Il costo del click aggiuntivo a ogni import, pagato sempre anche quando l'estrazione è corretta, non è stato ritenuto giustificato da Fabrizio per questo caso specifico. Restano invariati: scrittura diretta nei campi del form da parte di `loadInbodyPDF`, autofill anagrafica invariato (scrive subito, fuori da qualunque diff).*

> Nota di riconciliazione: voce presente in Roadmap Due ma non isolata nell'Analisi Critica (trattata lì solo come nota di chiusura dentro P63) — reintegrata dopo il controllo di completezza dell'8 luglio 2026, e chiusa come "decisa di non fare" nella stessa data dopo discussione pro/contro con Fabrizio.

### P65 — Repository privato
**L'APPROCCIO ORIGINARIO:** rendere privato il repo; verificare lo storico; nota su Pages a pagamento.
**LA CRITICA DEL CTO:** giusto e banale, ma la voce elude la decisione vera: **Pages-privato richiede piano a pagamento, e P51 (Vercel) è già in roadmap**. Pagare GitHub per poi migrare a Vercel è un doppio costo.
**LA SOLUZIONE OTTIMIZZATA:** decidere ORA in 10 minuti: se P66 si farà entro 2-3 mesi → migrare subito a Vercel (repo privato gratis, hosting gratis, Functions pronte per P66, preview deploy) e chiudere P51; altrimenti pagare GitHub e rimandare. ~~Scan dello storico commit per segreti in ogni caso (l'anon key è pubblica by design, ma verificare che non sia MAI passata una service_role o la chiave Anthropic).~~ → **✅ SCAN GIÀ FATTO, non ripeterlo (v. sotto).**
**✅ LO SCAN DELLO STORICO È STATO FATTO — 13 luglio 2026 (verificato 4 ago 2026).** Prova: `grep -n "460" CHANGELOG.md` → sessione pomeridiana/serale del 13 lug 2026, *«P65 — scan storico Git (**460 commit**) per segreti prima di rendere il repo privato: **nessuna chiave reale trovata** (solo placeholder UI `sk-ant-...`), **nessuna service_role/AWS key**, **nessun `.env` committato**, il file locale `password api keys.txt` non è mai stato tracciato. Repo pronto per essere reso privato; resta da decidere GitHub a pagamento vs migrazione a Vercel (P51)»*. Quindi il prerequisito di sicurezza è **soddisfatto** e il repo è **già pronto** a diventare privato: rifare lo scan sarebbe lavoro a vuoto (andrebbe semmai solo riesteso ai commit successivi al 13 lug, se si vuole essere pignoli).
**QUELLO CHE RESTA APERTO È SOLO UNA DECISIONE, non un lavoro tecnico:** **GitHub a pagamento** (per avere Pages su repo privato) **vs migrazione a Vercel** (repo privato + hosting gratis, e chiude P51). Nessun codice da scrivere in nessuno dei due casi. Nota di contesto: P66 Fase 0+1 è chiusa dall'8 lug 2026, quindi la condizione «se P66 si farà entro 2-3 mesi» che doveva guidare la scelta si è già **avverata** — l'ipotesi Vercel è quella che il ragionamento originale indicava.
**FOCUS COMPONENTI COINVOLTI:** Infrastruttura. Zero codice (o un file di config Vercel).
**SCHEDA:** Stato: **Aperta solo per la decisione GitHub-a-pagamento vs Vercel** — scan dello storico (460 commit) **già eseguito il 13 lug 2026, nessun segreto trovato**; repo pronto a essere reso privato · Priorità: Alta (costo ~zero) · C: 1 | I: 3 | R: 1 · Modello: nessuno (operazione manuale guidata) · Autonomia: L0 (esegue Fabrizio).

### P73 — Revisione linguaggio prescrittivo
**L'APPROCCIO ORIGINARIO:** audit dei testi hardcoded (Berberina in primis), riformulazione non prescrittiva o gating.
**LA CRITICA DEL CTO:** ok, ma come task una-tantum non impedisce la recidiva: il prossimo contenuto incollato riporterà "prescrivo".
**LA SOLUZIONE OTTIMIZZATA:** (1) audit completo con lista parole-sentinella (prescriv*, posologia, mg/die su integratori, "terapia") su TUTTI i contenuti (schede, concetti, prompt FX/WA — anche i prompt parlano al paziente); (2) riformulazione con Fabrizio voce per voce; (3) componente `disclaimerClinico()` unico riusato nei PDF; (4) la lista sentinella entra in P78 come test sui contenuti (grep automatico che fallisce se ricompaiono). Sinergia P53/MDR: il wording decide anche la classificazione regolatoria.
**FOCUS COMPONENTI COINVOLTI:** Contenuti + Frontend (PDF). Zero dati.
**SCHEDA:** Stato: **CHIUSA** (commit `34dd1ae`, 16 lug 2026) · Priorità: Alta · C: 2 | I: 4 | R: 1 · Modello: Fable 5 (revisione linguistico-legale) con Fabrizio in loop · Autonomia: **L0** (nessuna riformulazione autonoma di contenuto clinico). — *Nota di chiusura: audit completo eseguito su sentinelle prescriv*/posologia/mg-die/terapia — zero occorrenze residue verificate via grep. Riformulate voce per voce con Fabrizio: scheda Berberina (titolo, intestazione, dosaggi attribuiti agli studi anziché prescritti, rimosso "prodotto consigliato", disclaimer rafforzato) e scheda Vitamina D (stesso principio). Etichette UI "Spezie terapeutiche"→"Spezie funzionali" e "Routine giornaliera terapeutica"→"...di benessere". Creato componente `disclaimerClinico()` unico, inserito in coda alla sezione "Consigli per te" del PDF. Punto (4) — lista sentinella come test automatico — resta da fare, spostato dentro P78 (non ha senso come task isolato prima che esista la suite).*
---

# PRIORITÀ 0b — Architettura SaaS e conformità

### P66 — Proxy AI via Edge Functions ⭐ ✅ CHIUSA Fase 0+1 (commit `85fc8cd`, 8 lug 2026) + P66c chiusura trasporto diretto (commit `e536b95`, 18 lug 2026) — resta solo Fase 2 quota (P66d)
**L'APPROCCIO ORIGINARIO:** spostare le 8+ chiamate dietro una Edge Function autenticata: chiave lato server, rate-limit, consumi, modello centralizzato; migrazione una chiamata alla volta con fallback.
**LA CRITICA DEL CTO:** direzione sacrosanta, ma "migrare una chiamata alla volta" su 8 call-site significa toccare 8 volte fetch/headers/error handling sparsi. Manca il passo zero che riduce il rischio dell'80%: **prima si unifica il client, poi si cambia il trasporto**.
**LA SOLUZIONE OTTIMIZZATA:** Fase 0 (subito, anche prima di Supabase): wrapper unico `aiCall({tipo, messages, max_tokens, schema?})` che ingloba fetch, headers, timeout, retry-once, parsing errori, logging usage — le 8 chiamate diventano 8 one-liner. Fase 1: la Edge Function `ai-proxy` replica il contratto; `aiCall` cambia URL e smette di leggere la chiave da localStorage (che viene RIMOSSA, insieme a `window.prompt`); tabella `ai_usage {user_id, tipo, tokens, data}` scritta dalla funzione; registry modelli per `tipo` (fx/piano/import) lato server → cambio modello senza deploy client. Fase 2: quota per utente (409 con messaggio in UI). Decidere subito: streaming no (la UI attuale è attendi-e-mostra) — semplifica la funzione. **Edge case ignorato dalla roadmap:** la cache 90gg resta client e VA preservata (Scoperta #4) — il proxy non deve romperne l'hash.
**FOCUS COMPONENTI COINVOLTI:** AI Layer (tutto), Frontend (8 call-site → 1 wrapper), Database (tabella usage + RLS), Infrastruttura (prima Edge Function del progetto: setup CLI/secret una tantum).
**SCHEDA:** Stato: **CHIUSA Fase 0+1** (commit `85fc8cd`) · Priorità: Alta (keystone) · C: 4 | I: 5 | R: 3 · Modello: Fable 5 (Alto) per contratto+funzione; Sonnet (Media) per la sostituzione dei call-site · Autonomia: L1 (L0 sul flusso generazione piano). — *Nota di chiusura: 15 call-site reali migrati (non 8 come stimato), wrapper aiCall con registro modelli e log consumi (Fase 0); trasporto proxy Edge Function con fallback automatico al diretto, refresh token, kill-switch, verificato end-to-end in produzione con riga reale in ai_usage (Fase 1). GitHub↔Supabase deliberatamente non collegato (vedi Contesto v18, DECISIONI ARCHITETTURALI). Fase 2 (quota 409, P66d) resta DA FARE. Il commit di chiusura P66c — rimozione di trasporto diretto, chiave client e window.prompt — è stato FATTO il 18 lug 2026 (commit `e536b95`), dopo verifica di uso stabile del proxy in `ai_usage`.*

### P66c — Commit di chiusura: rimozione trasporto diretto legacy ✅ CHIUSA (commit `e536b95`, 18 lug 2026)
**Descrizione:** dopo qualche giorno di uso stabile in produzione col proxy (senza fallback anomali visibili in `ai_usage`), rimuovere da `aiCall` il ramo trasporto diretto, la lettura/scrittura di `anthropicApiKey` in localStorage e il `window.prompt` di `getAnthropicKey`. Da questo commit in poi la chiave Anthropic esiste SOLO come secret server-side.
**Motivo:** il fallback automatico introdotto in Fase 1 è per design una fase di transizione, non lo stato finale — serve a non fermare l'ambulatorio se il proxy ha un problema, ma la chiave non deve restare indefinitamente esposta lato client.
**SCHEDA:** Stato: **CHIUSA** (commit `e536b95`, 18 lug 2026) · Priorità: ALTA · Categoria: Sicurezza · Dipendenze: P66 Fase 1 (chiusa) + P105 (chiusa 12 lug 2026). — *Nota di chiusura (18 lug 2026, sessione Cowork con Fabrizio, autonomia L1 esecuzione / L0 sul flusso piano): precondizione verificata insieme sulla tabella `ai_usage` (~20 chiamate status 200 dall'8 al 17 lug, un solo user_id, su tutti i tipi — concetto, import-inbody, fx, ragionamento, piano). Rimossi: ramo trasporto diretto in `aiCall` (zero riferimenti residui ad api.anthropic.com), `getAnthropicKey`/`window.prompt`, lettura/scrittura di `anthropicApiKey` in localStorage, salvataggio chiave nelle Impostazioni. Nuovo helper `_aiPronto()` (utente collegato) al posto delle guardie 'hai la chiave?' sui ~15 call-site (inclusi 2 sfuggiti a un primo grep — giorno speciale P94 e voce-progresso — intercettati dal controllo di invarianti). Card Impostazioni → 'Servizio AI' con solo test via proxy; `initAntCard` bonifica la chiave legacy dai browser. Senza sessione o con proxy giù: errore chiaro, niente fallback silenzioso né kill-switch; rollback = `git revert e536b95`. Verifica: node --check ok, suite 63/63, invarianti di assenza chiave. Pulizia post-chiusura (commento/codice morto) nel commit successivo, stessa data — dettagli nel CHANGELOG.*

### P107 — Attivare Leaked Password Protection 🔴 BLOCCATA (piano a pagamento richiesto)
**Descrizione:** toggle in Supabase → Authentication → Sign In / Providers → Email → "Prevent use of leaked passwords", attualmente disabilitato (Info del Security Advisor, 12 lug 2026). Blocca password compromesse note (HaveIBeenPwned) in fase di signup/cambio password.
**Motivo:** protezione minima per gli account di studio (utenti da 42 e da 2 righe), un solo click.
**ESITO VERIFICA 13 luglio 2026:** feature disponibile solo su **piano Supabase Pro e superiori** ("Only available on Pro plan and above", confermato in dashboard). Sul piano attuale il toggle non è attivabile. Non è una svista di Fabrizio: è un limite del piano tariffario.
**SCHEDA:** Stato: **Bloccata — da fare quando si passa a Supabase Pro** · Priorità: Bassa (nessun impatto immediato: nessun altro accorgimento la sostituisce, ma il rischio residuo è basso — solo segnalazione preventiva, non un incidente in corso) · Categoria: Sicurezza · Dipendenze: upgrade piano Supabase · Esecuzione: manuale di Fabrizio in dashboard Supabase, 1 minuto, non appena il piano lo consente.

### P66d — Fase 2: quota AI per utente
**Descrizione:** nella Edge Function `ai-proxy`, aggiungere un controllo di quota per utente (conteggio/costo da `ai_usage`) con risposta 409 e messaggio in UI quando superata.
**Motivo:** senza quota, un solo utente in un prodotto multi-tenant potrebbe consumare costi illimitati; prerequisito per aprire l'accesso a utenti esterni (P53) e per un billing sostenibile (P79).
**SCHEDA:** Stato: Da fare · Priorità: MEDIA (sale ad ALTA quando si avvicina la vendita a terzi) · Categoria: Architettura / Costi · Dipendenze: P66 Fase 1 (chiusa, tabella `ai_usage` già esiste e già registra i consumi) · Modello: Opus/Fable (High).

> Nota di riconciliazione: P66c e P66d erano voci proprie in Roadmap Due, ridotte a nota di chiusura dentro P66 nell'Analisi Critica — reintegrate come voci tracciabili dopo il controllo di completezza dell'8 luglio 2026.

### P114 — Revisione motore TDEE (da revisione critica proposte ChatGPT, 19 lug 2026)
**Descrizione:** piano di miglioramento del motore TDEE nato dall'analisi critica di 11 proposte esterne, filtrate sul codice reale. Scartate: database MET a 150-200 voci (le 28 attuali + griglia coprono tutto), previsione perdita peso a data-obiettivo (regola 7000 kcal/kg falsa oltre 4-6 settimane), cambio formula MB (Katch-McArdle su FFM InBody è già la scelta corretta; più formule alternative = pseudo-precisione senza criterio di scelta), correttore fisso di adattamento metabolico (variabilità individuale troppo alta — sostituito dal TDEE osservato, passo 4). Verificato che cronotipo e orario allenamento NON entrano nel TDEE (già solo metadati: le proposte #8/#9 partivano da premessa errata).
**Passi in ordine di priorità:**
1. ✅ **NEAT continuo** (19 lug 2026): interpolazione lineare tra ancore sui centri delle vecchie 4 fasce — eliminato l'effetto scalino (+150 kcal per 1 passo al bordo 7500). Test numerico dedicato + 63/63.
2. ✅ **Modificatore lavoro nel NEAT** (22 lug 2026, pushato commit `f263ad1`, collaudato in produzione da Fabrizio lo stesso giorno): campi `fontePassi` (Misurati/Stimati) e `tipoLavoro` (Sedentario/In piedi/Pesante); bonus frazione MB (in-piedi +0.06, pesante +0.13) sommato alla frazione NEAT, con tetto totale 0.60. Anti doppio conteggio: bonus applicato SOLO quando `fontePassi ≠ 'misurati'` (con passi da smartwatch lo stare in piedi è già contato). Un lavoro attivo basta ad attivare il metodo MET anche senza passi. Test dedicati (`s2-tdee-lavoro-affidabilita.test.js`), suite 68→77.
3. ✅ **Guardrail aggiuntivi** (19 lug 2026): avviso surplus sulla % effettiva (>25%, raggiungibile digitando le kcal perché lo slider cappa ma il campo kcal no) + `_avvisoProteineDeficit` con soglia sempre su g/kg FFM InBody — standard: deficit ≤−20% con <1,5 rosso / <1,8 arancione; keto: solo soglia di sicurezza <1,2 (protocolli ADI/AME già validati). Senza FFM tace.
4. ✅ **TDEE osservato — prima release, solo informativo** (19 lug 2026): `calcolaTDEEOsservato` confronta Δpeso reale (InBody + pesate intermedie) con le kcal medie prescritte (media pesata sui giorni da `macrosStorico`), SOLO sul tratto stabilizzato (scarto dei primi 14 gg = fase acqua/glicogeno, validato su simulazioni). Guardie: ≥2 pesate dopo lo scarto · ≥21 gg stabilizzati · copertura target ≥60% · |Δ|≤2 kg/sett · risultato 600-6000 kcal. Riquadro informativo sotto lo storico TDEE con confronto stimato/osservato a semaforo (≤8% verde · ≤15% ambra · oltre rosso). **Non entra in nessun calcolo.** Resta per dopo: pulsante "Usa come TDEE" — solo quando Fabrizio si sarà fatto l'occhio sull'affidabilità coi pazienti reali.
5. ✅ **Indice di affidabilità della stima** (22 lug 2026, pushato commit `f263ad1`, collaudato in produzione da Fabrizio lo stesso giorno): `_affidabilitaTDEE` classifica 🟢 alta / 🟡 media / 🔴 bassa a punti sui dati disponibili (passi misurati vs stimati vs mancanti · allenamento in minuti vs ore approssimate · InBody >4 mesi · LAF manuale) e ne ricava un intervallo (±8/13/18%, ±20% su LAF manuale). Reso via `_affidabilitaHtml` nei box TDEE (apertura, Ricalcola, salvataggio). Non entra in nessun calcolo. Il passo 7 (cross-check Mifflin) si aggancia qui.
6. ✅ **TEF dinamico — informativo** (19 lug 2026): `_tefDinamico` calcola il TEF effettivo della dieta prescritta (proteine 25% / carbo 7,5% / grassi 2% dell'energia) e il TDEE che ne deriverebbe. Box informativo in `calcolaMacros` accanto agli avvisi. **Non agganciato al target**: eviterebbe la circolarità target→macro→TEF→target (2ª iterazione <5 kcal, effetto totale 40-80 kcal nel rumore → loop non giustificato). Utile soprattutto in keto (VLCKD ~−47 kcal, atteso). Aggancio al calcolo rimandato come i passi 3/4.
7. ✅ **Cross-check Mifflin-St Jeor come guardia** (24 lug 2026) — NON formula alternativa: `_mifflinBMR`/`_crossCheckMifflin` dentro `calcolaTDEE` calcolano il MB teorico (10×kg + 6.25×cm − 5×anni + M:+5/F:−161) e lo confrontano col MB del referto InBody; bandierina 🚩 resa da `_affidabilitaHtml` SOLO se diverge >15% (soglia STRETTA, scelta da Fabrizio: becca OCR/refusi/misure storte senza disturbare per la muscolatura alta, dove il MB InBody supera legittimamente Mifflin). `crossCheck` in entrambi i return; zero effetto sul TDEE (test dedicato lo verifica). Serve peso, altezza, età (da `nascita`) e sesso: se manca un dato il cross-check è `null` e non appare. Test dedicati (`s2-tdee-mifflin-orario.test.js`), suite 77→85.
8. ✅ **Orario allenamento nel contesto AI** (24 lug 2026) — `costruisciContestoPaziente` ora aggiunge nel blocco Attività una riga "Orario allenamento: …" (con la nota se Variabile) e una direttiva peri-workout (carboidrati facilmente digeribili ~1-2 h prima, quota proteica + carbo nel pasto successivo, sempre compatibile col regime e col budget carbo → sicura anche in keto; giorni OFF distribuiti normalmente). Abilita i suggerimenti pre/post-workout dell'AI. Nessun effetto sul calcolo. Coperto da test (`s2-tdee-mifflin-orario.test.js`).
9. ↗️ **Previsione dimagrimento: da data secca a range** — **EVOLUTO IN P115** (24 lug 2026): nella sessione di design del 24/7 Fabrizio ha deciso di elevare questo passo a funzione completa — la scheda "📈 Percorso" (timeline di periodizzazione con proiezione ibrida). Il lavoro prosegue nella scheda P115; la vecchia data secca in `calcolaMacros` (~r9656-9699, 7700 kcal/kg lineare) verrà sostituita/affiancata dalla proiezione della Tappa 2 di P115. Questo passo non va più lavorato dentro P114.
**FOCUS COMPONENTI COINVOLTI:** Motore TDEE (righe ~9056-9607 e ~10448-10555), contesto AI (passo 8). Zero modifiche a dati salvati: i `macrosTarget` sono snapshot e non vengono ricalcolati.
**SCHEDA:** Stato: **CHIUSA COME VOCE** (24 lug 2026 — passi 1-8 ✅ tutti fatti e in produzione; il passo 9 è confluito in P115 dove prosegue come Tappa 2) · Priorità: Media · Categoria: Motore clinico · Dipendenze: nessuna · Origine: revisione critica proposte ChatGPT, 19 lug 2026.

### P115 — Scheda "📈 Percorso": timeline di periodizzazione (nata il 24 lug 2026 dall'evoluzione di P114 passo 9)
**COS'È:** scheda dedicata nella cartella paziente per pianificare e leggere le FASI del percorso (deficit 2-3 mesi → mantenimento 1-2 mesi → …, per non stressare tiroide/metabolismo) e vedere il peso reale muoversi dentro le fasi, con proiezione a cono al posto della data secca. Design completo (mockup + decisioni) nel doc di progetto Claude "NutriGest_P9_Timeline_Ragionamento": grafico INTEGRATO (bande fasi + peso sullo stesso asse tempo, corsia energia separata in kcal — mai due scale sovrapposte, lezione anti-fiber), proiezione IBRIDA (teorica che si ricalibra sul TDEE osservato), strati dati come interruttori (versione tecnica per Fabrizio / pulita per il paziente), predisposizione al futuro livello "Piano vs Realtà" (consuntivo sgarri/aderenza dall'app paziente P50 — slot previsto, non costruito).
**TAPPE:**
1. ✅ **Fondamenta** (24 lug 2026): linguetta "📈 Percorso" (tra TDEE e Note cliniche), modello dati `p.percorso={inizio, fasi:[{tipo, settimane, pct}]}` con fasi consecutive per costruzione, editor completo (aggiungi/modifica/riordina/elimina, alternanza suggerita deficit↔mantenimento), grafico SVG con bande per fase, fasi future tratteggiate, peso reale da `_serieePesoOss` (● InBody / ○ pesate), linea "oggi", linea obiettivo, badge fase corrente. kcal per fase indicative (% del TDEE via `calcolaTDEE`). Lezione fuso orario: date fasi SEMPRE via `_percorsoIsoLocal` (locale), mai `toISOString` (UTC → slittamento di un giorno in Italia). Test `s2-percorso.test.js`, suite 85→92.
2. ✅ **Proiezione ibrida** (24 lug 2026) — `_percorsoProiezione` (pura): dal peso reale più recente proietta giorno per giorno lungo le fasi; intake = TDEE stimato×(1+pct/100), bilancio = intake − TDEE di riferimento (OSSERVATO `tdeeOss` se disponibile → "calibrata", altrimenti stimato → "teorica"), pendenza = bilancio/7700. In mantenimento calibrato con osservato<stimato la pendenza diventa positiva (l'adattamento si vede); un "deficit sulla carta" sotto l'osservato viene smascherato. Cono ±(0.25 kg + giorni×TDEE×rangePct%/7700), rangePct dall'affidabilità o 8% se calibrata; obiettivo come intervallo dal(ottimista)/al(prudente). **Data secca di `calcolaMacros` sostituita** dall'intervallo (settimane min–max, "arrivo tra X e Y", nota "a ritmo costante" + rimando alla scheda). Solo informativa (test fissa zero effetti sui calcoli). Test `s2-percorso-proiezione.test.js`, suite 92→98.
3. ✅ **Corsia energia** (24 lug 2026) — grafico a due corsie (solo col percorso; senza fasi layout compatto invariato, fissato da test): sotto il peso la corsia "Energia (kcal)" con asse proprio. `_percorsoSerieEnergia` (pura): introito prescritto passato dagli slot `macrosStorico` (slot valido fino al successivo) + futuro dalle fasi (tratteggiato); TDEE stimato a gradini storici (campo `tdee` degli slot) + tratto attuale; TDEE osservato come segmento viola sul suo tratto [dal..al]. La distanza arancio↔verde/viola è il deficit/surplus reale nel tempo (il finto deficit si vede qui e nella proiezione che risale). Test `s2-percorso-energia.test.js`, suite 98→103.
4. ✅ **Composizione + interruttori** (24 lug 2026) — linea massa magra `_percorsoSerieMassaMagra` (solo InBody, quadratini magenta tratteggiati) sullo STESSO asse kg del peso: il divario tra le due linee È la massa grassa, nessun calcolo aggiunto. % grassa in tooltip nativo SVG (`<title>`, hover sul marker). Interruttori strati (checkbox: massa magra, cono proiezione, corsia energia, dettagli fasi %/kcal) + due preset: 🔧 Vista tecnica (default, tutto acceso) e 🙂 Vista paziente (nasconde massa magra/energia/dettagli, lascia peso+bande+cono). Stato SOLO di sessione (`_percorsoLayersState`, mai su `p`, mai salvato — è una preferenza di visualizzazione, non un dato clinico). Test `s2-percorso-composizione.test.js`, suite 103→111.
5. ✅ **Slot consuntivo (predisposizione)** (24 lug 2026) — CONTRATTO DATI `p.consuntivo={fonte, giorni:[{data, aderenza:ok|parziale|sgarro, extraKcal, opz. extraProt/Carb/Grassi, passi, sonnoOre}]}` fissato per P50 (schema in Contesto/STRUTTURA DATI) + motore puro `_percorsoConsuntivo` (% aderenza, extra kcal, ritardo = extra÷7700, settimane perse = ritardo ÷ ritmo pianificato — media pesata fasi deficit). Nel grafico: striscia aderenza 🟢🟡🔴 (un rettangolino/giorno, tooltip) tra corsia peso ed energia + riga riepilogo + interruttore (acceso anche in vista paziente: è il momento educativo). Oggi degrada a INVISIBILE per tutti (nessun paziente ha il campo; layout al pixel come Tappe 3-4, fissato da test): si accenderà da solo quando P50 scriverà i dati. Test `s2-percorso-consuntivo.test.js`, suite 111→118.
**FOCUS COMPONENTI COINVOLTI:** scheda paziente (nuova linguetta + pannello, righe ~6020-6280), riuso `_serieePesoOss`/`calcolaTDEE`/`calcolaTDEEOsservato`. Dati: nuovi campi `p.percorso` e `p.consuntivo` (contratto per P50) nel blob paziente (sync invariato).
**SCHEDA:** Stato: **IMPLEMENTAZIONE COMPLETA — tutte le 5 tappe ✅ 24 lug 2026** (resta il collaudo in produzione di Fabrizio, poi la scheda si archivia; il livello "Piano vs Realtà" si accende con P50, architettura già pronta) · Priorità: Media · Categoria: Motore clinico / UI · Dipendenze: solo P50 per accendere il consuntivo · Autonomia: L1 con test verdi prima/dopo e approvazione di Fabrizio a ogni tappa · Origine: evoluzione di P114 passo 9, sessione di design 24 lug 2026.

### P67 — Pacchetto GDPR ⭐
**L'APPROCCIO ORIGINARIO:** consenso versionato, informativa, registro trattamenti, DPA/ruoli Supabase, residency UE, retention, export/oblio, valutare DPIA.
**LA CRITICA DEL CTO:** elenco giusto ma indistinto: mescola 30 minuti di verifica, modellazione dati, e deliverable legali che Claude non deve inventare. E ignora un dato imbarazzante già agli atti: **i backup CSV in chiaro sul Desktop (protocollo P29/P30) sono essi stessi un trattamento non protetto**.
**LA SOLUZIONE OTTIMIZZATA:** spacchettare in 4 tracce con nature diverse. (T1 — verifica, 30 min: regione del progetto Supabase = UE? Se no, è LA priorità: migrare prima che i dati crescano). (T2 — modello dati, sviluppo: `p.consensi[] {tipo, versioneInformativa, data, revocaData?}` + blocco funzioni cliniche senza consenso attivo + provenienza import di P63; export fascicolo = quello di P64). (T3 — legale, NON si genera: informativa, registro, DPA, EULA → consulente; Claude prepara solo la bozza tecnica dei flussi di dati da consegnargli). (T4 — igiene: policy backup, cifratura o eliminazione dei CSV desktop, retention con promemoria — il job automatico server arriva con P74/pg_cron). DPIA: con dati art. 9 la si fa comunque, è anche un ottimo documento di design.
**AGGIORNAMENTO 13 luglio 2026:** **T1 CHIUSA** — regione Supabase confermata `eu-west-1` (UE), nessuna migrazione necessaria. Prodotta la **bozza tecnica dei flussi di dati** per T3 (mappa dati/finalità/basi giuridiche/responsabili esterni/diritti interessato — da consegnare al consulente, non è un'informativa definitiva). **T2 (modello dati consensi + gate) SOSPESA**: Fabrizio in anni di attività non ha mai raccolto un consenso strutturato nel software (probabilmente gestito già su modulo cartaceo/informativa fuori app, come da prassi); inoltre se NutriGest diventa prodotto multi-tenant (P53), ogni nutrizionista cliente resterebbe verosimilmente titolare autonomo dei propri consensi — il software potrebbe non avere alcun obbligo di tracciarli. **Non si implementa T2 finché un consulente non conferma che serve.** Se il consulente conferma la necessità, si riapre come voce a sé stante.
**FOCUS COMPONENTI COINVOLTI:** Database (region check — fatto), Frontend (bozza dati — fatta), Processi (T3/T4).
**SCHEDA:** Stato: T1 ✅ Chiusa · T2 🟡 **Sospesa — da valutare con consulente** · T3 bozza tecnica pronta, testo legale da consulente · T4 da fare · Priorità: Alta pre-vendita · C: 3 (tecnico) | I: 5 | R: 2 · Modello: nessuno finché T2 non è confermata necessaria · Autonomia: **L0** su testi legali (mai generarli come definitivi).

### P70 — Escaping centralizzato (XSS)
**L'APPROCCIO ORIGINARIO:** `esc()` applicata progressivamente ai ~186 innerHTML, partendo dai campi liberi.
**LA CRITICA DEL CTO:** "applicare esc() 186 volte" è il modo giusto di generare 186 occasioni di regressione. E senza inventario, "progressivamente" significa "per sempre".
**LA SOLUZIONE OTTIMIZZATA:** (1) Audit una-tantum: script che elenca gli innerHTML con interpolazioni e classifica la sorgente (input utente libero / dati DB / costanti) → tabella; realisticamente i punti CALDI (nomi pazienti/ricette/alimenti custom, note, tag) sono 25-40, non 186. (2) Introdurre `esc()` + tagged template `html\`...\`` che escapa di default (opt-out esplicito `raw()`): i nuovi render nascono sicuri, i vecchi migrano per funzione di render, non per riga. (3) CSP: dirlo onestamente — con 357 handler inline una CSP seria è impossibile fino a P102; nel frattempo SRI (P72) e niente promesse. Rete: P78 con snapshot test dei render principali prima di toccare.
**FOCUS COMPONENTI COINVOLTI:** Frontend (render). Zero dati.
**SCHEDA:** Stato: Da fare · Priorità: Media (Alta a utenti esterni; PREREQUISITO di P41) · C: 3 | I: 4 | R: 3 (regressioni visive) · Modello: Sonnet (Media) a lotti, dopo audit approvato · Autonomia: L1.

### P70b — Durata del refresh_token in localStorage (30 giorni) ⚠️ DA RIVALUTARE
**Descrizione:** `salvaCredenzialiPersistenti` mantiene il refresh_token valido 30 giorni in localStorage. Da solo è un compromesso ragionevole per l'uso quotidiano; combinato con una superficie XSS aperta (P70 non ancora chiusa) diventa furto di sessione persistente.
**Motivo:** individuata nella revisione Fable 5 come voce "Media, condizionata a P70". **Nota:** da rivalutare quando si affronta P70, non prima — la decisione naturale è valutare un binding più corto (7 giorni) + logout remoto SOLO a P70 chiusa, non come intervento isolato.
**SCHEDA:** Stato: Da fare (a P70 chiusa) · Priorità: BASSA oggi, sale con P70 · Categoria: Sicurezza · Dipendenze: P70 (va rivalutata insieme, non prima).

> Nota di riconciliazione: voce assente dall'Analisi Critica (aggiunta alla Roadmap dopo la prima stesura, mai passata per la revisione CTO) — reintegrata dopo il controllo di completezza dell'8 luglio 2026. Merita revisione critica quando si arriva a lavorare P70.

### P75 — SMTP proprio
**L'APPROCCIO ORIGINARIO:** dominio email proprio con SPF/DKIM al posto del mittente Supabase Free; template personalizzati.
**LA CRITICA DEL CTO:** nulla da eccepire sul cosa; sul quando: senza dominio deciso (posizionamento — Valutazioni aperte) è prematuro. Non comprare due domini.
**LA SOLUZIONE OTTIMIZZATA:** trigger = acquisto dominio (decisione P52/P53). Poi: provider transazionale (Resend/Brevo), SPF+DKIM+DMARC, template conferma/recovery brandizzati, test su Gmail/Outlook. Mezza giornata, quasi tutta DNS.
**FOCUS COMPONENTI COINVOLTI:** Infrastruttura (Supabase Auth settings + DNS). Zero codice app.
**SCHEDA:** Stato: Da fare (a trigger) · Priorità: Media pre-vendita · C: 2 | I: 3 | R: 1 · Modello: guida testuale, nessun codice · Autonomia: L1.

### P76 — Gestione errori visibile
**L'APPROCCIO ORIGINARIO:** sostituire i ~14 catch vuoti con notif()+log; ripulire i ~69 console.log; mini-log in localStorage consultabile.
**LA CRITICA DEL CTO:** "notif() ovunque" produce alert-fatigue e il medico smetterà di leggerli in una settimana — peggio del silenzio. E cancellare i console.log butta via debuggabilità gratis.
**LA SOLUZIONE OTTIMIZZATA:** tassonomia a 3 livelli decisa a tavolino per ciascun catch: silenzioso-ma-loggato / toast non bloccante / bloccante (solo perdita dati e AI fallita). Nucleo: `logErr(area, err, ctx)` → ring buffer 100 voci in localStorage + pannello "Diagnostica" in Impostazioni con "copia per assistenza". I console.log NON si cancellano: si convertono in `dbg()` gated da flag `?debug` — puliti in produzione, vivi quando servono. `window.onerror`/`onunhandledrejection` → logErr (avrebbe reso visibile il bug emojiCache in 10 secondi).
**FOCUS COMPONENTI COINVOLTI:** Frontend trasversale (meccanico, per lotti).
**SCHEDA:** Stato: Da fare · Priorità: Media · C: 2 | I: 3 | R: 1 · Modello: Sonnet (Media), tassonomia approvata prima · Autonomia: L1.

### P79 — Billing Stripe
**L'APPROCCIO ORIGINARIO:** Checkout + portal + webhook Edge che scrive `subscriptions`; gate client + RLS; trial secondo P53.
**LA CRITICA DEL CTO:** tecnicamente giusto, ma per l'Italia manca il convitato di pietra: **fatturazione elettronica SDI**. Stripe non la fa nativamente: o si aggiunge un connettore (Fatture in Cloud API) o si valuta un merchant-of-record (Paddle/Lemon Squeezy: loro fatturano, tu incassi royalty — niente SDI tuo, fee più alta). Deciderlo DOPO aver costruito Stripe = rifare.
**LA SOLUZIONE OTTIMIZZATA:** decisione MoR vs Stripe+connettore fiscale PRIMA di scrivere codice (mezz'ora con commercialista). Poi, qualunque sia: webhook idempotente (event id dedup), stati `active/past_due/canceled` con grace period, gate lato RLS (colonna piano su profilo utente) non solo client, trial senza carta. Prerequisito duro: P66 (stessa infrastruttura functions).
**FOCUS COMPONENTI COINVOLTI:** Infrastruttura (Edge webhook), Database (subscriptions + RLS), Frontend (paywall states).
**SCHEDA:** Stato: Da fare (a P53 attivo) · Priorità: Alta solo pre-lancio · C: 4 | I: 5 | R: 4 (denaro reale) · Modello: Fable 5 (Alto) · Autonomia: **L0**.

---

# PRIORITÀ 1 — Bug aperti

### P151 — Chiave primaria senza `user_id` su 4 tabelle: debito che scade quando vendi ✅ CHIUSA 11 agosto 2026
**IL FATTO (verificato sul database il 6 agosto 2026, non dedotto dal codice):** su `pazienti`, `collections` e `analisi_sangue` la chiave primaria e' la coppia `(id, user_id)` — corretta. Su **`ricette`, `piani`, `entrate` ed `eventi` e' il solo `id`**: lo spazio degli identificativi e' condiviso fra tutti i clienti presenti e futuri.
**PERCHE' NON E' UN ALLARME OGGI:** gli id nascono da `uid()` = `Date.now().toString(36)` + 4 caratteri casuali base36. Una collisione richiede **lo stesso millisecondo E gli stessi 4 caratteri** (1 su 1.679.616 a parita' di ms): fra due utenti ~6·10⁻⁷ per evento. E dentro lo stesso utente il rischio e' praticamente nullo, perche' `uid()` viene chiamata una volta per azione (una nota, un evento, un referto), mai in ciclo stretto — verificato sulle 19 chiamate.
**PERCHE' VA COMUNQUE SISTEMATO PRIMA DI VENDERE:** le scritture usano `Prefer: resolution=merge-duplicates`, cioe' un upsert. Se l'id collide fra due utenti, il `DO UPDATE` viene filtrato dalla policy `USING (user_id = auth.uid())`, non trova la riga dell'altro e **il record del secondo utente non viene salvato**. I dati del primo NON vengono sovrascritti — RLS protegge — ma il secondo perde il salvataggio, e non e' detto che se ne accorga. La probabilita' cresce col numero di clienti, e la migrazione costa poco adesso e molto su dati di clienti veri.
**LA CORREZIONE:** portare la PK a `(id, user_id)` come sulle altre tre tabelle, e allineare il target di conflitto dell'upsert. Da fare con Fabrizio, mai di iniziativa: e' DDL sul database di produzione, dove `git revert` non esiste.
**CHIUSA L'11 AGOSTO 2026, in un'unica migrazione con P152 e P154** (`p151_p152_p154_pk_composta_timestamptz_rls_initplan`, progetto `zrhmspylnlklppvhgplp`). Verificato **prima** di scrivere, e questo e' il motivo per cui non e' fallita: `user_id` e' NOT NULL con default `auth.uid()` su tutte e quattro e **zero righe l'avevano nullo**; nessuna foreign key puntava alle PK da sostituire. Verificato **dopo**: PK `(id, user_id)` su tutte e quattro, **zero id duplicati**, e conteggi righe identici (ricette 27, piani 36, entrate 22). **L'allineamento dell'upsert non e' servito**, ed e' la scoperta della passata: i payload verso quelle tabelle non dichiarano `on_conflict`, quindi PostgREST usa la PK della tabella — che ora e' quella nuova. *Una riga di codice che non c'e' e' una riga che non si puo' dimenticare di cambiare.* Nessuna modifica a `index.html`.
**SCHEDA:** Stato: ✅ Chiusa 11 ago 2026 · Priorità: Media (Alta se si avvicina la vendita) · Categoria: Backend / Supabase · Dipendenze: nessuna · Complessità 2 · Impatto 4 · Rischio 4 · Autonomia LLM: **L0** — eseguita con OK esplicito di Fabrizio nello stesso messaggio.

### P152 — `updated_at` di due tipi diversi: fragilità latente, non bug ✅ CHIUSA 11 agosto 2026
**IL FATTO:** `updated_at` e' `timestamptz` su `pazienti`, `ai_usage`, `collections`, `analisi_sangue` e **`text`** su `ricette`, `piani`, `entrate`, `eventi`. Su quel campo i dispositivi decidono chi ha salvato per ultimo (regola 15).
**VERIFICATO SUI DATI, NON SUPPOSTO:** le quattro colonne di testo sono popolate al 100%, tutte in formato ISO, **tutte lunghe esattamente 24 caratteri, un solo formato**. Il confronto fra testi ISO a lunghezza fissa ordina correttamente nel tempo: **nessun bug attivo oggi**.
**PERCHE' RESTA IN ROADMAP:** una colonna di testo non garantisce nulla. Basta un punto del codice che scriva una data formattata diversamente (senza millisecondi, con offset invece di `Z`, o una stringa locale) perche' il confronto smetta di ordinare — e il sintomo sarebbe una modifica che sparisce passando da un dispositivo all'altro, cioe' invisibile finche' non e' successo. E' lo stesso schema della famiglia F4/regola 15: **il tipo giusto nel punto di scrittura vale piu' di qualunque controllo a valle.**
**LA CORREZIONE:** convertire le quattro colonne a `timestamptz`. Non urgente; da fare insieme a P151 per non toccare due volte le stesse tabelle.
**CHIUSA L'11 AGOSTO 2026**, nella stessa migrazione di P151 e P154. La conversione non poteva fallire e lo si sapeva prima: controllate **tutte e 131 le righe** delle quattro tabelle (27+36+22+46), **zero fuori dal formato ISO a 24 caratteri**. Dopo: `timestamptz` su tutte e otto le tabelle del progetto, nessuna esclusa. Lato client nessuna modifica: su quelle tabelle `updated_at` serve solo a `order=updated_at.desc` (che il server ora ordina come date) e a un `new Date(...)` che legge qualunque ISO. *Il difetto non mordeva; e' stato chiuso perche' costava un minuto adesso e una modifica che sparisce fra due dispositivi dopo.*
**SCHEDA:** Stato: ✅ Chiusa 11 ago 2026 · Priorità: Bassa · Categoria: Backend / Supabase · Dipendenze: chiusa insieme a P151 e P154 · Complessità 1 · Impatto 2 · Rischio 3 · Autonomia LLM: **L0**

### P154 — Le policy RLS rivalutano `auth.uid()` a ogni riga: terzo debito che scade quando vendi ✅ CHIUSA 11 agosto 2026
**IL FATTO (letto dal Performance Advisor e dalle policy vere il 10 agosto 2026, non dedotto dal codice):** tutte e **8** le tabelle hanno una policy che chiama `auth.uid()` **una volta per riga** invece che una volta per query — `owner_all_pazienti`, `owner_all_piani`, `owner_all_eventi`, `owner_all_entrate`, `owner_all_ricette`, `owner_all_collections`, `ai_usage_select_own`, `analisi_sangue_row_owner`. Nessuna è nella forma ottimizzata; verificato con una query su `pg_policies`, non solo dall'avviso.
**IL CONTEGGIO GIUSTO NON È 8, È 15** (regola 16 — contare non è ancora il lavoro): sette policy sono `FOR ALL` e hanno **sia `USING` sia `WITH CHECK`**, la sola `ai_usage_select_own` è `FOR SELECT` col solo `USING`. Le espressioni da riscrivere sono quindi quindici, e una passata che ne corregge otto lascia il difetto per metà — invisibile, perché l'advisor smetterebbe comunque di segnalare la tabella.
**PERCHÉ NON È UN ALLARME OGGI, detto coi numeri:** l'intero database contiene **332 righe** (47 pazienti, 27 ricette, 36 piani, 22 entrate, 46 eventi, 111 ai_usage, 4 collections, 39 analisi). A questa scala la differenza non è misurabile e non lo sarà per molto tempo: **non c'è niente da correggere in fretta.**
**PERCHÉ VA COMUNQUE SISTEMATO PRIMA DI VENDERE:** la penalità cresce **col numero di righe**, cioè col numero di clienti. È lo stesso schema di P151 e P152 — *debito che scade quando vendi* — e riguarda **le stesse otto tabelle**.
**LA CORREZIONE:** sostituire `auth.uid()` con `(select auth.uid())` in tutte e quindici le espressioni. Più, separata e facoltativa: l'indice `ai_usage_user_created` risulta **mai usato** (avviso `unused_index`, livello INFO) — da rimuovere solo dopo aver verificato che nessuna query futura lo preveda; un indice inutilizzato costa poco, rimuoverne uno che serviva costa una scansione completa.
**DA FARE NELLA STESSA PASSATA DI P151 E P152**, e questa è la parte non negoziabile: sono **DDL sul database di produzione**, dove `git revert` non esiste e dove ci sono i dati sanitari di pazienti veri. Aprire tre volte le stesse otto tabelle è tre volte il rischio. La sequenza: SQL mostrato a Fabrizio **prima** di eseguirlo, `project_id` dichiarato a voce (l'organizzazione ne ha due), e riletta degli advisor **dopo** per verificare che gli avvisi siano davvero spariti — non per fiducia, per controllo.
**CHIUSA L'11 AGOSTO 2026**, nella stessa migrazione di P151 e P152 — la sequenza prescritta dalla scheda e' stata seguita per intero: SQL mostrato a Fabrizio prima di eseguirlo, `project_id` dichiarato, advisor riletti dopo. **Riscritte tutte e quindici le espressioni**, non le otto policy: sette `FOR ALL` con `USING` e `WITH CHECK`, piu' `ai_usage_select_own` col solo `USING`. Advisor dopo: **zero `auth_rls_initplan`**; resta il solo `unused_index` su `ai_usage_user_created`, che la scheda dava come separato e facoltativo e **non e' stato toccato**.
  **L'ERRORE DA NON RIPETERE, ed e' mio.** La prima query di verifica ha stampato «8 policy non ottimizzate» e per un momento la migrazione e' sembrata passata a meta'. Era sbagliata la **query**: Postgres normalizza `(select auth.uid())` in `( SELECT auth.uid() AS uid)`, e il mio criterio cercava `auth.uid()` non preceduto da parentesi — trovando lo spazio dopo `SELECT`. Lette le otto policy una per una, sono tutte nella forma giusta. *E' la stessa forma dell'errore sui «117 codici Compendium» del 10 agosto: contare col criterio sbagliato e credere al numero invece di guardare le righe.* **Un controllo che dichiara un difetto va verificato come si verifica un difetto.**
**SCHEDA:** Stato: ✅ Chiusa 11 ago 2026 · Priorità: **Bassa oggi, Media vicino alla vendita** · Categoria: Backend / Supabase · Dipendenze: chiusa insieme a P151+P152 · Complessità 1 | Impatto 2 | Rischio 4 (è DDL in produzione) · Autonomia LLM: **L0** — nessuna scrittura di iniziativa, mai.

### P157 — La sync spingeva tutto PRIMA di idratare: il difetto che ha sovrascritto sei pazienti ✅ CHIUSA E COLLAUDATA 12 agosto 2026
**IL FATTO (visto in diretta, log console 23:09 dell'11 ago 2026):** `syncNow` faceva `pull lista` -> **push di TUTTI i 41 pazienti coi blob in memoria** -> idratazione dei cambiati. L'ordine era rovesciato: chi aveva memoria vecchia riscriveva il server un istante prima di scaricare il nuovo. Cosi sono stati persi i referti di sei pazienti (recuperati dal backup del 9 ago — verbale nel CHANGELOG dell'11-12 ago), e cosi il primo ripristino e durato tre minuti.
**DOVE ERA DAVVERO, e non era dove sembrava:** il controllo conflitti P69 esisteva ed era giusto, ma viveva SOLO in `_flushDirtyIds` (push per-id). Il push COMPLETO era l'unica strada che scriveva senza passare da nessun controllo — ed e' la strada dell'avvio, del pulsante «Sincronizza» e di ogni `save()` senza id. *Una guardia che copre una strada su due e' una guardia che qualcuno aggirera' senza saperlo.*
**LA CORREZIONE, tre difese** (commit di consegna del 12 ago 2026, baseline `2b8b556`):
1. **Ordine** — `_pazIdrataCambiati` espone la sua promessa (`window._idratazionePromise`) e `pushToSheets` la attende come prima istruzione. L'attesa sta DENTRO `pushToSheets`, non nei tre chiamanti (regola 15, "ripara il rubinetto").
2. **Guardia per riga, con la reazione giusta** — `_p157Decidi` (funzione PURA) classifica ogni paziente. Server piu' nuovo **senza** modifiche locali = copia vecchia, si riscarica in silenzio; server piu' nuovo **con** modifiche locali = conflitto vero, dialogo a tre vie P69. Nell'incidente i sei pazienti erano tutti nel primo caso: la risposta giusta era scaricare, non chiedere.
3. **Impronta del contenuto** — si spinge solo chi e' cambiato davvero. Taglia 41 POST per sync (ognuna faceva avanzare `updated_at`, obbligando ogni altro dispositivo a riscaricare 41 blob) ed e' la seconda difesa dove P69 e' fail-open. **L'impronta da sola avrebbe fermato l'incidente.**
**INOLTRE:** `_dirtyIds` non si svuota piu' in blocco (le righe in conflitto non sono state scritte e devono restare sporche); la sincronizzazione d'avvio e' marcata `syncNow({avvio:true})` e a 800 ms fa **solo download** se non c'e' niente di sporco.
**SECONDA GAMBA — chiusa con un attrezzo, non con un controllo.** La freschezza si decide da `updated_at`, e una scrittura fatta DIRETTAMENTE sul database puo' lasciarlo invariato: e' successo col ripristino da backup, ed e' il motivo per cui 5 pazienti su 6 non si riscaricavano piu'. Nessun confronto di date puo' accorgersene, per costruzione. Rimedio dichiarato invece che finto: **`riallineaTuttoDalCloud()`** — pulsante «☁️ Riscarica tutto dal cloud» in Impostazioni -> Supabase, ignora baseline e impronta, lascia stare i pazienti con modifiche in attesa. *Quando un difetto non e' rilevabile, si da' all'utente il comando per ripararlo e lo si dichiara.*
**TEST: 23 nuovi** (`s2-sync-dispositivo-indietro.test.js`), suite 738 -> **761 verdi**. Fra questi **l'incidente riprodotto** con un server finto (PC a 0 referti contro server a 24: zero scritture, e i 24 referti tornano in locale) e 4 guardie strutturali che impediscono di togliere il rimedio per distrazione. Il file **dichiara in testa cosa non vede** (RLS, rete vera, e proprio il caso `updated_at` invariato).
**COLLAUDO SUL CAMPO: SUPERATO 4 PROVE SU 4** (12 agosto 2026, da Fabrizio sull'app in produzione, commit `095b6ed`). Le prove sono conservate qui perche' servono a ogni futura modifica di questa zona:
1. **Avvio** — la console dice «nessuna modifica locale in attesa: nessun push» e i 24 referti ci sono. ✅
2. **Dispositivo indietro** — modifica dall'iPhone, sync dal PC: la scheda **si riscarica da sola**, nessun dialogo. ✅ *(e' l'incidente dell'11 agosto, nella sua forma innocua)*
3. **Conflitto vero** — stesso paziente modificato su entrambi senza sync in mezzo: compare il dialogo a tre vie. ✅
4. **Riallineamento forzato** — «Riscarica tutto dal cloud» due volte di fila, conteggi invariati. ✅
**LA PROVA IN PIU', ed e' quella che ha insegnato qualcosa.** Fabrizio ha cancellato un referto e — **senza premere Sincronizza** — ha ripremuto «Riscarica tutto dal cloud»: sono rimasti 23, e ha chiesto se fosse giusto. Lo era, ma **c'erano due strade per arrivare a 23 e solo una era quella buona**: (a) la cancellazione era gia' sul server (`delInbody` chiama `save(p.id)`, che spinge da solo dopo il debounce di 2s) e il pulsante ha scaricato il valore vero; oppure (b) la scheda era ancora sporca, e il pulsante l'ha **saltata** — mostrando 23 senza aver scaricato niente. A schermo le due sono indistinguibili. Deciso con una query aggregata di sola lettura sul database (`jsonb_array_length(data->'inbody')`): **una sola scheda a 23, nessuna a 24** -> caso (a), il pulsante ha fatto il suo mestiere. *Il segnale che distingue i due casi c'e' gia' ed e' nella finestra di conferma («N schede con modifiche non ancora salvate NON verranno toccate»): se quella riga non compare, le schede saltate sono zero.* **Lezione: un esito giusto per il motivo sbagliato passa il collaudo lo stesso** — quando due meccanismi diversi producono lo stesso numero a video, il collaudo non e' finito finche' non si e' stabilito QUALE dei due ha agito (regola 16 applicata al collaudo invece che al conteggio).
**La tabella `_pre_ripristino_20260811` NON e' stata eliminata**: decisione di Fabrizio del 12 agosto, si tiene ancora qualche giorno perche' la sincronizzazione multi-dispositivo e' in uso vero solo da oggi. Non e' un residuo dimenticato, e' un'attesa voluta.
**IL BUCO TROVATO DAL COLLAUDO -> P158.** Guardando il dialogo a tre vie della prova 3, Fabrizio ha chiesto se avesse senso una scelta che tiene entrambe le versioni. Ha ragione, e c'e' di peggio: **nessuna delle tre scelte conserva la versione dell'ALTRO dispositivo** — «Esporta» salva solo la propria. -> voce **P158**.
**FOCUS COMPONENTI COINVOLTI:** `_p157Decidi`, `_p157Impronta`, `_p157SetImpronta`, `_p157DropImpronta`, `_p157RemotiUpdatedAt`, `riallineaTuttoDalCloud`, `_idratazioneAttendi`, `_pazIdrataCambiati`/`_pazIdrataCambiatiOra`, `pushToSheets`, `syncNow`, `_pushRigaPerId`, `_pazFetchBlob`, `_p69RisolviRicarica`.
**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA 12 agosto 2026** (codice + 4 prove sul campo, stesso giorno) · Priorita: MASSIMA (integrita dati clinici) · Categoria: Sync / Supabase · Dipendenze: nessuna (si appoggia a P68, P69, P74 B2) · Complessita 3 | Impatto 5 | Rischio 5 · Autonomia LLM: L1 — progettata con Fabrizio (tre decisioni prese da lui: quante tappe, push all'avvio, attrezzo di soccorso), nessun collaudo saltato

### P160 — La dashboard rigirava lo storico InBody: «misura attuale» = la più vecchia, 57 schede riscritte a ogni sync ✅ CHIUSA E COLLAUDATA 21 dicembre 2026 (commit `70146ae`) · tappa 2 fatta
**ESITO DEL COLLAUDO (21 dic, Safari/Mac).** Pagina ricaricata, due «Sincronizza» di seguito: **zero righe riscritte** sul server. La riscrittura delle 19:16 (57 righe, ancora in ordine decrescente) veniva dalla pagina col codice vecchio, prima del ricaricamento; in memoria lo storico di Cifarelli risultava `2026-04-30 2026-06-21`, cioè giusto. Sul server gli InBody restano in ordine decrescente: è innocuo, perché `_ibOrdinaPerData` li riordina a ogni caricamento, e non vanno riscritti apposta.
**TAPPA 2 — ESITO (sola lettura, 21 dic).** Si sono controllati i 56 salvataggi dei macro (`macrosStorico`) dal 30 luglio. Per ognuno si è confrontato `refValue` (FFM o peso usato per i g/kg) col referto più recente e col più vecchio **fra quelli con data anteriore al salvataggio**. Risultato: **34 innocui** (un solo InBody a quella data), **17 giusti**, **5 fatti col referto più vecchio**, tutti target ancora attivi (nomi tolti dal repo: l'elenco l'ha avuto Fabrizio in chat). **Impatto stimato piccolo:** proteine sbagliate di 0,2-2,3 g al giorno; MB fra −28 e +23 kcal. Il caso peggiore è **~+45 kcal/die** sul TDEE (stimato prima ~80: il NEAT è una frazione dell'MB e non scala col peso; solo l'EAT scala col peso). **Limiti dichiarati:** lo storico tiene al massimo 20 salvataggi; un referto con data vecchia ma importato *dopo* il salvataggio fa sembrare il caso peggiore di quanto fosse; il contesto mandato all'AI per i piani e le analisi non è salvato, quindi **non è verificabile**.
**DA DOVE NASCE:** durante il collaudo di P113 il server mostrava schede riscritte che Fabrizio non aveva toccato (43 alle 13:45, 14 alle 17:38). In sola lettura: erano **tutte e sole le 57 schede con 2+ referti InBody**, e su tutte gli InBody stavano sul server in ordine **decrescente**. Con la console di Safari: a ogni «Sincronizza» `idratati 57` → `da scrivere: 57`, riprodotto due volte (18:35 e 18:43).
**IL DIFETTO.** In `renderScadenzeAlert` (C8, blocco «INBODY DA FARE») c'era `misure.sort(...)` con `misure = p.misurazioni || p.inbody`: **ordinava l'array vero**, dal più recente al più vecchio. L'invariante P120 (regola 10) dice che l'ultima posizione è la misura attuale, e ~25 lettori la usano così (TDEE/MB, macro, contesto AI, badge, PDF). A ogni ridisegno della dashboard quella posizione diventava **il referto più vecchio**; l'impronta P157 vedeva la scheda «cambiata» e il push la riscriveva. Codice morto fino al 30 luglio 2026 (il `return` su `#dash-agenda`), quindi **il difetto è vivo da quel giorno**. Le tabelle dei referti si ordinano su una copia: per questo a schermo non si vedeva niente.
**DATI:** nessun referto perso — verificati nome/cognome, presenza degli InBody e analisi identiche alla copia ombra `analisi_sangue` su tutte e 57. Cambia solo l'ordine, che `_ibOrdinaPerData` rimette a posto a ogni caricamento.
**LA CORREZIONE:** `[...misure].sort(...)`. Dopo la pubblicazione le schede non risultano più «cambiate» e non si riscrivono.
**TEST:** `s2-inbody-ordine-intatto.test.js` (3): comportamento (le Scadenze non toccano l'ordine e l'avviso usa la misura più recente), **guardia meccanica** (nessun `.sort`/`.reverse` in place su `p.inbody`, anche tramite una variabile che lo punta, fuori da `_ibOrdinaPerData`), controprova sul difetto originale. Rimessa la riga vecchia, i primi due diventano rossi. Suite 800, 799 verdi: il rosso `RIALLINEA` (`s2-percorso-generatore`) fallisce **identico sul file senza la modifica**, dipende dall'ora a cui gira la prova ed è fuori da questa voce.
**TROVATO DURANTE IL COLLAUDO — RISOLTO LO STESSO GIORNO (da pubblicare):** dopo un push la baseline P69 si scrive con l'ora del client (`…Z`), mentre il server la restituisce come `…+00:00`. `_pazIdrataCambiatiOra` confronta le stringhe, le trova diverse e **riscarica ogni scheda appena inviata** alla sincronizzazione successiva. È innocuo ma spreca rete, ed è il meccanismo che teneva vivo il giro delle 57 riscritture. **Rimedio:** helper `_tsStessoIstante(a,b)` (confronta gli istanti, vuoti = mai uguali) nei tre punti che confrontavano testo: `_pazAssicuraBlob`, `_pazIdrataCambiatiOra`, `_p157Decidi` (`salta-allineato`). Non dipende dal fuso del dispositivo: entrambe le forme sono UTC. Test `s2-istanti-non-testo` (6, con guardia meccanica e controprova: sul codice vecchio 5 rossi).
**SCHEDA:** Stato: ✅ Chiusa e collaudata 21 dic 2026 (commit `70146ae`; tappa 2 fatta, decisione sui 5 target a Fabrizio) · Priorità: **Alta** (dato clinico usato nei calcoli) · Categoria: Dashboard / Integrità dati · Dipendenze: P120, P157 · Complessità 1 | Impatto 5 | Rischio 1 · Autonomia LLM: L1

### P159 — «Vai al giorno» del validatore portava al giorno ma non lo sguardo ✅ CHIUSA 12 agosto 2026
**DA DOVE NASCE:** il collaudo della fase 2 di P94. Fabrizio: «se controllo la parte delle allergie e lo apro si apre la schermata ma se clicco su vai a non succede niente».
**LA DIAGNOSI, e vale più del rimedio.** Il primo sospetto era la famiglia già pagata tre volte (il ramo di rendering vivo lasciato indietro): sbagliato. Riprodotto in JSDOM col Generatore a pillole → funzionava. Verificato allora **sull'app vera, in console**: `_pianoGiornoCorrente` passava da **6 (🏆 Giorno gara) a 0 (Lunedì)**, modalità manuale spenta, `#piano-select-paz` presente, `_renderGiornoGen` definita, **nessuna eccezione** (le righe successive allo stesso incolla venivano eseguite). Il programma faceva tutto giusto.
**IL DIFETTO ERA NELLA PROMESSA DEL COMANDO.** `_validaVaiAlGiorno` cambiava il giorno attivo e ridisegnava, **senza muovere la pagina**. E il pannello si apre dal badge del validatore, che sta *sopra* il piano: alla chiusura si guardano i badge mentre il cambiamento avviene più in basso, fuori schermo. **Un comando che si chiama "Vai" e non porta lo sguardo da nessuna parte è indistinguibile da un comando rotto** — ed è stato dato per rotto. `scrollIntoView` compariva **una volta sola in tutto `index.html`**, e non lì.
**LA CORREZIONE (minima per scelta):** dopo il ridisegno la pagina scorre sul box del piano, e una notifica dichiara dove si è finiti — *«↪ Lunedì · Colazione»*. Lo scorrimento da solo non basterebbe: muto, lascerebbe comunque il dubbio di non aver premuto niente. I due pulsanti del pannello ora passano anche lo **slot**, non solo il giorno (su una colazione e una cena dello stesso giorno il solo nome del giorno non basta).
**TROVATO DAL TEST, NON DALL'OCCHIO:** la mappa delle etichette dei pasti esisteva in **tre copie** (pannello validatore, `apriPannelloRicette`, e quella nuova). Unificata in `_VALIDA_SLOT_LBL` — regola 15, «ripara il rubinetto». Il test che lo impedisce è nel file.
**CONSAPEVOLMENTE NON FATTA — l'evidenziazione della riga colpevole.** Accendere per due secondi la cella o la riga segnalata sarebbe più utile quando le violazioni sono molte, ma tocca il disegno del giorno. Decisione di Fabrizio: prima il rimedio minimo, questo resta qui. *Nota per chi lo farà:* le violazioni da cella portano già `cellaId`, quelle da riga-ricetta hanno `ricettaIdx`, ma le voci **non verificabili non hanno indice di riga** — va aggiunto in `validaPiano`, altrimenti su quelle si può evidenziare solo il pasto.
**TEST: 8 nuovi** (`s2-valida-vai-al-giorno.test.js`), suite 761 → **769**. Il file dichiara in testa cosa non vede: JSDOM non ha scorrimento né rendering veri, quindi verifica che lo scorrimento venga *chiesto* sull'elemento giusto e che la notifica dica il giorno giusto — non che a schermo si veda.
**SCHEDA:** Stato: ✅ Chiusa 12 agosto 2026 · Priorità: Bassa (ma alta in fiducia: un comando che sembra rotto fa dubitare del resto) · Categoria: Validatore clinico / interfaccia · Dipendenze: P61 (validatore) · Complessità 1 | Impatto 2 | Rischio 1 · Autonomia LLM: L2 — rimedio scelto da Fabrizio fra tre, collaudo a video da fare

### P158 — Il dialogo dei conflitti non conserva la versione dell'altro dispositivo 🟡 TAPPA 1 CHIUSA IN CODICE 21 dicembre 2026 — da pubblicare e collaudare · tappa 2 spostata a NutriGest 2.0
**TAPPA 1 — FATTA (21 dic 2026).** Le tre scelte del dialogo passano tutte da `_p158Esegui`: prima legge le versioni remote e salva una copia con **entrambe** le versioni (IndexedDB `ng_conflitti_copie`, ultime 20; riga e pulsante «Scarica» in Impostazioni → Supabase). **Se la versione remota non si legge, la scelta non viene eseguita** e la modifica resta da inviare: un conflitto rimandato è meglio di una versione persa. Il pulsante centrale ora scarica **entrambe** le versioni. **Il limite del file non reimportabile è risolto nel verso sicuro:** il file si dichiara copia di consultazione e `importa()` lo rifiuta con un messaggio chiaro, perché `importa()` sostituisce **tutto** il db col contenuto del file — scriverlo «nel formato che importa() accetta», come ipotizzava la scheda, avrebbe permesso di cancellare tutti gli altri pazienti reimportando due schede. Test `s2-conflitto-copia-sicurezza` (7; sul codice vecchio 7 rossi). Suite 813, 812 verdi (resta `RIALLINEA`). Dialogo controllato a video in Chrome.
**TAPPA 2 — decisione di Fabrizio (21 dic 2026): si fa in NutriGest 2.0**, non qui. La 1.0 chiude solo ciò che protegge i dati.
**DA DOVE NASCE:** la prova 3 del collaudo di P157. Visto il dialogo a tre vie, Fabrizio ha chiesto «me le spieghi? e aggiungere una che salva entrambe le modifiche ha senso?». Mettendo le tre scelte in fila e' saltato fuori un difetto che nessuno aveva scritto: **`_p69RisolviRicarica` butta la versione locale, `_p69RisolviSovrascrivi` butta quella remota, e `_p69EsportaLocali` salva SOLO la propria.** Qualunque strada si scelga, una delle due versioni sparisce e **la versione dell'altro dispositivo non ha mai una copia**. Su un blob clinico e' la stessa famiglia dell'incidente dell'11 agosto, un piano piu' in alto: li' si perdeva senza saperlo, qui si perde premendo un pulsante — che e' meglio, ma non e' abbastanza.
**TAPPA 1 — LA RETE DI SICUREZZA (poco codice, toglie subito il rischio).** Prima di eseguire una qualunque delle tre scelte, l'app salva da sola un file con **entrambe** le versioni (locale e remota) dei record in conflitto. Nessuna decisione in piu' per l'utente, nessuna strada senza uscita di emergenza. **Da sistemare nella stessa tappa un limite gia' misurato:** il file prodotto oggi da `_p69EsportaLocali` e' un array nudo, e `importa()` pretende un oggetto con la chiave `pazienti` — quindi quel file **non e' reimportabile** e serve solo a essere guardato. O si scrive nel formato che `importa()` accetta, o si dichiara a schermo che e' una copia di consultazione: oggi non fa ne' l'una ne' l'altra cosa.
**TAPPA 2 — LA QUARTA SCELTA: «unisci quello che si puo' unire».** Non e' un merge generico, e la distinzione e' il punto della voce. Il record e' un blob salvato intero: sulle **caselle singole** (peso obiettivo, note, regime) se due dispositivi hanno scritto valori diversi non esiste un «entrambe» — sceglierne uno d'ufficio sarebbe inventare (regola 11/14). Ma sugli **elenchi che possono solo crescere** — `p.inbody`, `p.invii`, `p.analisiSangue`, gli appuntamenti — «entrambe» ha un significato esatto: **unione**, con chiave la data (o l'id) della voce. Ed e' proprio li' che il danno e' stato vero: *se questa fusione fosse esistita l'11 agosto, la scheda di Lilly non avrebbe perso un referto nemmeno scegliendo il pulsante sbagliato.* Le poche caselle singole che divergono si mostrano **affiancate, una per una**, invece di decidere in blocco per tutta la scheda.
**COSA NON VA FATTO:** un pulsante «unisci» che fonde in silenzio anche le caselle singole. Sarebbe un avviso che ha sempre ragione (regola 19) su dati clinici — e la fusione va **mostrata**: quante voci sono state aggiunte e da dove.
**DIPENDE DA UN CENSIMENTO, non da un'intuizione:** prima di scrivere codice, l'elenco degli array «solo in crescita» dentro il blob paziente si verifica sul codice, non si ricorda a memoria — se uno di quelli fosse invece un elenco che viene riscritto per intero, unirlo creerebbe duplicati.
**SCHEDA:** Stato: 🟡 Tappa 1 chiusa in codice 21 dic 2026 (da collaudare); tappa 2 → NutriGest 2.0 · Priorita: Media-Alta (integrita dati clinici, ma il caso e' raro e oggi visibile) · Categoria: Sync / Conflitti · Dipendenze: P69 (dialogo), P157 (chiusa) · Complessita 2 (tappa 1) + 3 (tappa 2) | Impatto 4 | Rischio 3 · Autonomia LLM: L1 — la tappa 1 si puo' fare da sola, la tappa 2 si progetta con Fabrizio

### P155 — Guardia meccanica Contesto→codice: gli identificatori citati devono esistere 🔵 DA FARE (aperta 11 ago 2026)
**DA DOVE NASCE:** la domanda di Fabrizio «questo errore si è ripetuto altre volte?» dopo il buco del Contesto su P151/P152/P154. La verifica ha trovato che gli **identificatori** citati nel Contesto sono sani (115 citati, 4 assenti — tutti e quattro citati *in quanto inesistenti*, tipo «il campo si chiama `inizioAlim`, NON `inizioPiano`»), mentre a invecchiare sono le **frasi in prosa** (caso P150: il passo *«3 · Quanto in fretta»*, fuso il giorno dopo). Da qui la divisione: la penna la governa la **regola 25**, la parte meccanizzabile la governa questo test.
**COSA FA:** nuovo test nella suite (accanto a `s1-doc-allineata`): estrae dal Contesto gli identificatori citati fra apici (funzioni, id DOM, campi) e verifica che esistano in `index.html`. Le eccezioni legittime — nomi citati apposta come inesistenti — vivono in una lista `CITATI_COME_INESISTENTI` col motivo accanto, sul modello di `ORFANI_NOTI`.
**DUE COSE DA SCRIVERE DENTRO IL TEST, non negoziabili:** (1) **il rimedio è aggiornare la frase del Contesto, MAI cancellare la citazione** — un test che spinge a togliere riferimenti per farlo tornare verde produce documentazione più vaga, che è peggio del difetto; (2) **la dichiarazione del buco**: questo test NON vede le frasi in prosa — non avrebbe fermato P150. Un verde qui non significa «Contesto allineato», significa «identificatori vivi». (È la lezione della suite verde su FODMAP che non esercitava `FODMAP_PORZIONI`.)
**MISURATO PRIMA DI APRIRLA** (11 ago 2026): il controllo sugli identificatori dà 4 falsi positivi su 115, tutti classificabili — nasce quieto. Il controllo alternativo sulle **etichette di interfaccia** è stato provato e **scartato coi numeri**: 15 falsi allarmi su 16 (il `·` separa anche MET, commit e colori), e l'unico caso che dava per buono era proprio il difetto vero, vivo solo in un commento morto. Quella strada non va riaperta senza numeri nuovi.
**SCHEDA:** Stato: 🔵 Da fare · Priorità: Media · Categoria: Test-suite / Documentazione · Dipendenze: nessuna (la regola 25 è già in vigore) · Complessità 2 · Impatto 3 · Rischio 1 · Autonomia LLM: L2 (il test si scrive e collauda da solo; la lista eccezioni si mostra a Fabrizio)

### P156 — Bonifica incrementale del Contesto: le frasi di struttura riscritte come stato 🔵 DA FARE (aperta 11 ago 2026)
**DA DOVE NASCE:** stessa origine di P155. Misurato l'11 ago 2026: il Contesto ha **13 righe** che raccontano un «prima/dopo» e **3 note datate** in stile CHANGELOG su 3.792 righe — poco, ed è proprio perché è poco che conviene adesso: è la stessa curva dei debiti P151/P152/P154, costo che cresce con la dimensione del file e col numero di lettori (un collaboratore, la due diligence di un acquirente). **Il Contesto è l'unico file a cui una sessione crede senza difendersi**: le fotografie hanno il cartello, il CHANGELOG è dichiaratamente storia, questo dichiara il presente — il suo tasso d'errore va tenuto più basso degli altri, non uguale.
**COSA FA:** lettura del Contesto sezione per sezione; ogni frase di **posizione o struttura** si verifica contro `index.html` e si riscrive nella forma della regola 25 (stato + identificatore + provenienza breve); le transizioni «prima X, ora Y» si accorciano a stato, il movimento resta al CHANGELOG che già lo racconta. Il primo esempio della forma nuova è già nel file: il paragrafo P149/P150 su `#mac-strada-box`, riscritto l'11 ago 2026.
**COME NON VA FATTA, e questo è il punto della scheda:** **mai in una passata sola, mai mescolata a lavoro sul codice.** Riscrivere in massa il file a cui tutte le sessioni future credono è l'operazione documentale più rischiosa che esista in questo progetto: un errore introdotto qui si propaga a ogni sessione. Sessioni corte e dedicate, una manciata di sezioni per volta, ogni affermazione verificata prima di riscriverla, commit piccoli. Dove una struttura si può **generare invece che asserire** (modello INDEX.md / `rigenera-index.js`), si preferisce la generazione: un documento generato non invecchia.
**SCHEDA:** Stato: 🔵 Da fare · Priorità: Bassa oggi, Media pre-vendita · Categoria: Documentazione · Dipendenze: regola 25 (in vigore); P155 utile prima, non obbligatoria · Complessità 2 (ma distribuita) · Impatto 3 · Rischio 2 (il rischio È il rimedio fatto male) · Autonomia LLM: L1 — ogni sezione riscritta si mostra a Fabrizio in diff

### P150 — Schermata TDEE: passi 1-2 riorganizzati, testi asciugati ✅ CHIUSA 6 agosto 2026
**IL PROBLEMA (misurato, non di gusto):** la pagina renderizzata a 1090 px era alta **2.573 px** — 3,7 schermate sul portatile — con **45 campi**, **26 pulsanti** e sei tinte di sfondo. Mescolava a peso visivo identico quello che si COMPILA, quello che l'app CALCOLA e quello che si CONSULTA; il risultato era sparso su tre punti della pagina, coi macro in fondo dietro «Calcola».
**PASSO 2 — da quattro campi a una domanda:** «Portare il grasso dal 28.5% al [15] %» con la sintesi accanto. Modo del muscolo, quota e guadagno scendono nella piega «Altro» con lo storico — P123 aveva già misurato che quella previsione sposta il peso finale di chili ma il grasso da togliere di due etti, quindi non decide né calorie né settimane. **«Deciso da» rimosso** su richiesta di Fabrizio: tolte anche le due letture di `trg-deciso`, non lasciate orfane.
**IL RISULTATO NON È PIÙ IL PESO IN GRANDE:** riquadro verde con le due coppie che contano (grasso, massa magra) e il peso come loro somma. **Un pulsante solo**, ancorato allo scenario a **massa magra invariata** (`r.ottimista`) perché non contiene previsioni; spento quando il traguardo a video è già quello salvato. Lo scenario col muscolo resta nella piega col suo «usa questo invece».
**PASSI 2 E 3 FUSI, E LA TABELLA DIVENTA UNO SLIDER:** erano una decisione sola spezzata in due. «Come ci arrivi» era una tabella a cinque colonne; ora è uno slider 0-40% le cui **tacche portano l'esito** (`0% · −10% · −15% · −20%` e sotto 53 / 36 / 27 settimane): la scala è diventata il confronto. Sotto il pollice un'etichetta viva. Lo stesso comando confronta e regola, quindi «Altra percentuale» sparisce e la piega «Regola a mano» nasce chiusa quando le tacche ci sono.
**LA TRAPPOLA DELL'ANTEPRIMA:** `_stradaUsa` mostra una notifica e apre un `confirm()` sulle fasi; agganciarlo a `oninput` avrebbe aperto decine di finestre per trascinamento. L'anteprima è separata dall'azione — `_ritmoAnteprima` non tocca il regime, `onchange` sì. Verificato: 30 movimenti, zero dialoghi.
**IL TRANELLO DI P149, RIPETUTO E RIBLOCCATO:** chiudendo la piega «Regola a mano» nel markup, un paziente senza sesso o senza InBody restava **senza alcun comando visibile per le calorie** (`_traguardoAnteprima` esce prima di disegnare lo slider). Il test P149 l'ha bloccato: la piega nasce aperta e la chiude `_aggiornaStradaBox` solo quando le tacche esistono.
**TESTI: 425 → 218 parole**, tre regole — una frase resta solo se dice qualcosa che i numeri accanto non dicono già; le sigle si sciolgono dove si spiega il metodo, non nelle etichette (`MB+NEAT+EAT+TEF` → «basale + passi + allenamento + digestione»); i titoli dicono cosa esce («Da dove parte» → «Quanto consuma»).
**COLLAUDO:** suite **738 verdi**, `node --check`, INDEX.md rigenerato, render vero in Chromium sul paziente di collaudo. Due test **aggiornati, non indeboliti**: il marcatore della strada in vigore passa dal pallino ◉ alla tacca `.near` (con due controlli in più sul pollice), e la nota di ricomposizione si cerca su «non la bilancia» invece che su «il peso dice poco» — cambia la formulazione, non l'intento.
**CONSAPEVOLMENTE NON FATTO — la forma «costruire muscolo» del passo 2.** Verificato sul codice: oggi per un percorso in surplus `_stradeVerso` esce con «nessun grasso da togliere» e il blocco delle strade **non compare affatto**; l'unico comando resta lo slider manuale. Serve: due campi nuovi in `obiettivoPercorso.clinico` (massa magra obiettivo, tetto di grasso), un ramo surplus in `_stradaCalcola`/`_stradeVerso`, migrazione sui pazienti salvati. **Deciso con Fabrizio che su quel percorso NON si stima il tempo**: il ritmo di crescita muscolare non si ricava dalle calorie (regola 11 — un valore inventato è peggio di uno mancante). Restano aperti anche i testi dei passi 3-4, le note condizionali del passo 1 e la destinazione dei «Riferimenti».
**FOCUS COMPONENTI COINVOLTI:** Frontend, `renderPdMacros`, `_traguardoPanelHtml`, `_traguardoAnteprima`, `_traguardoUsa`, `_traguardoAllineaManuale`, `_stradeHtml`, `_stradeEvidenzia` (riscritta), `_ritmoAnteprima` (nuova), `_stradaUsa`, CSS `.rit*`.
**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA** — chiusa 6 agosto 2026, **collaudata a video il 10 agosto 2026** sull'app in produzione (Claude in Chrome, sola lettura, nessuna scrittura: passi numerati in ordine, piega «Regola a mano» corretta su entrambi i casi, slider con anteprima su `input` e scrittura su `change`) · Priorità: Alta · Categoria: Motore TDEE / interfaccia · Dipendenze: P149, P147, P123, P122 · Complessità 3 · Impatto 4 · Rischio 2 · Autonomia LLM: L1

### P149 — Sezione TDEE, parte 2: dall'obiettivo peso in giù ✅ CHIUSA 5 agosto 2026
**IL PROBLEMA:** la stessa frase di P147 — «non ci capisco più nulla» — sulla seconda metà della scheda Macros. Tre difetti misurabili, non di gusto.
**(1) LE DECISIONI ERANO IN ORDINE SBAGLIATO.** Giorni di carico, ciclizzazione carboidrati e cronotipo stavano *prima* del calcolo: la ciclizzazione chiedeva «kcal giorni ON / OFF» mezza schermata prima che le calorie esistessero. **Due numeri che devono uscire dal calcolo, digitati a occhio.**
**(2) LE CALORIE SI DECIDEVANO IN SEI POSTI:** slider, campo kcal, campo %, dieci preset, tre «Usa» delle strade, «Ritara a X kcal». E dopo aver premuto «Usa» su −20% la tabella restava identica: **nulla diceva quale fosse quella in vigore.**
**(3) IL PESO OBIETTIVO IN TRE POSTI CHE SI CONTRADDICONO** — campo libero, pannello 🎯, chip di riferimento. Lo diceva il codice stesso: dal 26 luglio esisteva un avviso scritto apposta per quando campo e pannello divergono. **Un avviso che ripara una contraddizione creata dall'interfaccia è un sintomo, non una cura.**
**LA CORREZIONE:** cinque passi numerati — 1 Da dove parte · 2 Dove vuole arrivare · 3 Quanto in fretta · 4 Come si compone il piatto · 5 Come si distribuisce nella settimana. Campo peso a mano e quattro riferimenti sotto la piega «Altri modi»; verifica al controllo e strade spostate in `#mac-strada-box` accanto al regime che impostano; righe delle strade cliccabili con quella attiva marcata; slider/kcal/%/preset sotto «Regola a mano»; tabella per categoria richiudibile. **Il motore non è stato toccato**: cambia dove stanno le cose e quante volte compaiono.
**LA MARCATURA SI LEGGE, NON SI RICORDA.** `_stradeEvidenzia` rilegge il campo % del regime ed è agganciata a `_aggiornaRegimeSlider`, l'unico imbuto da cui passano slider, campi, preset, «Usa» e «Ritara». Cambiate le calorie da qualunque parte, la riga si spegne e compare «impostato a mano». Stessa lezione di P147c: *un numero visibile che contraddice i comandi visibili sopra di esso è peggio di un numero assente.*
**IL TRANELLO EVITATO:** con slider e preset dentro una piega chiusa, un paziente senza traguardo calcolabile (manca sesso o InBody) sarebbe rimasto **senza alcun comando visibile per le calorie**. La piega si apre da sola quando le strade non ci sono, una volta per apertura scheda (`_regimeFoldAuto`). Due test, uno per caso.
**IL CAMPO `mac-peso-target` NON È STATO RIMOSSO** — lo leggono salvataggio macros, `_traguardoUsa`, `_traguardoAllineaManuale`, `_usaRifPeso`, il salvataggio anagrafica con `_stessoPaz` e la validazione campi. Toglierlo sarebbe stata la famiglia F6/F7 (campo tolto, lettura rimasta, dato azzerato in silenzio).
**COLLAUDO:** suite 732 → **738** (`s2-tdee-parte2-ordine.test.js`); `node --check`; INDEX.md rigenerato; render vero in Chromium sul paziente dello screenshot. Riordino eseguito da uno script con ancoraggi verificati, non a mano: su 150 righe di markup dentro un template literal un taglio sbagliato non dà errore di sintassi, dà un `<div>` non chiuso che si vede solo a video.
**CONSAPEVOLMENTE NON FATTI** (decisione di Fabrizio: prima si guarda il riordino sui pazienti veri): il controllo di coerenza fra sedute dichiarate e giorni di carico spuntati, e le kcal ON/OFF della ciclizzazione proposte dal target invece che digitate. Restano la prima cosa da riprendere su questa zona.
**FOCUS COMPONENTI COINVOLTI:** Frontend, `renderPdMacros`, `_renderRifPesoBox`, `_traguardoAnteprima`, `_stradeHtml`, `_aggiornaStradaBox` (nuova), `_stradeEvidenzia` (nuova), `_aggiornaRegimeSlider`.
**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA** — chiusa 5 agosto 2026, **collaudata a video il 10 agosto 2026** insieme a P150 (stessa schermata; i cinque passi di P149 sono oggi quattro perché P150 ha fuso il 2 e il 3) · Priorità: Alta · Categoria: Motore TDEE / interfaccia · Dipendenze: P147 (parte 1), P122 (traguardo), P123 (strade), P127 (verifica al controllo) · C: 3 | I: 4 | R: 3 · Modello: Opus High · Autonomia: L0 (dati clinici).

### P147 — Sezione TDEE, parte 1: attività fisica → LAF ✅ CHIUSA 3 agosto 2026
**IL PROBLEMA:** Fabrizio, che l'ha progettata lui, non capiva più il pannello. Due flussi (generico e preciso) visibili insieme quando se ne usa uno solo; la sigla interna «P7» in interfaccia; un solo allenamento per paziente; valori MET fermi al Compendium 2011 sotto un commento che diceva 2024.
**IL MOTORE NON ERA IL PROBLEMA.** `calcolaTDEE` aveva già dentro la priorità giusta (sedute+minuti battono le ore; attività specifica batte tipo+intensità) — solo che non la dichiarava mai. Nello screenshot: Tipo e Intensità *non specificati*, calcolo a 8 MET lo stesso, nessuna spiegazione. **Quando l'utente dice «non ci capisco nulla» su una cosa che ha progettato lui, il difetto di solito non è nella formula ma in ciò che la formula non racconta di sé.**
**IL DIFETTO VERO — un solo allenamento per paziente.** Col paziente 2 pesi + 2 CrossFit + 1 corsa, qualunque singola attività si scelga è sbagliata: a parità di monte ore (5×45 min, peso 77.8) la realtà fa 261 kcal/giorno, «tutto pesi» 208, «tutto corsa» 346. **85 kcal/giorno, nella direzione peggiore** — più cibo di quanto abbia bruciato; su un ipocalorico da −500 è oltre un sesto del deficit. **La correzione:** l'allenamento è una lista di righe `{nome, sedute, minuti}` e l'EAT è la somma. La formula non cambia, è lo stesso `(MET−1)×peso×ore` dentro un ciclo.
**I MET ERANO DEL 2011.** Pilates 3.5→1.8 · Spinning 7.0→9.0 · Circuit training 8.0→7.5 · HIIT 8.0→7.0/11.0 · Yoga 3.0→2.3 · Corsa 10 km/h 10.0→9.3. Catalogo 30→97 voci (88 attività + 9 di ripiego), ognuna col **codice ufficiale** del Compendium accanto al MET (l'etichetta italiana è una traduzione nostra, il codice no). *Regola 20: un commento che cita una fonte non è una verifica che i numeri vengano da quella fonte.*
**IL CROSSFIT NON ESISTE NEL COMPENDIUM** — e non è una dimenticanza: non è un'attività a intensità costante. La letteratura misura i WOD (~12.9 MET su «Karen»), ma su 8-12 minuti; **il motore moltiplica per i minuti effettivi, quindi 12 MET su 60 minuti sovrastimano di ~250 kcal a seduta.** Scelta: voce «CrossFit / functional training (seduta intera)» 7.5 MET (proxy 02040) **marcata come stima**, più «HIIT / WOD vigoroso (solo tempo di lavoro)» 11.0 per chi dà i minuti del solo WOD.
**«NON SI ALLENA» ORA SI PUÒ DIRE.** Prima campi vuoti significavano insieme «non si allena» e «non gliel'ho chiesto». Ora la modalità è esplicita e l'affidabilità distingue i due casi: **il TDEE non cambia, cambia quanto ci fidiamo.** Il bonus scatta solo se la modalità è scritta davvero, non quando è dedotta da un paziente storico senza campi.
**BUG SILENZIOSO TROVATO STRADA FACENDO (4ª della famiglia `pesoTarget`):** il salvataggio dell'anagrafica leggeva i campi attività, che però vivono nel pannello TDEE. Col pannello chiuso li **azzerava**; col pannello aperto su un altro paziente **glieli copiava addosso**. La guardia `_stessoPaz` esisteva già dieci righe sopra per `pesoTarget` e non era stata estesa. **Una guardia scritta per un campo solo è una guardia che verrà dimenticata al secondo campo.**
**MIGRAZIONE:** le etichette storiche risolvono via `_MET_ALIAS`. **Rinominare una voce di catalogo è una migrazione di dati, non un ritocco di testo:** senza alias il MET sarebbe diventato null, la riga scartata, l'EAT zero — senza errori a video. Un test percorre tutte e 28 le etichette.
**COLLAUDO:** suite 472 → **483**; 4 test di `s2-contesto-attivita` aggiornati al contratto nuovo mantenendone l'intento; `node --check`; smoke JSDOM del pannello. Sul paziente dello screenshot il TDEE passa da 2280 a 2265 kcal.
**FOCUS COMPONENTI COINVOLTI:** Frontend, `_MET_CATALOGO`, `_MET_ALIAS`, `_attivitaVoce`, `_righeAttivita`, `_modalitaAllenamento`, `_tdeePannelloHtml`, `calcolaTDEE`, `renderPdMacros`, `costruisciContestoPaziente`.
**LA PARTE 2 È DIVENTATA P149**, chiusa il 5 agosto 2026. Nota nata qui e ancora aperta: le righe attività sanno quante sedute fa il paziente, quindi la coerenza fra sedute dichiarate e giorni ON spuntati a mano diventa verificabile — controllo consapevolmente rinviato (vedi P149).
**COLLAUDO A VIDEO: SUPERATO (10 agosto 2026, da Fabrizio).** Fino a oggi questa voce diceva «da collaudare» senza dichiarare **cosa** guardare — ed è il motivo per cui era ferma da una settimana. Le cinque prove eseguite, conservate qui perché servono a ogni futura modifica di questa sezione:
1. **Il campo che sparisce da solo** — annotare attività e TDEE, andare su Dati, premere Salva **senza aprire il pannello TDEE**, tornare indietro: tutto invariato. ✅ *(è il bug della famiglia della regola 22, trovato proprio durante P147)*
2. **Due pazienti aperti** — pannello TDEE di A aperto, si salva l'anagrafica di B: B non eredita l'attività di A. ✅
3. **Più allenamenti** — due righe attività diverse, il TDEE sale con la seconda. ✅
4. **Pazienti storici** — tre pazienti di prima di agosto: l'attività salvata c'è ancora e le calorie da allenamento non sono zero (la mappa `_MET_ALIAS` regge). ✅
5. **I valori aggiornati** — Pilates ≈1.8 e Spinning ≈9.0, non più i MET del 2011. ✅
**Le prove 1 e 4 sono quelle che contano**: sono le due in cui il difetto non si vede — il paziente si ritrova con qualche centinaio di kcal in meno e nessuno se ne accorge.
*Verificata separatamente da Claude, lo stesso giorno, la parte dati (sull'app in produzione): 117 voci, 7 categorie, nessun nome duplicato, nessun MET mancante, 117 nomi risolvibili, 18 alias, e i due codici Compendium ripetuti entrambi legittimi.*

**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA** — chiusa 3 agosto 2026, collaudo a video superato il 10 agosto 2026 · Priorità: Alta · Categoria: Motore TDEE / interfaccia · Dipendenze: P7 (motore MET), P114 (sedute×minuti, lavoro, affidabilità), P126 (contesto AI) · C: 3 | I: 4 | R: 3 · Modello: Opus High · Autonomia: L0 (dati clinici).

### P146 — Testi SVG che si sovrappongono nella Mappa della qualità ✅ CHIUSA 31 luglio 2026
**IL PROBLEMA:** a mezza colonna (~545px) il titolo dell'asse X e la didascalia «colore più pieno = periodo più recente» finivano uno sopra l'altro. Trovato guardando il rendering durante P145.
**LA FAMIGLIA:** un `<text>` SVG non va a capo e non si accorcia da solo, quindi qualunque etichetta scritta pensando alla larghezza piena si taglia o si sovrappone a mezza colonna e su iPhone.
**IL METODO — prima dello strumento non si correggeva niente.** P145 aveva corretto tre etichette trovate a occhio, P146 nasceva da una quarta trovata allo stesso modo: **guardare a occhio non scala**. Scritto `test-suite/grafici-larghezze.js`, che apre i sette grafici in un browser vero a 545/397/1100px e chiede al browser il rettangolo che ogni `<text>` occupa DAVVERO, poi cerca sovrapposizioni e testi fuori dal riquadro.
**DUE TRAPPOLE NELLO STRUMENTO**, entrambe scoperte dai suoi falsi allarmi: `getBBox()` ignora le trasformazioni (le etichette RUOTATE degli assi Y risultavano tutte fuori posto) → si misura con `getBoundingClientRect`; e il rettangolo di un `<text>` include tutta la riga tipografica, quindi etichette vicine ma leggibili risultavano sovrapposte → si confronta il 60% centrale. **Prima della taratura segnalava 10 problemi, 7 falsi: uno strumento di misura va tarato prima di credergli, o il rumore fa buttare via il segnale.**
**I TRE DIFETTI VERI:**
1. **Mappa della qualità a 545px** — la regola che manda la didascalia a capo esisteva già ma scattava sotto i 440px: chi l'ha scritta pensava «stretto = telefono» e non ha considerato che anche il computer a mezza colonna è stretto. **La correzione non è stata alzare la soglia ma toglierla:** la didascalia sta sempre su una riga sua. *Una regola che non esiste non può avere il numero sbagliato.*
2. **«grasso viscerale» non si è MAI visto** nella vista larga: il righello destro stava a `w-46` e il suo titolo, scritto 42px più a destra, cadeva a `w+9`. Non dipendeva dalla larghezza — era invisibile da sempre, e **un'etichetta che manca non lascia un buco: lascia niente.** Righello spostato a `w-70`.
3. **La curva cancellava il suo stesso limite:** «lv.9 — limite superiore InBody» era attraversata dalla curva, perché le etichette delle soglie erano disegnate PRIMA delle curve e in un SVG vince chi viene dopo. E succedeva **proprio quando il paziente migliora** e la curva scende verso il limite. Ora si disegnano alla fine, con alone bianco (`alone:true` in `_ibTx`). **Questo lo strumento non l'ha trovato** — controlla testo contro testo, non testo contro linee: il limite è dichiarato in testa allo script perché non venga scambiato per una garanzia.
**COLLAUDO:** strumento verde su 18 combinazioni, suite 445/445, i tre punti riguardati a video prima e dopo.
**FOCUS COMPONENTI COINVOLTI:** Frontend, `_ibGrQualita`, `_ibGrAdiposita`, `_ibTx`.
**SCHEDA:** Stato: ✅ Chiusa 31 luglio 2026 · Priorità: era Bassa · C: 1 | I: 2 | R: 1 · Modello: Opus High · Autonomia: L1.

### P144 — "Gestito" nelle scadenze dashboard vive in localStorage ✅ CHIUSA 31 luglio 2026
**IL PROBLEMA:** `segnaGestito()` scriveva nella chiave `localStorage` `scadenze_gestite`, fuori da `db`. Fuori dal backup JSON e non sincronizzato: venti avvisi segnati dal computer dello studio si rivedevano tutti sul telefono. Stessa famiglia dell'agenda rimossa il 30 lug — con la differenza che lì era codice morto, qui codice vivo.
**LA CORREZIONE:** `p._scadenzeGestite = { tipo: 'YYYY-MM-DD' }`. Il "gestito" parla di UN paziente, quindi va dentro quel paziente: da lì viaggia già fra i dispositivi (P74 sincronizza il blob) ed è già nel backup. **Il dato va dove va la cosa di cui parla** — non serve inventargli un contenitore nuovo.
**LA SCADENZA A 14 GIORNI SI APPLICA IN LETTURA** (`_scadGestiti`), non solo alla potatura in scrittura: se dipendesse dalla pulizia, un "gestito" vecchio sopravvissuto per qualunque motivo continuerebbe a nascondere un avviso vero. La potatura resta come igiene dei dati, non come regola.
**LA MIGRAZIONE NON BUTTA NIENTE:** su un dispositivo dove la scheda di un paziente non è mai stata aperta (P74, righe leggere fuori da `db.pazienti`) la sua voce non è travasabile — cancellarla vorrebbe dire perdere un "gestito" dato davvero. Resta nel cassetto vecchio e migra al giro in cui la scheda arriva; il cassetto sparisce solo quando è vuoto per davvero. Se la voce esiste già nel paziente con data più recente, vince quella.
**UN SOLO PUNTO DI CHIAMATA** (`renderScadenzeAlert`), non i tre canonici della regola 12: quelli servono quando i dati ARRIVANO da fuori, qui la sorgente è localStorage, che è del dispositivo e non viaggia. Dichiarato nel commento perché non sembri una dimenticanza.
**COLLAUDO:** 7 test nuovi, suite 452/452.
**FOCUS COMPONENTI COINVOLTI:** Struttura dati (additiva) + migrazione da localStorage.
**SCHEDA:** Stato: ✅ Chiusa 31 luglio 2026 · Priorità: era Bassa · C: 1 | I: 2 | R: 1 · Modello: Opus High · Autonomia: L1.

### P140 — Appuntamenti: tripla fonte di verità, e solo una ha l'orario ✅ CHIUSA 31 luglio 2026
**IL PROBLEMA:** `getEventi()` componeva gli eventi da TRE posti che descrivono lo stesso fatto — `p.visitaData`, `p.dateCalendario[primo|chiamata|sett2|sett3|controllo]` e `db.eventi` — ma **solo `db.eventi` ha il campo `ora`**. È F4 (doppia/tripla fonte) allo stato puro, ed è la causa RADICE dei due difetti riparati il 30 lug 2026 nelle viste Settimana e Giorno.
**PERCHÉ CONTA:** il flusso di prenotazione (telefonata → profilo → messaggio di preparazione con data E ora) ha bisogno di un appuntamento con orario. Il messaggio di preparazione NON è utilizzabile in pieno finché questa voce è aperta.
**LA SCOPERTA (30 lug, 6ª sessione) — la forma del problema era diversa da come è scritta qui sopra.** Le tre fonti non descrivono la stessa cosa. **Quattro delle cinque date di `dateCalendario` (primo, chiamata sett.1, msg sett.2, msg sett.3) NON sono appuntamenti**: sono promemoria per il nutrizionista, derivati dalla data di inizio piano. Nessuno si presenta in studio, un orario non serve e non servirà mai. Gli unici due fatti che sono appuntamenti veri sono la **prima visita** e il **controllo**. Quindi non era una tripla fonte su tutto: era una **doppia fonte sulle due sole cose che sono appuntamenti** — problema più piccolo, e con la soluzione già dentro: delle due ipotesi che questa scheda proponeva, vince la **separazione onesta** (dateCalendario = pianificazione, db.eventi = calendario), non la fusione.
**IL SECONDO DIFETTO, EMERSO DAL RACCONTO DELLA PROCEDURA REALE:** `salvaPaz` scriveva `controllo: g('p-controllo') || addDays(ini,28)`. Ma Fabrizio il controllo **lo concorda col paziente** — alla prima visita o alla chiamata della settimana dopo — e cade a 14 giorni per i keto, o a 25, o a 32. Quel +28 non era un default ragionevole: era **un appuntamento inventato** che finiva in calendario come se fosse fissato, e su cui la dashboard costruiva l'avviso «controllo saltato» contando i giorni da una data mai concordata con nessuno. È la **regola 11** del CLAUDE.md alla lettera (terzo caso della famiglia, dopo `salvaInbody` e P118).
**LA SOLUZIONE ADOTTATA:** `db.eventi` è l'unico posto dove NASCE un appuntamento. `p.visitaData` / `p.controlloData` restano come **specchio leggibile** (schema di P118 tappa 1 e di `pesoTarget`), perché una decina di punti li legge già — timeline, scadenze dashboard, «paziente sparito», calcolo inizio piano. Nessun campo tolto.
**IL VINCOLO NON OVVIO — l'id deve essere DETERMINISTICO** (`anag-<tipo>-<idPaziente>`, non `uid()`): (1) PC e iPhone eseguono la migrazione ognuno per conto proprio, e con un id casuale nascerebbero due eventi diversi per la stessa visita — al primo sync il doppione tornerebbe dalla porta di servizio; (2) spostare l'appuntamento cambia la DATA della stessa riga, quindi l'ora già fissata non si perde.
**IL QUARTO PUNTO D'INGRESSO:** oltre ai tre canonici della regola 12 (load, blob server, import), la migrazione va rigirata in **`pullEventiSupabase`**, che SOSTITUISCE `db.eventi` col contenuto del server: senza, un dispositivo già migrato vede sparire le visite dal calendario appena si sincronizza con uno non ancora migrato.
**LA TRAPPOLA DELLO SPECCHIO:** cancellare l'evento senza spegnere il campo del paziente lo fa **RICREARE** dalla migrazione alla ricarica dopo — un appuntamento cancellato che risorge. `delEvento` ora spegne anche il campo.
**DECISIONI CHIUSE CON FABRIZIO (30 lug):** appuntamenti storici migrati **tutti, senza ora** (nessun orario convenzionale: sarebbe un dato inventato); il **+28 sparisce** e in cambio l'avviso «controllo saltato» diventerà «controllo **da fissare**» in Tappa 2; il punto d'ingresso dell'ORA nell'interfaccia **si decide provando** (campo-ora in anagrafica vs bottone «Fissa appuntamento») — Tappa 2 si apre con un mockup a confronto, stesso metodo di P145.
**COLLAUDO TAPPA 1:** banco deterministico a tavolino, 23 asserzioni su 9 scenari (migrazione storica, idempotenza a due giri, zero doppioni, due dispositivi in parallelo → stesso id, spostamento data con ora conservata, evento manuale che vince, cancellazione che spegne il campo, controllo vero con orario, paziente senza date). Tutte verdi. `node --check` OK.
**REGALI GRATIS DELL'UNIFICAZIONE:** il KPI «appuntamenti della settimana» contava solo `db.eventi` e ignorava le visite scritte in anagrafica — ora le conta; un appuntamento nato dall'anagrafica non aveva `id` e dal calendario non era né spostabile né cancellabile — ora sì.
**DAL COLLAUDO IN CHROME (31 lug 2026, commit successivo):** due difetti corretti subito. (a) `salvaEvento` non avvisava lo specchio, quindi creando l'evento con l'ora sullo stesso giorno ne comparivano DUE fino al ricaricamento — **lezione: uno specchio va agganciato anche a ogni punto in cui l'utente scrive dall'ALTRO lato, non solo ai punti d'ingresso dati; la migrazione ripara, ma ripara tardi, e "tardi" su uno schermo vuol dire "rotto"**. (b) `MESSAGGI.controllo` era il testo fisso «previsto per **oggi**»: aprendo il 31 lug il controllo del 26 ago si leggeva "oggi". Difetto preesistente reso visibile da P140. Ora `{data}` sostituito da `_evTestoPromemoria()` con la data vera; senza data la frase resta generica invece che sbagliata — regola 11 applicata al testo.
**TAPPA 2 — CHIUSA 31 luglio 2026.** Nata da un mockup a confronto (metodo P145) che doveva solo far scegliere fra «campo ora» e «bottone»: provandolo Fabrizio ha fatto emergere un difetto che nessuna delle due opzioni riguardava — *«come abbiamo tolto la regola dei 28 giorni, dovremmo togliere anche quella della chiamata dopo una settimana: i pazienti mi indicano il giorno e anche l'ora»* — e ha chiesto di semplificare «i molti campi che fanno le stesse cose». **Lezione di metodo: mettere in mano all'utente una cosa che funziona vale più che descrivergliela.** Cosa è stato fatto:
- **Le tappe non si salvano più, si calcolano** (`_appTappe`). `p.dateCalendario` teneva cinque date tutte derivate (`primo` era la copia identica di `inizioAlim`) — dismesso con migrazione. *Trappola:* `_pazPreservaCampi` (protezione F7) faceva RISORGERE il campo a ogni salvataggio — **una protezione generica va riletta quando si RIMUOVE un campo, non solo quando se ne aggiunge**.
- **L'ancora è l'ultimo appuntamento avvenuto**, non l'inizio piano. Elimina un buco mai notato: con l'ancora vecchia, dopo il primo mese non nasceva più nessun promemoria e il calendario taceva. Una tappa concordata (evento vero con giorno e ora) fa sparire quella proposta.
- **Specchio inverso** (`_appSpecchioInverso`): i campi della scheda sono una PROIEZIONE di `db.eventi` — «prima visita» = la più vecchia, «prossimo controllo» = il più in là. Si chiama **solo da gesti espliciti**, mai dai percorsi di caricamento (stessa disciplina di `propagaCancellazione`).
- **Lo specchio si ritira o viene PROMOSSO** (`_appRitiraSpecchio`): stesso giorno → si ritira; giorno diverso → diventa evento normale invece di essere cancellato. **Su dati clinici non si butta via niente per far tornare un modello.**
- **Via i campi doppi:** la linguetta «Calendario» conteneva gli stessi due campi della linguetta Dati con nomi diversi, più le funzioni che li ricopiavano. Rimossa; l'anteprima ora chiama `_appTappe()`, la stessa funzione del calendario, quindi non può mostrare date diverse da quelle disegnate.
- **L'ora: «la pulizia di A col controllo di B»** (parole di Fabrizio). Campo ora accanto alle due date + bottone «… altro» che apre la finestra evento completa. **L'ora non si memorizza sul paziente:** si legge e si scrive sull'appuntamento, altrimenti si riapriva la doppia fonte.
- **Avviso «📅 Controllo da fissare»** al posto di «controllo saltato»: domanda vera e verificabile (c'è un controllo fissato da qui in avanti?) invece di giorni contati su una data inventata. Chiave nuova, così i vecchi «gestito» non lo zittiscono.
**COLLAUDO:** 12 test nuovi (23 nel file), suite 433/433, INDEX rigenerato, e il rendering **guardato** a 545px e 397px (P145) — a mezza colonna il bottone «… altro» lasciava un buco, corretto.
**FOCUS COMPONENTI COINVOLTI:** Frontend + struttura dati paziente + migrazione.
**SCHEDA:** Stato: ✅ Chiusa (T1 30 lug, T2 31 lug 2026) · Priorità: era Alta — **P142 è sbloccata** · C: 3 | I: 3 | R: 2 · Modello: **Opus High + Thinking ON** (dati pazienti + migrazione) · Autonomia: L2.

### P141 — `today()` restituisce ieri fra mezzanotte e le 2:00 ✅ CHIUSA 31 luglio 2026
**IL PROBLEMA:** `today()` era `new Date().toISOString().slice(0,10)`. `toISOString` risponde con l'orologio di **Greenwich**: in Italia (avanti di 1h d'inverno, 2h d'estate) fra mezzanotte e le 01:00/02:00 locali Greenwich è ancora al giorno prima. Verificato eseguendo il codice vero con `TZ=Europe/Rome`: alle 00:30 del 12 agosto rispondeva **11 agosto**.
**IMPATTO:** basso in frequenza, alto in insidiosità — e la parte che conta è che quelle date finiscono **SALVATE** (registro invii, log consumi AI) e il giorno dopo non si correggono da sole. Regola 11 pura.
**IL SECONDO DIFETTO, NON PREVISTO DALLA SCHEDA:** anche `addDays` era rotto. `new Date(s)` legge la stringa come mezzanotte UTC ma `setDate` fa l'aritmetica in ora **locale**: se in mezzo cambia l'offset si perde un giorno. `addDays('2026-03-25',7)` rispondeva 31/03 invece di 01/04. **Silenzioso e stagionale:** ogni anno, per le settimane a cavallo di fine marzo, tutte le tappe automatiche e le date del piano uscivano un giorno prima. Ora l'aritmetica è tutta in UTC (`Date.UTC` + `setUTCDate`): calendario puro, nessun fuso di mezzo.
**LA SCOPERTA CHE HA DATO FORMA ALLA CORREZIONE:** nel file c'erano **TRE** funzioni per la stessa cosa — `today()` (rotta) e due copie corrette scritte da chi aveva sbattuto contro il problema nel proprio angolo: `_percorsoIsoLocal` (P118, 22 usi) e `_calYmd` (30 lug, 5 usi). **È F4 applicato a una FUNZIONE invece che a un campo:** il rubinetto restava rotto e ognuno metteva un secchio sotto il proprio pezzo di codice. Le due copie sono state rimosse; i 27 usi puntano all'unica `ymdLoc()`.
**LA PRECISAZIONE CHE HA EVITATO UN DANNO:** la scheda diceva «45 usi da sostituire». Sono 43, e **~23 sono giusti così**: i marca-tempo (`updated_at`, `creato`, `timestamp`) non dicono «che giorno è» ma «in quale istante preciso», ed è su quell'istante che due dispositivi decidono chi ha salvato per ultimo — sostituirli avrebbe **rotto la sincronizzazione**. **Lezione: una voce di roadmap che conta le occorrenze di un pattern non ha ancora fatto il lavoro; il lavoro è classificarle.**
**PUNTI CORRETTI:** `_inviiRegistra`, `_aiLogUsage`, nome file PDF su storage, filtri e KPI entrate (settimana e mese — all'una di notte del primo del mese si vedeva ancora il mese scorso), dashboard (oggi e confini della settimana). Due punti restano in UTC **di proposito** e ora lo dichiarano sulla riga.
**LA RETE DI SICUREZZA** (`test-suite/test/s1-date-locali.test.js`): il test diventa ROSSO su qualunque riga che ricavi un GIORNO da `toISOString`, a meno che la riga porti `/* UTC-VOLUTO: motivo */`. **La dichiarazione sta accanto al codice che deroga, non in un elenco dentro un file di test:** la legge chi modifica quella riga. Il test fissa anche che la funzione data-locale sia **una sola** — la quarta copia nasce rossa.
**DATI GIÀ SALVATI SBAGLIATI:** si lasciano (decisione di Fabrizio, 31 lug). Non si può sapere quali record furono scritti fra mezzanotte e le due, e correggerli tutti sposterebbe anche quelli giusti. **Un dato sbagliato che sai essere sbagliato è meno pericoloso di una correzione che ne sposta cento a caso.**
**FOCUS COMPONENTI COINVOLTI:** Trasversale.
**SCHEDA:** Stato: ✅ Chiusa 31 luglio 2026 · Priorità: era Media · C: 2 | I: 2 | R: 2 · Modello: Opus High · Autonomia: L1.

# PRIORITÀ 2 — Ricettario

### P33b — Aggancio automatico alternative nella scomposizione
**L'APPROCCIO ORIGINARIO:** dopo la scomposizione, agganciare a ogni cella le alternative isocaloriche della stessa categoria; decisione rimandata a dopo l'uso sul campo.
**LA CRITICA DEL CTO:** la cautela è giusta, la parola "automatico" è sbagliata. Auto-attach = rumore da ripulire su ogni cella (lo dice la roadmap stessa). Il valore è la scorciatoia, non l'automatismo.
**LA SOLUZIONE OTTIMIZZATA:** on-demand: bottone "⇄" per cella (e "⇄ tutte" per pasto) che propone 2-3 alternative isocaloriche dalla stessa categoria funzionale (gruppi semaforo + logica olio già esistenti), in stato *proposta* finché non accettate. Ranking: preferenze paziente > stagione > frequenza. Il campo resta libero di dire no senza costi.
**FOCUS COMPONENTI COINVOLTI:** Frontend (griglia unificata) — riuso mapping esistente, zero AI, zero DB.
**SCHEDA:** Stato: Da fare (post-campo) · Priorità: Media · C: 3 | I: 4 | R: 2 · Modello: Fable (Alto) per il ranking, Sonnet per la UI · Autonomia: L1.

### P33c — Piano lungo a ricetta singola
**L'APPROCCIO ORIGINARIO:** modalità alternativa 10-12+ giorni, un pasto = una ricetta senza alternative; da pensare struttura, PDF, collocazione.
**LA CRITICA DEL CTO:** la roadmap la tratta come possibile TERZA architettura di piano — sarebbe un errore da pagare per anni. La struttura N-giorni esiste già (manuale, max 31); "senza alternative" = array alternative vuoto. Non c'è niente da inventare nel modello dati.
**LA SOLUZIONE OTTIMIZZATA:** ridefinirla come **preset di generazione + variante di stampa**: (a) flag `pianoStile:'rotazione-lunga'` nelle regole → il prompt AI riceve "N giorni, 1 ricetta/pasto, zero alternative, massima varietà tra giorni"; (b) layout PDF compatto dedicato (griglia giorni×pasti, una riga per cella). Il piano risultante è un piano normale: validatore P61, PDF, storico funzionano senza saperne nulla.
**FOCUS COMPONENTI COINVOLTI:** AI Layer (prompt mode) + Frontend/PDF (layout). Zero struttura dati.
**SCHEDA:** Stato: Da fare (dopo rodaggio manuale) · Priorità: Media-Bassa · C: 3 | I: 3 | R: 2 · Modello: Fable (Alto) decisione, Sonnet stampa · Autonomia: L2 sul layout.

### P37 — Caricamento graduale 1.256 ricette dagli appunti ❌ ESCLUSO 14 luglio 2026
**L'APPROCCIO ORIGINARIO:** batch da 20 con conferma t/s (~30s/batch), dopo che l'architettura è stabile; compilare gli attributi al caricamento.
**LA CRITICA DEL CTO:** 63 batch × conferme manuali = ore del tempo più costoso del progetto (quello di Fabrizio) spese a dire "sì" a estrazioni ovvie. Il collo di bottiglia va spostato sulle eccezioni.
**LA SOLUZIONE OTTIMIZZATA:** pipeline a 2 passate. (Pass 1 — macchina: estrazione integrale in JSON di staging con confidence per campo; dedupe fuzzy su titolo+ingredienti; attributi auto-derivati: categoria dallo slot d'origine nel piano sorgente, stagione da ingredienti-sentinella, tempoPrep euristico; kcal ricalcolate col motore deterministico del BLOCCO 17 e confrontate con l'eventuale valore dichiarato → mismatch = flag). (Pass 2 — umano: UI di revisione che mostra SOLO low-confidence, duplicati sospetti e mismatch kcal — realisticamente 100-200 voci, non 1.256). Import con `origin:'archivio-2026'` per poterle filtrare/ritirare in blocco. Stima costi AI dichiarata prima (principio di progetto). Prerequisiti: P82 (ingredienti ignoti → custom) e gauge P71-G1 (peso db).
**FOCUS COMPONENTI COINVOLTI:** AI Layer (estrazione batch), Frontend (staging review), Database (tabella ricette, campo origin).
**SCHEDA:** Stato: ❌ **ESCLUSA definitivamente** (decisione di Fabrizio, 14 lug 2026) · Priorità: — (non si esegue) · C: 3 | I: 4 | R: 2 · Modello: — · Autonomia: —. **Non sblocca più nulla:** una voce esclusa non può essere il prerequisito di nessuno. P80 è stata **ripensata senza** il dedupe fuzzy (chiusa parziale, Strada A, 14 lug 2026, commit `bd1744f`), **P84** è stata **chiusa il 17 lug 2026 senza P37**, e **P3** resta aperta ma va progettata **assumendo che le 1.256 ricette non arriveranno mai**.
> 🔧 **Correzione (verificato 4 ago 2026).** Questa SCHEDA diceva «Stato: Da fare · Priorità: Bassa→Media (sblocca P3/P84/P80)» mentre il **titolo della stessa voce**, tre righe sopra, diceva «❌ ESCLUSO 14 luglio 2026»: titolo e scheda si contraddicevano, e la scheda — che per regola del file è quella che fa fede — era la parte sbagliata. Prova nel CHANGELOG (sessione del 14 lug 2026): *«P37 (caricamento 1.256 ricette dagli appunti) → ESCLUSO definitivamente dalla roadmap, giudicato spreco di risorse da Fabrizio. Impatto: P80 e P3/P84, che lo citavano come sblocco, vanno ripensati senza quel prerequisito»*. Verificato anche nel file stesso: `grep -n "^### P80\|^### P84" NutriGest_Roadmap_v4.md` → **P80 «✅ CHIUSA PARZIALE (Strada A) 14 luglio 2026, commit `bd1744f`»** e **P84 «✅ CHIUSA (17 lug 2026)»** — cioè due delle tre voci che P37 «sbloccava» si sono chiuse **senza di lei**, il che da solo smentisce la dipendenza.
**ESITO REALE:** Fabrizio ha deciso il 14 luglio 2026 di escludere definitivamente questa voce — caricare le 1.256 ricette dagli appunti valutato spreco di risorse rispetto al beneficio. Nessun codice toccato. Impatto sulle voci che la citavano come sblocco: P80 ripensato senza il dedupe fuzzy automatico (vedi P80 sotto, chiusa parziale con ordinamento alfabetico); P3/P84 restano da rivalutare quando/se affrontate.

> **Nota:** lista ricette pendenti spostata dal Contesto (v17→v18, 8 luglio 2026) — persa per un attimo nel merge con l'Analisi Critica del passaggio successivo, reintegrata dopo il controllo di completezza.

KETO COLAZIONI (13, già pronte nel ricettario): chia pudding | yogurt+mandorle |
  porridge keto | uova+bacon | uova in avocado+mirtilli | fiocchi latte+more |
  ricotta+mirtilli | petto parmigiano | torta keto | nuvola albume+ciocc |
  budino cocco keto | budino ciocc keto | porridge farina mandorle

KETO DA COMPLETARE (con grammature):
  Salmone+spinaci burro | uova+funghi burro | sgombro+insalata olio aromatico |
  insalata greca (cetrioli, pomodori, feta, olive, cipolla) |
  crepes salate (quasi pronta — iniziare da qui: 4 crepes, 250g lievitante,
    70g farina mandorle, 80g formaggio spalmabile + erbe) |
  pollo curry | omelette feta | gamberoni griglia

VERDURE (quasi complete, alta priorità):
  Zucchine olio/limone/menta | barbabietola+carote/aglio/menta | broccoli limone |
  zucca al forno | aglio fermentato | melanzane grigliate aglio/erbe/limone |
  fagiolini bolliti+limone | radicchio+mela+kiwi | finocchi+arance |
  sedano+mela verde+pinoli | finocchi gratinati | spinaci crudi+noci+limone |
  gazpacho | cardo rosso marinato | indivia

COLAZIONI NON-KETO:
  Fette biscottate+marmellata+frutsc+yogurt | weetabix+frutsc+yogurt |
  latte veg+fiocchi orzo/farro+frutsc | porridge latte veg | porridge acqua+ciocc.fond |
  pancake proteici | pancake banana | plumcake integrale+lamponi+banane |
  ciambella yogurt | pancake lenticchie+animelle | pancake/crepes farina legumi+avocado+pomodori

CONDIMENTI ANTINFIAMMATORI (da aggiungere):
  Avocado-lime-basilico | crema di carote e zenzero | rucola-noci-limone

SMOOTHIE BOWL: da valutare quando si decide di inserirle


### P80 — Raggruppare ricette simili ✅ CHIUSA PARZIALE (Strada A) 14 luglio 2026, commit `bd1744f`
**L'APPROCCIO ORIGINARIO:** vista raggruppata per "famiglia" (prefisso o tag/attributi).
**LA CRITICA DEL CTO:** non inventare clustering: dopo P37 le famiglie emergono dal dedupe fuzzy già calcolato. Un campo esplicito batte ogni euristica.
**LA SOLUZIONE OTTIMIZZATA (originaria, superata):** campo opzionale `r.famiglia` (es. "Overnight"), assegnato in Pass 2 di P37 ai gruppi rilevati e editabile a chip; `renderRic` raggruppa per famiglia quando il filtro è attivo.
**RIPENSATA IL 14 LUGLIO 2026:** P37 (dedupe fuzzy automatico) è stato escluso dalla roadmap nella stessa sessione — l'assegnazione automatica del campo `famiglia` non è più disponibile senza tagging manuale. Fabrizio ha segnalato il problema concreto: ricette della stessa famiglia (es. due varianti di pancake) comparivano lontane nella lista perché l'ordine era solo quello di inserimento, nessun ordinamento esisteva nel codice. Proposte due strade: (A) ordinamento alfabetico puro, zero tagging; (B) campo `r.famiglia` manuale, editabile a chip, più flessibile ma richiede tagging di ogni ricetta. Scelta di Fabrizio: Strada A.
**ESITO REALE:** aggiunto `ricette.sort(...)` con `localeCompare(..., 'it', {sensitivity:'base'})` su `r.nome` in due punti: `renderListaRicette` (modale a linguette Scrivi/Ricettario/Ricette parziali) e `_ngPescaRicetta` (popup "Pesca ricetta"). Zero struttura dati nuova, zero tagging manuale. `node --check` verificato su tutti i blocchi script prima della consegna. Confermato funzionante in produzione da Fabrizio.
**FOCUS COMPONENTI COINVOLTI:** Frontend, due funzioni di rendering lista ricette.
**SCHEDA:** Stato: ✅ Chiusa parziale (Strada A) · Priorità: Bassa · C: 1 | I: 2 | R: 1 · Modello: Sonnet (Low/Medium), Thinking OFF · Autonomia: L1.
**NOTA APERTA:** se l'ordinamento alfabetico non basta a raggruppare ricette con nomi diversi che dovrebbero stare vicine (es. "French toast" vicino a "Pancake"), resta disponibile la Strada B (campo `r.famiglia` manuale) come estensione futura, non alternativa — le due tecniche coesistono senza conflitto.

### P81 — "Salva nel Ricettario" dal generatore
**L'APPROCCIO ORIGINARIO:** pulsante sulla riga ricetta del piano che salva titolo+ingredienti+macro, categoria dallo slot.
**LA CRITICA DEL CTO:** giusto; due dettagli mancanti: dedupe (o il ricettario si riempie di "Pollo con verdure" ×40) e provenienza.
**LA SOLUZIONE OTTIMIZZATA:** al click: fuzzy-match sul titolo → se simile esiste, dialogo "Apri esistente / Salva variante"; salvataggio con `origin:'ai-piano'`, attributi precompilati (categoria da slot, stagione corrente), ingredienti da scomposizione se disponibile. Un modal, riuso dell'editor BLOCCO 17.
**FOCUS COMPONENTI COINVOLTI:** Frontend. Zero AI aggiuntiva.
**SCHEDA:** Stato: Da fare · Priorità: Media-Bassa · C: 2 | I: 3 | R: 1 · Modello: Sonnet (Media) · Autonomia: L1.

### P83 — Caffè fitto operativo ❌ ANNULLATO 14 luglio 2026
**L'APPROCCIO ORIGINARIO:** collegarlo a valori nutrizionali reali e renderlo selezionabile nel piano.
**LA CRITICA DEL CTO:** non merita codice: è UNA voce di contenuto. Se serve struttura, è quella di P82.
**LA SOLUZIONE OTTIMIZZATA:** inserirlo come alimento custom (valori reali) + eventuale ricetta nel ricettario con tag. 15 minuti dentro un'altra sessione. Se entro P37 nessuno lo reclama, cade nella valutazione "ricette fit" (archiviare).
**FOCUS COMPONENTI COINVOLTI:** Dati/contenuto. Zero codice.
**SCHEDA:** Stato: ❌ Annullato · Priorità: Bassa · C: 1 | I: 1 | R: 1 · Modello: nessuno · Autonomia: L1.
**ESITO REALE:** Fabrizio ha deciso il 14 luglio 2026 di annullare questa voce: la categoria "Fit" verrà rimossa dall'app, sostituita dalla composizione automatica delle celle a partire dal titolo ricetta (funzione già esistente e in uso). Nessun codice toccato.

---

# PRIORITÀ 3 — Contenuti e prodotto

### P142 — Flusso di prenotazione: il paziente nasce alla telefonata ✅ CHIUSA 31 luglio 2026
**LA RICHIESTA (Fabrizio, 30 lug 2026):** quando un nuovo paziente chiama per fissare la prima visita, creare subito il profilo e poter mandare, nei giorni precedenti, il messaggio con le istruzioni per prepararsi alla bioimpedenziometria.
**IL NODO:** creare la scheda subito **sporcava l'elenco**, perché non tutti quelli che prenotano poi vengono. Bisognava scegliere fra perdere la storia e riempire la lista di nomi mai visti.
**COSA ESISTEVA GIÀ (verificato nel codice):** template `prep_uomo`/`prep_donna`, motore d'invio con registro `p.invii`, e l'appuntamento con l'ORA da P140 — quindi `{appuntamento}` esce completo. Mancava solo il flusso attorno.
**LE TRE REGOLE:**
1. **Nasce da sé.** Paziente NUOVO con la prima visita in una data FUTURA → `stato='prenotato'`. Zero campi in più. Se la visita è oggi (paziente già davanti) nasce attivo. La tendina esplicita è stata scartata: avrebbe rimesso un campo in una scheda appena alleggerita da P140 T2.
2. **Si spegne da sé** alla prima misurazione InBody: averlo misurato *è* la prova che è venuto. **Un cambio di stato che dipende dalla memoria di qualcuno è un cambio di stato che prima o poi non avviene.** Più una via d'uscita manuale («✓ È arrivato») per chi viene e non viene misurato — senza, resterebbe in «In arrivo» per sempre, e **una vista che accumula scarti smette di essere guardata**. In **un senso solo**: un campo che si gira in due sensi è un campo che prima o poi qualcuno gira per sbaglio.
3. **Stanno fuori da conti e avvisi** (elenco, KPI, scadenze, menu del generatore). Senza, ogni telefonata sarebbe comparsa il giorno dopo come «InBody da fare» e «Paziente sparito»: veri entrambi, inutili entrambi. **Un avviso che ha sempre ragione smette di essere letto.**
**GLI ESISTENTI NON SI TOCCANO** (decisione di Fabrizio): un paziente vecchio senza misurazioni potrebbe essere un no-show o uno mai misurato, non è distinguibile, e marcarlo sarebbe inventare un fatto.
**L'ETICHETTA:** «📅 Prenotato · data», che diventa rossa «Non presentato? gg/mm» quando il giorno è passato. È il dato grezzo del **tasso di no-show** — oggi non misurabile — visibile senza costruire nessuna statistica. E non è retrofittabile: o lo registri da quando lo accendi, o quel numero non esiste.
**COLLAUDO:** 7 test nuovi, suite 445/445, INDEX rigenerato, e le due viste dell'elenco **guardate a video** (P145).
**FOCUS COMPONENTI COINVOLTI:** Frontend + campo additivo.
**SCHEDA:** Stato: ✅ Chiusa 31 luglio 2026 · Priorità: era Media-Alta · C: 2 | I: 3 | R: 1 · Modello: Opus High · Autonomia: L1.

### P143 — Categorie configurabili al posto di quelle cablate
**IL PROBLEMA:** l'agenda di dashboard aveva `AGENDA_CAT` con tre categorie scritte nel codice — Nutrizionista / Personale / **Vigile del fuoco** — cioè la vita di Fabrizio dentro un prodotto destinato ad altri nutrizionisti. L'agenda è stata rimossa il 30 lug 2026 e con essa il problema immediato, ma il tema resta: `EV_TYPES` (i tipi di evento del calendario) è anch'esso cablato, con etichette e colori fissi.
**LA SOLUZIONE:** tipi di evento configurabili in Impostazioni, con i valori attuali come default. Non è banale solo perché il colore è agganciato al nome del tipo e le classi CSS (`ev-visita`, `ev-controllo`…) sono statiche: serve passare a colori inline o a variabili CSS generate.
**QUANDO:** non prima che Fabrizio usi davvero il calendario. Riorganizzare uno strumento non ancora in uso significa decidere su un'ipotesi invece che su un'esperienza.
**FOCUS COMPONENTI COINVOLTI:** Frontend + Impostazioni + CSS.
**SCHEDA:** Stato: Da fare (trigger: uso reale del calendario) · Priorità: Bassa · C: 2 | I: 2 | R: 1 · Modello: Sonnet 4.6 Medium · Autonomia: L1.

### P19 — Libreria colazioni fisse
**L'APPROCCIO ORIGINARIO:** 10-20 colazioni predefinite, selettore, grammature fisse ritoccabili, categoria funzionale salvata.
**LA CRITICA DEL CTO:** "libreria" al singolare è la parola pericolosa: implica una SECONDA struttura parallela al ricettario, con secondo editor, secondo sync, secondo filtro. Ridondanza pura.
**LA SOLUZIONE OTTIMIZZATA:** le colazioni fisse SONO ricette: cat `colazione`, tag dedicato (`colazione-fissa` o famiglia P80), ingredienti strutturati (post-P90) così le grammature sono ritoccabili con macro live. Il "selettore" = vista filtrata del ricettario dentro le regole piano ("colazioni gradite" = lista di id ricetta). Zero strutture nuove.
**FOCUS COMPONENTI COINVOLTI:** Contenuti + Frontend (un filtro). 
**SCHEDA:** Stato: Da fare · Priorità: Bassa · C: 2 | I: 3 | R: 1 · Modello: Sonnet (Bassa) · Autonomia: L1.

### P25 — Farmaci strutturati (+ Routine)
**L'APPROCCIO ORIGINARIO:** textarea → `{farmaco, dose, posologia}` in 2 livelli; match clinici affidabili; quarta tipologia in Routine.
**LA CRITICA DEL CTO:** voce solida — la migliore della vecchia P3. Due rischi taciuti: (1) la migrazione del testo libero esistente NON può essere un parse silenzioso (sono farmaci: errore = danno) — serve il pattern P63; (2) FX/WA/prompt oggi leggono la stringa: cambiare il campo rompe i prompt in punti non ovvi.
**LA SOLUZIONE OTTIMIZZATA:** Livello 1: `p.farmaciStruct[] {nome, dose, note}` + **adapter `farmaciToString(p)`** che alimenta OGNI consumatore testuale esistente (prompt, PDF, WA) — zero regressioni per costruzione; migrazione via parse AI del textarea con diff di conferma (riuso componente P63); i match clinici (warfarin ecc.) passano da regex sul testo a lookup su `nome` normalizzato (mappa farmaco→flag data-driven). Livello 2 (dopo uso): posologia per-giorno + ingresso in Routine come `tipo:'farmaco'`. UI a chip coerente col BLOCCO 17.
**FOCUS COMPONENTI COINVOLTI:** Struttura dati (additiva, textarea conservato in sola lettura fino a fine migrazione), Frontend, AI Layer (solo migrazione one-shot).
**SCHEDA:** Stato: Da fare · Priorità: Media · C: 3 | I: 4 | R: 3 (dati clinici) · Modello: Fable 5 (Alto) L1; Sonnet il resto · Autonomia: **L0** su migrazione e mappa flag.

### P4 — Questionario di anamnesi
**L'APPROCCIO ORIGINARIO:** rivedere insieme il questionario originale; priorità alle domande che alimentano il generatore.
**LA CRITICA DEL CTO:** com'è scritta produce un documento, non una feature. Il valore c'è solo se ogni domanda atterra su un campo che `costruisciContestoPaziente` legge.
**LA SOLUZIONE OTTIMIZZATA:** vincolo di accettazione esplicito: ogni domanda nuova → campo `p.anamnesi.*` → riga nel contesto AI → (dove sensato) leva nel generatore (pasti fuori casa → vincolo pranzo; chi cucina/tempo → filtro tempoPrep, che ora esiste). Domande senza consumatore: fuori. Sessione unica con Fabrizio, poi 1h di implementazione.
**✅ GIROVITA E WHtR: GIÀ IN PRODUZIONE — NON RIFARLI (verificato 4 ago 2026).** La richiesta scritta qui sotto come «da non perdere» era **già soddisfatta dal codice quando è stata scritta**: il campo e l'indice esistono da fine giugno 2026. Verifica al commit `c9fffac`: `grep -n "ib-girovita" index.html` → l'input `<input type="number" id="ib-girovita">` con label **«Girovita (cm)»** nel form InBody, il campo nella lista di reset, il salvataggio `girovita:gn('ib-girovita')` e i limiti di plausibilità `{min:40,max:200,warn_min:50,warn_max:160,unit:'cm'}`; `grep -n "whtr" index.html` → in `CALCOLI_CLINICI` la voce `{id:'whtr', nome:'WHtR (vita/altezza)', deps:['_girovita','_altezza'], formula:(v)=>v['_girovita']/v['_altezza']}` con **soglie `{max:0.5 verde}` / `{max:0.55 giallo}` / rosso** e il testo *«Cutoff universale 0.5 valido per uomo, donna ed etnie diverse»* — cioè esattamente il cutoff 0,5 chiesto. Anche il **protocollo di misura** («metà tra ultima costa e cresta iliaca») è già scritto in UI, nel campo `alert` dell'indice.
> ⚠️ **AVVERTENZA — cosa succede se questa richiesta viene eseguita comunque:** implementarla oggi creerebbe un **secondo campo girovita**, con un proprio id, un proprio punto di salvataggio e una propria serie storica, **divergente dal primo** al primo referto in cui i due vengono compilati in modo diverso. È esattamente il difetto della famiglia F4 / P118 / P120 / F9 già pagato quattro volte in questo progetto: due fonti per lo stesso dato, e quella sbagliata che vince in silenzio in qualche schermata. Se serve altro sul girovita, si **estende** `ib-girovita` e l'indice `whtr` esistenti — non se ne aggiunge un altro.
> **Cosa resta davvero aperto di questo paragrafo:** solo l'**aggancio sindrome metabolica** (indice «X/5» in `CALCOLI_CLINICI`, v. sotto) e il resto del questionario di anamnesi. Il girovita e il WHtR **no**.

**RICHIESTA ESPLICITA DI FABRIZIO (30 lug 2026) — ⚠️ SUPERATA DAI FATTI, CONSERVATA COME STORIA (v. riquadro sopra):** il questionario deve includere la **misurazione del girovita in cm**. Non è una domanda ma una misura, e ha il miglior rapporto valore/costo della scheda: alimenta il **WHtR** (girovita/altezza, cutoff universale 0,5, predittore cardiometabolico migliore del BMI e valido senza correzioni per sesso ed etnia), è il criterio **obbligatorio** IDF per la sindrome metabolica (≥94 cm M / ≥80 cm F), e si muove prima e più del peso — spesso è l'unico segnale di miglioramento quando la bilancia è ferma. Nota tecnica: il rapporto Cintura/Fianchi che l'InBody 120 stampa è una **stima da BIA**, non una misura; il metro è un dato indipendente e più solido, quindi i due non vanno confusi nella stessa serie.
**PROTOCOLLO DI MISURA DA SCRIVERE IN UI:** sempre lo stesso punto (metà tra ultima costa e cresta iliaca, a fine espirazione) o la serie storica diventa rumore. Vale la stessa logica del campo `condizioneBia`: senza protocollo dichiarato il confronto nel tempo non è interpretabile.
**AGGANCIO NATURALE (non obbligatorio per chiudere P4):** con girovita + pressione (già in scheda) + trigliceridi + HDL + glicemia sono in casa tutti e 5 i criteri della sindrome metabolica. Un indice "Sindrome metabolica: X/5" in `CALCOLI_CLINICI` costerebbe poco e chiuderebbe il cerchio.
**FOCUS COMPONENTI COINVOLTI:** Struttura dati (additiva) + AI Layer (contesto).
**SCHEDA:** Stato: Da fare (materiale da Fabrizio) — **ma il pezzo girovita/WHtR è già fatto e va escluso dallo scope** (verificato 4 ago 2026: `ib-girovita` + indice `whtr` cutoff 0,5 in `CALCOLI_CLINICI`) · Priorità: Bassa · C: 2 | I: 3 | R: 1 · Modello: Fable (Alto) per il mapping, Sonnet per l'implementazione · Autonomia: L2 sulle domande.

### P3 — Protocolli dietetici + percorsi (Zero Cucina / Fast)
**L'APPROCCIO ORIGINARIO:** ogni protocollo = set di vincoli, dopo il sistema regole base; percorsi come stessa meccanica.
**LA CRITICA DEL CTO:** giustissima la direzione "protocollo = dati, non codice". Il rischio è l'implementazione a if-branch nel prompt (un ramo per Paleo, uno per Dukan…): insostenibile alla quinta dieta. E manca la regola di precedenza con le impostazioni manuali.
**LA SOLUZIONE OTTIMIZZATA:** `PRESET_PROTOCOLLI` = array di oggetti composti SOLO da primitive già esistenti (esclusioni categorie/alimenti, distribuzione macro, filtri attributi tempoPrep/profilo, testo-guida prompt). Applicare un preset = scriverlo nelle regole del piano con badge "Preset: Fast ✕"; le modifiche manuali successive VINCONO (il preset è baseline, non gabbia). Zero Cucina = preset (tipo/tag + guida "zero preparazioni"); Fast = preset (tempoPrep ∈ {0-5, 5-10}) — grazie al BLOCCO 17 è un filtro, non un progetto. Nuovo protocollo = nuova riga dati.
**FOCUS COMPONENTI COINVOLTI:** Frontend (regole piano) + AI Layer (una sezione prompt generica "PROTOCOLLO ATTIVO"). Zero DB.
**SCHEDA:** Stato: Da fare · Priorità: Bassa-Media · C: 3 | I: 4 | R: 2 · Modello: Fable (Alto) per il modello preset, Sonnet per i preset concreti · Autonomia: L1 (L0 sui contenuti clinici dei preset).

### P84 — Lista della spesa automatica ✅ CHIUSA (17 lug 2026)
**L'APPROCCIO ORIGINARIO:** lista categorizzata dal piano, aggregazione per settimana, pagina PDF + testo WhatsApp, predisposta per app paziente.
**LA CRITICA DEL CTO:** la roadmap ignora la domanda che decide tutto: **le alternative contano?** Se ogni cella ha 3 alternative, aggregare tutto = lista gonfiata ×3, inutilizzabile; solo il principale = lista che "manca" ciò che il paziente sceglierà. Non è un dettaglio, è la feature.
**LA SOLUZIONE OTTIMIZZATA:** decisione: aggregare i SOLI principali, con nota a piè di lista ("le alternative non sono incluse") — semplice, onesto, corrispondente all'uso reale. Motore: funzione pura `listaSpesa(piano) → [{categoria, voci:[{alimento, g|q}]}]` che somma celle + scomposizione delle righe testuali (riuso P33); arrotondamenti commerciali (g→ettogrammi, uova→pezzi) via mini-mappa unità; categorie da ALIMENTI. Output: pagina PDF + copia-testo (wa.me). Pure function → 3 test in P78.
**FOCUS COMPONENTI COINVOLTI:** Frontend (motore + PDF + share). Zero AI, zero DB.
**ESITO REALE (17 lug 2026, commit `919dce6`→`c75df24`):** implementata e in produzione. Il motore `costruisciListaSpesa(piano, paziente)` è puro (nessun DOM, non salva nulla: si ricalcola sempre dal piano). Decisioni effettive, alcune diverse dal piano originario:
- Solo pasti principali (niente alternative) — come previsto. Esclusa la **cena libera del sabato**; esclusi **sale e olio** (spezie incluse). Le righe-ricetta con grammatura leggibile vengono scomposte e sommate.
- **Frutta / verdura / frutta secca NON elencate per singolo alimento** ma come voce generica con il numero di porzioni raggruppate per grammatura; la **frutta con la taglia** (50g piccoli / 100g medi / 150g interi, valori fissi di Fabrizio). Le altre categorie restano dettagliate con i grammi. *(Deviazione voluta da Fabrizio: la lista dettagliata di frutta/verdura era dispersiva.)*
- Nota in testa "**Lista calcolata in base alle prime scelte di ogni pasto**" (al posto della nota "alternative non incluse").
- Vista a **riquadri colorati su due colonne bilanciate** (LPT + ordine canonico), testo ingrandito per leggersi bene anche sul PDF rimpicciolito dal telefono (dopo iterazioni: la colonna singola mobile è stata scartata su richiesta, tornati a due colonne fisse + font grande).
- Export **semplificato**: `📄 Scarica PDF` = PDF vero disegnato con **jsPDF** (`_spesaCostruisciPDF`, riuso del motore PDF del piano), scaricato con un click **senza dialogo di stampa**; `📤 Condividi PDF` = `navigator.share({files:[pdf]})` → sul telefono apre il menù nativo con il **PDF allegato** (→ WhatsApp), sul computer fallback a download.
- Predisposizione app futura mantenuta: le voci dettagliate portano **id catalogo + barcode** (P108); la lista non si salva mai.
Verifica: `node --check`, test logico del motore, prove browser con DB reale + PDF renderizzato.
**SCHEDA:** Stato: ✅ **Fatta 17 lug 2026** · Priorità: Media · C: 2 | I: 4 | R: 1 · Modello: Opus (decisioni) / Sonnet (esecuzione) · Autonomia: L1.

### P85 — Diario paziente
**L'APPROCCIO ORIGINARIO:** decidere interno vs esterno; se interno: voci giornaliere commentabili dal medico.
**LA CRITICA DEL CTO:** qui va detto un no da CTO: **un diario interno implica account-paziente**, cioè una seconda classe di tenancy (oggi RLS = professionista proprietario di tutto). È un cambio di architettura di sicurezza travestito da feature. Farlo "un po'" è il modo per farlo male.
**LA SOLUZIONE OTTIMIZZATA:** decisione consigliata: NON ora. Percorso a costo marginale: (1) P41 (link sola-lettura) come primo canale paziente; (2) intake strutturato via WhatsApp (il paziente manda, il medico incolla in una nota-diario del paziente: campo `p.diario[] {data, testo, commento}` compilato DAL medico — zero auth nuova, 80% del valore clinico); (3) il diario vero con account paziente si progetta dentro P50, dove la tenancy si affronta per intero.
**FOCUS COMPONENTI COINVOLTI:** oggi: struttura dati additiva + UI note. Il resto: P50.
**SCHEDA:** Stato: Da fare (decisione) · Priorità: Media come decisione, sviluppo rinviato · C: 1 (versione note) | I: 3 | R: 1 · Modello: Fable (Alto) solo per la decisione · Autonomia: L2.

### P86 — Testo educativo personalizzato
**L'APPROCCIO ORIGINARIO:** generatore AI di testo su misura, allegato al PDF, con revisione del medico.
**LA CRITICA DEL CTO:** "AI scrive un testo libero su dati clinici" è la ricetta per riformulazioni prescrittive e allucinazioni gentili — in un documento CONSEGNATO al paziente. La revisione del medico su testo libero ogni volta è attrito che ucciderà l'uso.
**LA SOLUZIONE OTTIMIZZATA:** template-first: 8-10 template curati (da Fabrizio, passati per P73) con slot dati (`{nome}`, `{obiettivo}`, `{3 alimenti verdi preferiti}`); l'AI compila SOLO gli slot e al massimo leviga i raccordi, temperatura bassa, output nel formato concetto-allegato con `origin:'ai-personalizzato'` e stato BOZZA finché il medico non approva (riuso flusso concetti P31). Vietato l'invio diretto. Post-P66 per costi.
**FOCUS COMPONENTI COINVOLTI:** AI Layer (compilazione vincolata), Frontend (riuso concetti). 
**SCHEDA:** Stato: Da fare · Priorità: Bassa-Media · C: 3 | I: 3 | R: 3 (contenuto al paziente) · Modello: Fable (Alto) per i template col medico; runtime anche Haiku via P66 · Autonomia: **L0** sui contenuti.

### P130 — Verifica totale dei dati clinici FODMAP (porzioni e classificazioni)
**IL PROBLEMA:** le liste `all-fodmap` (classificazione basso/alto) e la mappa `FODMAP_PORZIONI` (tetti in grammi, P87 Tappa 1) usano "i migliori dati che abbiamo oggi", non dati verificati al 100%. La verifica del 28 lug 2026 (doc `NutriGest_FODMAP_Verifica_Perplexity.md`) ha dimostrato che NÉ le stime a memoria NÉ le risposte di un'AI di ricerca (Perplexity: sedano sbagliato di 4-5×, banana matura 2×, mirtilli su dato superato, patate e % riduzione GOS inventati, tutte fonti citate = Alibaba/Scribd, zero Monash) sono affidabili per un software clinico da vendere.
**LA SOLUZIONE:** una passata sistematica su TUTTI gli alimenti delle liste FODMAP e su tutte le porzioni, contro una fonte primaria verificata al 100% — **app Monash FODMAP** (dataset di laboratorio ufficiale, ~10-12€ una tantum) o altra fonte scientifica peer-reviewed equivalente. Ogni valore inserito con FONTE + DATA del test accanto (il badge porzioni della futura Tappa deve mostrarli, es. `⚖ 42 g · Monash 2024`), così quando Monash aggiorna (già successo coi mirtilli: 40→125 g) si vede a colpo d'occhio cosa è invecchiato. Include: rivedere le 3 correzioni già solide del 28/7 (fragole 65 g, sedano resta evitato, patate dolci abbassate) e la nota cosmetica "Cous cous sotto Cereali senza glutine" nel DB ALIMENTI.
**FOCUS COMPONENTI COINVOLTI:** dati (REGOLE_SEMAFORO_ALIMENTI + FODMAP_PORZIONI), zero logica nuova.
**STATO DI PARTENZA MISURATO IL 10 AGOSTO 2026** (commit `a81fe0b`, incrociando `FODMAP_PORZIONI` col verbale del 28/7 — il documento di progetto è stato assorbito e chiuso quel giorno). **Prima la buona notizia, verificata voce per voce: nessuno dei valori sbagliati di Perplexity è entrato nel codice.** Sedano è rimasto tra i grigi senza porzione; i mirtilli non hanno il tetto superato di 40 g; la soglia inventata di 150 g sulle patate bianche non c'è; la «riduzione dei GOS del 30-40%» non c'è; il codice parla di banana *poco matura* (100 g) e di mais *in scatola* (75 g), non degli alimenti su cui Perplexity sbagliava. Le tre correzioni solide sono applicate: fragole 65 g, sedano fra i da evitare, patate dolci da 280 a 75 g.
**IL LAVORO CHE RESTA, QUANTIFICATO.** `FODMAP_PORZIONI` ha **16 voci, tutte con `fonte:'Monash'`**, ma quell'etichetta non distingue ciò che è stato verificato da ciò che è stato stimato: **4 corrispondono a una verifica tracciabile** (Ceci barattolo 42, Finocchio 75, Fragole 65, Patate dolci 75) · **3 sono elencati come NON VERIFICATI** nel verbale stesso (Yogurt greco 100, Zucca 75, Melone 120) · **8 non compaiono affatto** in quella verifica (Fagioli 40, Lenticchie 46, Fagiolini 75, Mais 75, Banana 100, Nocciole 15, Feta 40, Latte di soia) · **1 è in contraddizione col verbale**: il codice dice `Mandorle {max:20, nota:'~15 pezzi'}` mentre il verbale dice «10 mandorle = 12 g», cioè il codice è **~1,7× più permissivo** — da controllare per prima, perché è l'unico caso in cui due nostre carte si contraddicono. **Una sola voce su 16 porta la data** (Fragole, `Monash 2022`).
**DUE COSE DA SISTEMARE OLTRE AI VALORI.** (a) Il campo `fonte` **non viene stampato da nessuna parte**: esiste nei dati ed è invisibile, quindi il paziente riceve `• Yogurt greco 2% [max 100 g]` senza provenienza né data — il badge previsto qui sopra non è mai stato fatto. (b) ✅ **FATTA il 10 ago 2026** — il campo `stato` (`verificato` / `da-verificare`) è ora accanto a ogni voce di `FODMAP_PORZIONI`, con il commento che spiega cosa significa e come si promuove un valore. **Nessun numero clinico è stato cambiato**: i 16 `max` sono identici, verificati uno per uno prima della consegna. Suite 738/738 dopo il rigenero di INDEX.md. Da qui P130 non è più «da rifare tutta»: è una lista di **dodici righe**, e la prima da guardare è **Mandorle**, l'unico valore su cui due nostre carte si contraddicono (codice 20 g / ~15 pezzi contro il verbale del 28/7 «10 mandorle = 12 g», cioè ~1,7× più permissivo). Il commento nel codice lo dichiara accanto al dato. **Resta il punto (a)**: `stato` e `fonte` non sono letti da nessuno e non cambiano il PDF del paziente — mostrarli è una decisione tua sul documento che consegni, e si fa qui dentro. È la regola 20 applicata a questa tabella: *il nome della fonte accanto al dato non è l'identificatore che permette di ritrovarlo*.
**COME FALLISCE, DICHIARATO:** non è un allergene, è **permissività**. Un tetto troppo alto fa sì che il paziente rispetti l'indicazione e resti sintomatico, concludendo che la dieta non funziona — lo stesso danno che il vecchio PDF senza porzioni produceva. E i valori escono davvero dall'app: `_fodmapCostruisciPDF` → `inviaElencoFodmap`, con l'invio registrato in `p.invii[]`.
**SCHEDA:** Stato: Da fare · Priorità: Media (correttezza clinica su feature che si consegna al paziente) · C: 2 | I: 4 | R: 2 · Modello: fonte = Fabrizio con app Monash; inserimento = Sonnet · Autonomia: **L0 sui valori** (li detta Fabrizio dalla fonte).

### P88 — Database clinico interno
**L'APPROCCIO ORIGINARIO:** repository per patologia (raccomandazioni, alimenti, strategie), consultabile e riusabile.
**LA CRITICA DEL CTO:** il rischio è costruire un mini-CMS. Il progetto HA già le strutture giuste: gruppi clinici (patologia→flag/alimenti) e concetti educativi (testo). Manca solo il livello "note di strategia per patologia" e il collegamento.
**LA SOLUZIONE OTTIMIZZATA:** estendere i gruppi clinici con `note` (markdown: cosa funziona, riferimenti) + link a concetti correlati; una vista "Sapere clinico" che li elenca e cerca; le note del gruppo appaiono come suggerimento quando il gruppo è attivo sul paziente. Storage nel meta-record collections (poi P74). Niente editor nuovi: textarea + markdown-lite già in uso.
**FOCUS COMPONENTI COINVOLTI:** Frontend + meta-record. Zero AI.
**SCHEDA:** Stato: Da fare · Priorità: Bassa-Media · C: 2 | I: 3 | R: 1 · Modello: Sonnet (Media); contenuti = Fabrizio · Autonomia: L1 (L0 sui contenuti).

### P89 — Onboarding nuovi utenti
**L'APPROCCIO ORIGINARIO:** tour guidato data-driven, pagina primi passi, dati demo; trigger P53.
**LA CRITICA DEL CTO:** giusta e giustamente rimandata. Unico upgrade: il **dataset demo è un asset a triplo uso** (onboarding, fixture per P78, screenshot per P52) — costruirlo prima del tour, non come contorno.
**LA SOLUZIONE OTTIMIZZATA:** `seedDemo()` idempotente e cancellabile (2 pazienti fittizi completi: analisi, InBody, un piano) → subito utile ai test; il tour ({selector, testo}[]) e la checklist arrivano col trigger P53.
**FOCUS COMPONENTI COINVOLTI:** Frontend + fixture.
**SCHEDA:** Stato: Da fare (seed anticipabile) · Priorità: Alta solo pre-lancio · C: 2 | I: 4 (in trial) | R: 1 · Modello: Sonnet (Media) · Autonomia: L1.

---

# PRIORITÀ 4 — UX, pulizia, strutturali residui

### P35 — Peso casalingo: strumento SEPARATO, non un secondo peso ✅ **CHIUSA — tappe 1 e 2 fatte il 5 ago 2026; tappe 3-5 decise (vedi scheda in fondo)**

**IL DISEGNO, dettato da Fabrizio il 4 agosto 2026.** Questa voce era nata come «raffinare la
sezione pesate»; non è quello. Il peso casalingo è **un secondo strumento**, con un mestiere suo:

1. **I pazienti lontani.** Fabrizio segue pazienti in Svizzera e negli Stati Uniti: un controllo
   periodico con la sua bilancia è impossibile. Per loro il peso casalingo non è un di più, è
   l'unico monitoraggio disponibile fra una visita e l'altra.
2. **L'aggancio alla futura app del paziente.** È il dato che il paziente potrà inserire da solo,
   proprio perché non tocca nulla di clinico. Qualunque scelta si faccia qui va pensata sapendo
   che un domani a scrivere sarà il paziente e non il nutrizionista.
3. **Il paziente che ha bisogno di riferire.** Chi è molto fissato e vuole comunicare il peso ogni
   giorno, ogni tre giorni, ogni settimana. Serve a lui per sentirsi seguito e a Fabrizio per
   vedere l'andamento senza che quel numero entri nei conti clinici.

**LA REGOLA CHE GOVERNA TUTTO:** la bilancia dello studio e quella di casa sono **due strumenti
diversi**, non lo stesso numero misurato due volte. Dall'InBody nascono i grafici della sezione
composizione corporea e i numeri clinici. Il peso casalingo vive **in una serie sua**, con un suo
grafico. **Non si fondono mai.**

---

**⚠️ IL DIFETTO DA CHIUDERE — oggi si fondono, e in silenzio (verificato 4 ago 2026).**
`_serieePesoOss(p)` unisce `p.inbody[]` e `p.pesiIntermedi[]` in un'unica serie, e quella serie
alimenta **tre punti clinici**:

| Dove | Cosa succede |
|---|---|
| `_traguardoValoreAttuale` (fonte `peso`) | prende l'ultimo valore della serie fusa: se l'ultima registrazione è casalinga, **il traguardo di peso viene valutato sulla bilancia del paziente** |
| proiezione del percorso | `start = serie[serie.length-1]` — la proiezione può partire da un peso di casa |
| `calcolaTDEEOsservato` | il calo reale che calibra il TDEE può essere misurato su due bilance diverse |

Conseguenza: se la bilancia di casa legge sistematicamente 1,2 kg in più, quel 1,2 entra come se
fosse grasso preso — nel traguardo, nella proiezione e nella calibrazione. **È la famiglia di
difetti di P118 e P120: due fonti per lo stesso dato che non si dichiarano** (regola 12 di
CLAUDE.md — il danno non è dove si scrive, è in chi legge).

**Cosa NON è un problema:** il confronto **fra due pesate casalinghe**. Stessa bilancia, l'errore
sistematico c'è in entrambe e si annulla nella differenza. −0,6 kg in cinque giorni sono −0,6 kg
veri. È il confronto casa↔studio a essere inquinato, non il trend di casa.

---

**IL COMPROMESSO, E COME SI CHIUDE.** Separando le serie, il **TDEE osservato** resta con molti
meno dati: gli InBody sono rari e quel calcolo ha bisogno di pesate frequenti. Decisione di
Fabrizio (4 ago 2026): **non è un problema da risolvere in software, è un argomento clinico e
commerciale** — è un motivo in più per proporre al paziente, all'inizio del percorso, una
misurazione con la bilancia professionale **ogni due o tre settimane**. Meglio per la qualità del
dato e con un ritorno economico maggiore. Il TDEE osservato torna quindi a poggiare su misurazioni
omogenee, che è come dovrebbe essere.

---

**LE TAPPE**

**1. Separare le serie.** `_serieePesoOss` smette di unire: traguardi, proiezione e TDEE osservato
usano SOLO `p.inbody[]`. Il peso casalingo resta in `p.pesiIntermedi[]` e non entra in nessun
calcolo clinico. Da dichiarare in UI: la card deve dire che quei numeri non entrano nei conti.

**2. Il grafico dell'andamento del peso casalingo** — è la tappa che Fabrizio vuole di sicuro.
Non un doppione del grafico InBody: una serie fitta e rumorosa si legge in un altro modo.
- **Punti grezzi sottili + media mobile a 7 giorni in evidenza.** Il peso di un singolo giorno è
  rumore (idratazione, glicogeno, intestino, ora della pesata); il segnale è la media. Mostrarli
  insieme *insegna* al paziente fissato che il +0,8 kg di stamattina non è grasso — è la stessa
  cosa che fa la banda d'errore dei grafici InBody, applicata a un dato quotidiano.
- **Nessun Δ contro il peso InBody**, mai: è il confronto fra strumenti diversi.

**3. Velocità di variazione, calcolata sulla media mobile e non su due punti grezzi.** Con la
fascia di ritmo già esistente in casa: `_ibFasciaRitmo(peso)` di P132 (0,3-0,7% del peso a
settimana), stessa regola e stessi colori dei grafici InBody — e con la stessa disciplina decisa
allora: **si colora solo il lato pericoloso, andare più piano non si colora**.

**4. Aderenza al monitoraggio.** Una striscia che mostra in quali giorni il paziente si è pesato.
Per il paziente lontano è l'informazione che manca di più: prima di una videochiamata dice a
colpo d'occhio se il dato è denso o pieno di buchi. Costa poco ed è quello che nessun concorrente
mostra.

**5. Confronto casa↔studio — bassa priorità, e solo in una forma che non possa ingannare.**
Fabrizio lo giudica «la cosa meno interessante, può essere molto fuorviante», e ha ragione. Se si
fa, si fa **disegnando le due serie sullo stesso asse dei tempi senza fonderle**: lo scarto
verticale costante fra le due linee *è* l'offset, si vede a occhio e non produce nessun numero
derivato. Nessun `offsetBilancia` salvato, nessuna correzione automatica applicata ai dati —
altrimenti si crea un terzo numero che nessuno sa spiegare.

*(Nota storica: la vecchia versione di questa scheda proponeva proprio di calcolare e salvare
`offsetBilancia` per normalizzare i pesi di casa su quelli di studio. È stato superato dal disegno
del 4 agosto: le due serie non si normalizzano perché non si confrontano.)*

**PICCOLA COSA DA SISTEMARE NELLA TAPPA 2 — ✅ fatta il 5 ago 2026:** la riga di sintesi diceva
«Ultima settimana: ±X kg in N giorni» calcolando fra le ultime due pesate quali che fossero. Ora
dice «Dal giorno prima» o «Negli ultimi N giorni» con l'intervallo vero.

**FOCUS COMPONENTI COINVOLTI:** Frontend (card + grafici) + un intervento chirurgico su
`_serieePesoOss`. Nessuna migrazione dati: `p.pesiIntermedi[]` resta com'è.
> ✅ **DECISIONE PRESA DA FABRIZIO IL 5 AGOSTO 2026**, guardando tre mockup successivi.
> La richiesta testuale: *«voglio cose semplici, non voglio riempire di grafici anche il peso
> casalingo»*. Un grafico solo, con interruttori per accendere anche la serie dello studio,
> una barra di scorrimento nel tempo e pochi numeri.
> - **Velocità di variazione** (punto 3): **SÌ**, dentro il grafico come terzo numero, con il
>   metro della fascia `_ibFasciaRitmo`. Confermata la disciplina di P132: si colora solo il
>   calo troppo rapido, la lentezza è scritta a parole e non colorata.
> - **Striscia di aderenza** (punto 4): **NO** per ora. Resta l'unica cosa non fatta di
>   questa voce; se un domani servisse per i pazienti lontani si riapre da qui.
> - **Confronto casa↔studio** (punto 5): **fatto nella forma sicura che questa scheda
>   prescriveva** — le due serie sullo stesso asse dei tempi senza fonderle, accese da un
>   interruttore, nessun numero derivato e nessun `offsetBilancia`. Non è stato fatto come
>   pannello a sé, che era la forma giudicata fuorviante.
> - Scelto anche: la finestra riparta sempre da «Tutto» quando si apre un paziente, e i
>   pulsanti 1 mese / 3 mesi restino come **scorciatoie della barra**, non come secondo
>   controllo indipendente.

**SCHEDA:** Stato: ✅ **CHIUSA il 5 agosto 2026** (tappe 1, 2, 3 e 5-in-forma-sicura; tappa 4
striscia di aderenza consapevolmente NON fatta, vedi riquadro). Suite da 630 a 665 verdi,
35 test nuovi in `test-suite/test/s2-peso-casalingo.test.js`. Racconto completo nel CHANGELOG
del 5 ago 2026 (5/5).
- **Tappa 1 fatta:** nasce `_seriePesoClinico(p)` (solo `p.inbody[]`) e la usano i tre punti che
  producono un numero clinico — `_traguardoValoreAttuale` (fonte peso), `_percorsoProiezione`,
  `calcolaTDEEOsservato`. `_serieePesoOss` resta viva ma con uso dichiarato: solo disegno
  (`_percorsoChartSvg`, che mostra la fonte a schermo) e ancore temporali
  (`_percorsoShiftGiorni`, che usa la data e non i kg). Corretto anche il delta della lista, che
  partiva dal primo peso InBody.
- **Tappa 2 fatta:** grafico `_pcas*` a due serie separate, media mobile su finestra di date con
  interruzione sui buchi, barra di scorrimento, tre numeri sulla finestra scelta, lista limitata
  a 10 righe. **Il grafico non si apre da solo** (bottone «📈 Apri il grafico» nell'intestazione,
  scelta di Fabrizio la sera del 5 ago: «lascio la schermata di InBody così come è»), e sotto le
  2 pesate a casa il bottone non compare — un punto solo non è un andamento.
- **Tre difetti emersi in collaudo** e corretti: virgola italiana letta da `parseFloat` come
  mezzo chilo in meno; etichetta che dichiarava più giorni di quelli misurati (stessa famiglia
  del vecchio «Ultima settimana»); gruppi di estremo fissi che rendevano muti i numeri per chi
  si pesa due volte a settimana.
· Priorità: **chiusa** · C: 3 | I: 4 | R: 2 · Modello: Opus · Autonomia: L0 sulla tappa 1, L1 sui grafici.

**CODA APERTA, VERIFICATA NEL CODICE IL 10 AGOSTO 2026 (commit `a81fe0b`).** Il documento di
progetto segnalava un punto «da tenere d'occhio» che nessuno aveva ancora controllato: **è vero e
resta aperto.** `_percorsoGeneraFasi` e `percorsoChiudiFase` leggono ancora `_serieePesoOss(p)` —
la serie **fusa** — per il peso di partenza di una fase e per il peso di chiusura. Sono due punti
della stessa famiglia dei tre che la tappa 1 ha corretto (traguardo, proiezione, Δpeso del TDEE
osservato) e non erano nominati dalla scheda, quindi non sono stati toccati. **Come si manifesta:**
su un paziente che si pesa a casa con una bilancia scentrata di 1,2 kg, una fase può nascere o
chiudersi con quel 1,2 dentro, senza un solo errore a video — il sintomo è «questo piano sembra
partire da un peso strano». **Cosa fare quando si riapre:** decidere per ciascuno dei due se il
peso di fase è un dato clinico (allora `_seriePesoClinico`) o un dato osservativo (allora resta
`_serieePesoOss`, ma con l'uso dichiarato come si è fatto per `_percorsoChartSvg` e
`_percorsoShiftGiorni`). Non è urgente: nessun caso reale l'ha ancora prodotto.

### P43 — Piccoli interventi "quando capita"
**L'APPROCCIO ORIGINARIO:** pulizia prompt | sidebar <1130px | backup settimanale JSON | DB equivalenze.
**LA CRITICA DEL CTO:** due delle quattro non sono "ritagli": la pulizia prompt tocca la cache 90gg (stesso avvertimento di P77: hash invalidato) e va fatta INSIEME a P77, non a tempo perso; la sidebar mobile è mezzo progetto UI, non un ritaglio.
**LA SOLUZIONE OTTIMIZZATA:** ricollocare: pulizia prompt → dentro P77 (un solo invalidamento cache). Sidebar mobile → voce propria a trigger "uso reale da tablet/phone". Restano ritagli veri: backup settimanale (bottone export + promemoria; File System Access API se si vuole silenzioso) e DB equivalenze (contenuto, sinergia P33b).
**FOCUS COMPONENTI COINVOLTI:** vari, tutti frontend.
**SCHEDA:** Stato: Da fare · Priorità: Bassa · C: 1-2 | I: 2 | R: 1 · Modello: Sonnet (Bassa) · Autonomia: L1.

### P43b — Valutare l'eliminazione di "Ascolta il tuo progresso" (`ascoltaProgresso`)
**DA DOVE NASCE.** Segnalazione dell'audit al contrario (5 ago 2026): il pulsante nella
scheda InBody fa scrivere all'AI un commento motivazionale rivolto al paziente per nome
(confronto fra le ultime due misurazioni) e lo legge ad alta voce con la sintesi vocale
del browser. Mai descritto in nessun documento fino ad ora. Fabrizio: "sinceramente
stavo valutando di eliminarla perché non la vedo molto utile" — nessuna fretta.
**PERCHÉ VALE LA PENA VALUTARLA (non solo "poco usata"):** il testo che l'AI scrive non
passa mai sotto gli occhi di Fabrizio prima di essere letto al paziente — stessa
famiglia di cautela dei messaggi WhatsApp assistiti, ma lì c'è sempre una revisione
umana prima dell'invio, qui no. Ha anche un rischio di qualità/compatibilità: la voce
sintetica del browser non suona uguale (e non è garantito che ci sia) su Chrome PC e
Safari iPhone.
**SCHEDA:** Stato: Da valutare · Priorità: Bassa, nessuna urgenza · C: 1 | I: 1 | R: 1 ·
Modello: Sonnet (Bassa) · Autonomia: L1 (rimozione, se confermata, è un taglio secco senza migrazione dati).

### P148 — Catalogo unico integratori, colori non-semaforo, timing intelligente sul pasto più grasso

**DA DOVE NASCE.** Fabrizio spunta "Omega-3" nella scheda Clinica di un paziente (checkbox
"prende già"), poi va sulla scheda Routine per dirgli quando assumerlo nel piano — e la
trova vuota. Le due sezioni non si parlano. Sua domanda: *"non sarebbe più logico che si
collegasse non solo a FX ma anche in Routine, che è la sezione dove poi io vado
concretamente a indirizzare il paziente su quando assumere quell'integratore?"*

**LO STATO ATTUALE, VERIFICATO NEL CODICE.** Sono due sistemi indipendenti:
- **Clinica** (`INTEGR_KEYS`/`INTEGR_LABELS`, 19 voci) → `p.integratori` (prende già) e
  `p.integraWant` (vorrebbe prendere). Letti SOLO nel contesto che va a FX. Mai nella Routine.
- **Routine** (`LIBRERIA_ROUTINE`, sottoinsieme "integratore", 12 voci con dose+quando+
  razionale) → `p.routineGiornaliera`, alimentata SOLO da un click manuale.

Solo 5 delle 19 voci Clinica hanno un corrispondente in Routine, e nemmeno con lo stesso
nome. Decisione di Fabrizio (5 ago 2026): **unificare le due liste in una sola.**

---

**1. IL COLORE DELLE DUE CASELLE — CAMBIATO.** Fabrizio ha notato che "prende già"/
"vorrebbe prendere" usano verde e arancione, gli stessi registri del semaforo alimenti —
rischio di leggerli come un giudizio clinico invece che come un fatto di anamnesi.
Verificato nel codice: tecnicamente sono già colori diversi da quelli del semaforo
(`var(--teal)` per "prende già", `#BA7517` per "vorrebbe") — ma **visivamente** il teal
legge come un verde e il `#BA7517` come un arancione/oro, quindi il problema percettivo
che Fabrizio segnala è reale anche se i codici colore non coincidono alla lettera.
**Scelta: due colori diversi, non nessun colore** — con 19 righe × 2 checkbox su schermo,
un'unica tinta uniforme renderebbe difficile distinguere a colpo d'occhio quale casella è
spuntata senza leggere il tooltip ogni volta. Nuova coppia, presa dalla stessa palette CSS
già in uso nell'app (nessun nuovo colore inventato): **`var(--teal)` resta per "prende
già"** (è già il colore generico di "attivo/selezionato" altrove nell'app, non è mai stato
un colore semaforo) e **`var(--blue)` sostituisce `#BA7517` per "vorrebbe prendere"**
(oggi usato solo per tag generici tipo "Cena", nessun significato clinico da confondere).
Teal e blu sono entrambi toni freddi, chiaramente estranei alla rampa calda verde→
arancione→rosso del semaforo. Cambia solo `accent-color` nei 19 checkbox `inw-*` e lo
swatch della legenda — nessun impatto sui dati salvati.

**2. UN CATALOGO UNICO, CON UNO SCHEMA PIÙ RICCO** (`CATALOGO_INTEGRATORI`, sostituisce
`INTEGR_KEYS`/`INTEGR_LABELS` e il blocco "integratore" di `LIBRERIA_ROUTINE`). Ogni voce:
`{chiave, nome, dose, quantiVolte, quando, regolaOrario, sinergie[], evitareCon[],
razionale}`. `regolaOrario` vale `'fisso'` (usa il testo di `quando`), `'pasto_piu_grasso'`
o `'pasto_piu_carbo'` (vedi punto 4). `sinergie`/`evitareCon` alimentano
sia il testo del razionale sia il tooltip "ⓘ" proposto da Fabrizio accanto a ogni voce di
Clinica e di Routine (un click apre una spiegazione breve: dose, quando, con cosa
abbinarlo, cosa evitare).

**DUE AGGIUNTE ALLO SCHEMA, emerse dalle correzioni di Fabrizio del 5 ago 2026 — sono
strutturali, non testuali:**

- **`dose` non è sempre una stringa fissa.** I BCAA vanno dosati a *1 g ogni 10 kg di peso
  corporeo*: la dose dipende dal paziente e **cambia quando cambia il peso**. Serve una
  forma calcolata — `{tipo:'per_peso', gPer10kg:1}` — risolta al momento della
  visualizzazione leggendo il peso attuale dalla STESSA fonte che usa il resto dell'app
  (l'InBody più recente, ordinato — regola 10), mai un peso copiato e congelato dentro la
  routine del paziente. Un peso congelato è esattamente la doppia fonte di verità che F4
  e la regola 12 dicono di non creare: dopo tre mesi mostrerebbe una dose calcolata su un
  peso che non esiste più, senza un errore a video.
- **`quando` può avere più alternative legittime, non una sola.** Il magnesio da solo ha
  *due usi distinti* (mattina per l'energia, sera per il sonno) e si sceglie in base
  all'obiettivo del paziente; magnesio+potassio vale la sera *oppure* dopo l'allenamento,
  dopo una sudorazione importante, o nella stanchezza. Comprimere questi casi in una frase
  unica perde l'informazione clinica che li rende utili. `quando` va quindi previsto come
  elenco di alternative con il rispettivo motivo, non come stringa singola — e il
  nutrizionista sceglie quale finisce nel PDF.

**IL CATALOGO COMPLETO — bozza mia su richiesta esplicita di Fabrizio ("completali tu
tutti"), da rivedere riga per riga prima che vada in produzione: è contenuto clinico,
stessa cautela avuta per il colesterolo e la chia.** I tre integratori dettati da
Fabrizio sono segnati **[F]**; le sinergie/incompatibilità sono standard di letteratura,
non invenzioni — ma vanno lette con occhio clinico da chi prescrive davvero.

| Voce | Dose | Quando | Sinergie | Evitare con |
|---|---|---|---|---|
| **[F] Omega-3 (EPA/DHA)** | 1 g | 🔥 pasto più grasso | Vitamina D3 | — |
| **[F] Vitamina D3** | 2000 UI mantenimento / 4000 UI dose maggiore *(selettore già presente in Clinica, nessuna modifica UI)* | 🔥 pasto più grasso | Omega-3, Vitamina K2 | — |
| **[F] Ferro (bisglicinato)** | 25 mg | Lontano dai pasti, o con vit.C | Vitamina C | Latticini, tè, caffè (tannini/calcio riducono l'assorbimento — distanziare 1-2h) |
| **[F] Magnesio + Potassio** | 300mg + 200mg (indicativo, varia per formulazione) | La sera, **oppure** dopo l'allenamento, dopo una sudorazione importante, o nei momenti di stanchezza | — | Funzione renale ridotta → SEMPRE concordare col medico prima |
| **[F] Solo Magnesio (glicinato)** | 300 mg | **Due usi distinti:** la mattina per un effetto energizzante, la sera per migliorare il sonno — si sceglie in base all'obiettivo del paziente | — | — |
| **[F] Multivitaminico** | 1 compressa | A colazione, pranzo o cena — **mai a stomaco vuoto** | — | — |
| **[F] Probiotico (multistrain)** | 10 mld UFC | Durante i pasti, a pranzo o a cena — **mai a stomaco vuoto** | — | Bevande/cibi molto caldi nello stesso momento |
| **[F] Creatina (monoidrato)** | 5 g | 🍞 dopo il pasto più ricco di carboidrati della giornata | — | — |
| Vitamina K2 (MK-7) | 100 mcg | 🔥 pasto più grasso | Vitamina D3 | **Anticoagulanti (warfarin) — interferenza nota, segnalare sempre** |
| Proteine in polvere | 25-30 g | Post-allenamento o spuntino | — | — |
| **[F] BCAA (ramificati)** | **1 g ogni 10 kg di peso corporeo** (es. 70 kg → 7 g) — dose calcolata sul peso attuale del paziente, non fissa | Metà prima dell'allenamento, metà dopo | — | — |
| EAA (essenziali) | 10 g | Prima/durante l'allenamento | — | — |
| Leucina | 2-3 g | Ai pasti principali | — | — |
| Pappa reale | 500mg-1g | Mattino a digiuno, a cicli | — | **Asma/allergia ai prodotti dell'alveare — rischio reazione allergica** |
| Beta-alanina | 3-5 g/die, anche frazionata | In qualsiasi momento, con costanza | — | (parestesia innocua alle dosi alte — va spiegata al paziente) |
| Acido folico | 400 mcg | In qualsiasi momento | Vitamina B12 | — |
| ~~Blu di metilene~~ | **TOLTO DAL CATALOGO** (decisione di Fabrizio, 5 ago 2026) — resta gestibile come nota libera sul paziente, dose e contesto decisi caso per caso. Motivo: unica voce con interazione seria nota (SSRI/serotoninergici) e uso specialistico; una casella spuntabile in un catalogo rapido è l'interfaccia sbagliata per un farmaco che va ragionato ogni volta. | | | |
| Fosfatidilcolina | 1-2 g | Ai pasti | — | — |
| Lecitina di soia | 5-10 g | Ai pasti | — | Allergia dichiarata alla soia (verificabile dal campo allergie) |
| Berberina | 500 mg | 30min prima dei pasti, fino a 2-3×/die | — | **Farmaci ipoglicemizzanti — rischio ipoglicemia, segnalare se paziente diabetico in terapia** |
| Vitamina C | 500 mg | Ai pasti | Ferro | — |
| Zinco | 15 mg | Pasto serale | — | Rame/ferro ad alte dosi nello stesso momento (competono per l'assorbimento) |
| Coenzima Q10 | 100 mg | 🔥 pasto più grasso | — | **Anticoagulanti (warfarin) — può ridurne l'efficacia, segnalare** |
| Vitamina B12 (metilcobalamina) | 1000 mcg | Mattino a stomaco vuoto | Acido folico | — |
| Collagene idrolizzato | 10 g | Mattino a stomaco vuoto | Vitamina C (cofattore di sintesi) | — |
| Melatonina | 0,5-1 mg | 30min prima di dormire | Magnesio | (dosi basse spesso più efficaci delle alte — non aumentare "a caso" se non funziona subito) |

**Legenda:** 🔥 = va nel pasto più grasso del giorno · 🍞 = va dopo il pasto più ricco di
carboidrati del giorno · **[F]** = dettata o corretta da Fabrizio.

Voci attive: **25**. Riviste da Fabrizio finora: **9** (le 3 dettate all'inizio + le 6
corrette il 5 ago). **Restano 16 voci mie ancora da controllare**, fra cui le 3 con
un'incompatibilità farmacologica in grassetto (K2 e CoQ10 con gli anticoagulanti,
Berberina con gli ipoglicemizzanti) e la Pappa reale con le allergie all'alveare.

**3. Migrazione dati pazienti esistenti** invariata rispetto alla bozza precedente:
mappa etichetta-vecchia → chiave-nuova, eseguita in lettura, nessuna voce persa (se
un'etichetta non trova posto nel nuovo catalogo resta come testo libero).

**4. IL TIMING INTELLIGENTE SUL "PASTO PIÙ GRASSO" — la parte nuova più interessante.**
Fabrizio ha chiesto se il generatore AI può assegnare da solo Omega-3/Vitamina D al
pasto più grasso della giornata, analizzando la struttura reale del piano (es. lunedì
pranzo con mozzarella è più grasso di lunedì cena con pollo → Omega-3 va a pranzo quel
giorno). **Risposta: sì, ma non deve farlo l'AI — deve farlo un calcolo, per lo stesso
motivo per cui P63b calcola la coerenza InBody con una sottrazione invece che con una
chiamata AI:** il generatore produce già un piano con grammi e alimenti per cella;
`calcolaMacrosPiano` dimostra che il motore per sommare i grassi di un pasto esiste già,
solo aggregato per giorno invece che per slot pasto. Basta una funzione nuova, pura e
testabile, che spezzi lo stesso calcolo per slot (`colazione`/`pranzo`/`cena`/...) invece
che per giorno, sullo STESSO piano già generato — zero chiamate AI aggiuntive, zero costo,
risultato deterministico e riproducibile.

**⚠️ LA SOGLIA A MAGGIORANZA È SUPERATA — decisa e annullata lo stesso giorno.** Il 5 ago
2026, dopo aver deciso "maggioranza vera invece dell'80%", Fabrizio ha chiarito cosa
intendeva davvero: *"se un paziente assume vit d tutti i giorni nutrigest lo deve
consigliare nel pasto della giornata con più grassi… che può essere variabile durante la
settimana in base al piano alimentare."* Cioè **l'assegnazione è GIORNO PER GIORNO**:
lunedì a pranzo se lunedì il pranzo è il pasto più grasso, martedì a cena se martedì lo è
la cena. Non si sceglie un unico pasto per tutto il piano.

**Con questa lettura il problema della soglia sparisce, non si risolve — non esisteva.**
La soglia serviva a decidere quale pasto vincesse *sull'intera settimana*: una domanda che
nasceva da un mio errore di comprensione, non dal problema reale. Ogni giorno ha la sua
risposta, calcolata sul piano di quel giorno, senza ambiguità da dichiarare. **Lezione da
non perdere: due decisioni (80% → maggioranza) sono state prese e committate su una
domanda che non andava posta.** Prima di far scegliere all'utente fra due varianti di una
regola, va verificato che la regola stessa sia quella che l'utente ha in testa — altrimenti
si raffina con precisione la risposta sbagliata. La maggioranza sopravvive solo come
eventuale frase di riepilogo a schermo ("di solito a pranzo"), mai come meccanismo.

**DUE REGOLE, NON UNA — la creatina ne ha aggiunta una seconda.** Correggendo il catalogo,
Fabrizio ha scritto che la creatina va *"dopo il pasto con più carboidrati della
giornata"*. È la stessa identica forma della regola dei grassi, con un'altra macro. Quindi
`regolaOrario` non è binario ma una piccola famiglia: `'fisso'` · `'pasto_piu_grasso'` (🔥
Omega-3, Vitamina D3, Vitamina K2, Coenzima Q10) · `'pasto_piu_carbo'` (🍞 Creatina).
**Costo aggiuntivo praticamente nullo:** la funzione che somma i grassi per slot pasto
somma già anche i carboidrati — cambia la chiave della macro su cui si cerca il massimo,
non il motore. Vale la pena scriverla generica fin da subito (`pastoMaxPerMacro(piano,
giorno, macro)`) invece di scriverne una per i grassi e poi doverla duplicare.

**Quando manca il piano.** Se il paziente non ha ancora un piano generato, non c'è niente
su cui calcolare: il campo resta sul testo generico del catalogo ("durante i pasti
principali"). Nota di collaudo, famiglia della regola 19: **una metà dei test deve
verificare che il suggerimento specifico NON compaia** quando non c'è un piano da leggere.

> ✅ **TAPPA 1 FATTA (5 ago 2026).** `pastoMaxPerMacro(piano, indiceGiorno, macro)` e
> `pastoMaxPerMacroTuttiIGiorni(piano, macro)` sono in codice, con 17 test (metà sul
> silenzio) e la suite a 551 verdi. La ponderata 35/25/15/10/8/7 è stata estratta da
> `calcolaMacrosPiano` in `_macrosCella` invece di essere duplicata (regola 15), con i
> valori di prima dell'estrazione pinnati in un test di regressione — `calcolaMacrosPiano`
> non ne aveva nessuno.
>
> ✅ **TAPPA 2 FATTA (5 ago 2026).** `CATALOGO_INTEGRATORI` (25 voci attive + Blu di
> metilene ritirato ma conservato) è l'unica fonte: `INTEGR_KEYS`, `INTEGR_LABELS` e il
> blocco integratori di `LIBRERIA_ROUTINE` sono derivati da lì, e la libreria della Routine
> passa da 12 a 25 voci. **Guasto da regola 21 intercettato prima di scriverlo:** gli
> integratori sono salvati per etichetta, il rinomino del catalogo avrebbe fatto risultare
> non spuntate le caselle dei pazienti storici e il primo salvataggio avrebbe cancellato il
> dato in silenzio. Rimedio: mappa `INTEGR_ALIAS` con tutte le etichette storiche dei due
> elenchi (refuso "bisgliccinato" compreso) e `chiaveIntegratore()` usata da
> `setIntegratori`/`setIntegraWant`. 30 test nuovi, suite a 581 verdi.
>
> ✅ **TAPPA 3 FATTA (5 ago 2026).** Le caselle della scheda Clinica non sono più markup
> scritto a mano: le genera `renderCaselleIntegratori(p)` dal catalogo (25 voci a schermo).
> Colori cambiati come chiesto: `var(--teal)` e `var(--blue)`, via il `#BA7517` che non era
> nemmeno una variabile CSS — con un test che vieta gli accent-color del semaforo su questa
> griglia. Pannello ⓘ per voce (dose, quando, alternative col motivo, sinergie coi nomi,
> avvertenze in evidenza, razionale), che resta aperto invece di essere un avviso a
> scomparsa. Blu di metilene: casella visibile solo sui pazienti che ce l'hanno, marcata
> "(ritirato)". 23 test nuovi, suite a 604 verdi.
>
> ✅ **TAPPA 4 FATTA (5 ago 2026) — P148 COMPLETA.** `pastoRif` accetta 'auto': non un pasto
> ma una regola, risolta ogni volta sul piano reale, giorno per giorno. La scelta manuale
> non viene mai sovrascritta. Nel PDF la risoluzione è applicata sia alla misura sia al
> disegno (sostituirla solo nel secondo avrebbe fatto disegnare una voce in un pasto di cui
> non era stato calcolato lo spazio). Dose BCAA calcolata sull'InBody più recente e mai
> congelata nella voce; senza referto resta la regola, senza numero inventato. Ponte
> Clinica→Routine come suggerimento cliccabile, che riconosce anche le voci salvate prima
> del catalogo risolvendole dal nome. 25 test nuovi, suite a 629 verdi.
>
> 📓 **STORICO — NON È LAVORO DA FARE. (verificato 10 ago 2026)** Questa è la checklist scritta
> *prima* del collaudo, e **il collaudo poi c'è stato**: la SCHEDA in fondo alla voce lo dichiara
> superato da Fabrizio il 5 agosto 2026, punto per punto, con gli stessi punti elencati qui.
> Conservata per memoria di cosa era stato chiesto di verificare. **Lo stato attuale della voce è
> nella SCHEDA in fondo.** *(Trovata il 10 agosto mentre si stava per rifare un collaudo già fatto:
> è lo stesso difetto di P124 a parti invertite — là la scheda diceva «da collaudare» e il corpo
> «superato», qui il corpo dice «da collaudare» e la scheda «superato». Vince sempre la scheda.)*
> ~~**DA COLLAUDARE A VIDEO**~~ → **SUPERATO IL 5/8/2026** *(testo originale, pre-collaudo)*: apertura scheda Clinica di un paziente storico
> (le spunte devono esserci tutte), colori e pannello ⓘ, aggiunta di Omega-3 o Vitamina D
> dalla Routine su un paziente con un piano generato (deve mostrare il pasto giorno per
> giorno), e un PDF con una voce in automatico.

**5. Il collegamento Clinica→Routine resta un suggerimento, non un automatismo** (invariato
dalla bozza precedente): "prende già"/"vorrebbe" è un fatto di anamnesi, la voce in
Routine è la prescrizione per il PDF — restano due scritture distinte, collegate da un
suggerimento cliccabile, mai una scrittura automatica silenziosa.

**6. TUTTO IL CATALOGO È UN DEFAULT SCAVALCABILE, sempre.** Parole di Fabrizio (5 ago
2026): *"tutti questi sono consigli che saranno scritti e visibili però poi ogni
nutrizionista manualmente sceglierà se cambiare i consigli oppure applicarli."* Vale anche
per le due regole automatiche del punto 4: il pasto calcolato si presenta **già compilato
ma modificabile**, e il valore scelto a mano non viene mai risovrascritto da un ricalcolo
successivo. Questo è anche il motivo per cui il catalogo può partire con delle bozze senza
essere pericoloso — ma NON è un motivo per saltare la revisione clinica: un default
sbagliato che nessuno corregge finisce comunque nel PDF del paziente, ed è precisamente il
modo in cui i valori FODMAP sbagliati sarebbero passati (regola 14).

---

**DOMANDE APERTE — stato al 5 ago 2026:**
1. ✅ **RISPOSTA (5 ago 2026): "le altre voci vanno bene".** Fabrizio ha rivisto il catalogo
   correggendone 6 voci e approvando le restanti. Il codice è sbloccato. *Storia della
   domanda, conservata perché il presupposto conta (regola 17):* Fabrizio ha rivisto 9 voci su 25
   (le 3 dettate all'inizio + 6 corrette il 5 ago: magnesio+potassio, magnesio, multi-
   vitaminico, creatina, BCAA, probiotico). **Restano 16 voci mie non ancora controllate**,
   fra cui le 3 con un'incompatibilità farmacologica in grassetto (**K2 + anticoagulanti,
   CoQ10 + anticoagulanti, Berberina + ipoglicemizzanti**) e la **Pappa reale + allergie
   all'alveare**. È contenuto clinico che finisce davanti a un paziente: non si scrive in
   codice finché Fabrizio non l'ha letto riga per riga. Il fatto che ciascuna voce sia
   scavalcabile a mano (punto 6) NON sostituisce questa revisione.
2. ✅ **RISPOSTA: Blu di metilene TOLTO dal catalogo** (vedi tabella sopra). Resta
   gestibile come nota libera sul paziente.
3. ⛔ **DOMANDA ANNULLATA — non andava posta.** La risposta data (maggioranza vera invece
   dell'80%) è stata superata poche ore dopo dal chiarimento di Fabrizio: l'assegnazione è
   giorno per giorno, quindi non c'è nessuna soglia da fissare. Vedi punto 4 per il
   ragionamento completo e la lezione.

**FOCUS COMPONENTI COINVOLTI:** Frontend (scheda Clinica + scheda Routine, tooltip ⓘ),
un nuovo motore puro (grassi per slot pasto, stesso stile di `calcolaMacrosPiano`), dati
paziente (`p.integratori`/`p.integraWant`/`p.routineGiornaliera` — nessuna migrazione a
tabella Supabase, restano nel blob paziente).
**SCHEDA:** Stato: ✅ **CHIUSA E COLLAUDATA 5 ago 2026** — tutte e 4 le tappe scritte, 95
test nuovi, suite da 534 a 629 verdi, **collaudo a video superato da Fabrizio**: spunte dei
pazienti storici intatte, colori e pannello ⓘ, suggerimento dalla Clinica, pasto automatico
giorno per giorno su un paziente con piano, scavalcamento manuale, PDF.
Catalogo approvato da Fabrizio lo stesso giorno. Tappa 1 motore `pastoMaxPerMacro` ·
tappa 2 catalogo unico `CATALOGO_INTEGRATORI` con mappa alias · tappa 3 scheda Clinica
generata dal catalogo, colori non-semaforo, pannello ⓘ · tappa 4 pasto automatico giorno
per giorno, dose per peso, ponte Clinica→Routine · Priorità: Media
· C: 4 | I: 4 | R: 2 · Modello: Opus (contenuto clinico + un motore di calcolo nuovo) ·
Autonomia: L0 sul catalogo (contenuto clinico), L1 sul resto.

### P74 — Estrazione entità dal blob + fine dei meta-record
**L'APPROCCIO ORIGINARIO:** (1) meta-record → tabella collections; (2) entità pesanti → tabelle/colonne tipizzate; (3) query mirate al posto del pull totale. Rischio alto, backup CSV.
**LA CRITICA DEL CTO:** piano giusto ma manca il gradino a costo zero (F5) e la disciplina di transizione: senza finestra di dual-write e senza P68/P69 fatti prima, la migrazione multi-dispositivo è roulette.
**LA SOLUZIONE OTTIMIZZATA:** fasi rinumerate: **(0.5)** proiezione lista pazienti via `select=id,updated_at,data->>nome,data->>cognome,...` — pull "shallow" per la lista, blob completo solo all'apertura scheda: taglia il payload dell'80% SENZA migrare nulla; **(1)** `collections` per i 4 meta-record (dual-read 1 sessione, poi cutover); **(2)** una entità per sessione (ordine: analisiSangue → inbody → note) in tabelle `{pazId, user_id, data jsonb}` con stessa RLS, dual-write finché il diff notturno è pulito; **(3)** FK reali → la cascata P64 passa al DB e il codice client si ritira. Ogni fase: backup + test P78 verdi prima/dopo. Definire ORA lo schema target su carta (mezza pagina nel Contesto) così P63/P25/P88 non inventano forme incompatibili.
**FOCUS COMPONENTI COINVOLTI:** Database (migrazioni), Frontend (sync/lettura), tutto dietro P68/P69/P78.
**SCHEDA:** Stato: **Fase 0.5 ✅ CHIUSA · Fase 1 ✅ CHIUSA (cutover 1d, commit `97acb03`, collaudato in produzione il 24 lug 2026 — sync bidirezionale, tombstone, 4 meta-record OK) · Fase 2 AVVIATA (24 lug 2026: doppia scrittura `analisi_sangue`, prima entità — tabella popolata e verificata in collaudo).** 1d: i 4 meta-record vivono SOLO in `collections` (scrittura primaria via `_collectionsUpsert`, lettura unica via `_collectionsFetch`, tombstone P64 inclusi); helper doppia lettura `_preferNuovo`/`_tsMs` rimossi; righe finte in `pazienti` non più lette/scritte — backup + eliminazione manuale dopo collaudo. Fase 2: tabella `analisi_sangue` (SQL a Fabrizio) + `_analisiSangueUpsert` ombra best-effort nei 2 push del blob paziente, zero cambi di lettura. Al cutover serve reload forzato su PC e iPhone. Dettagli e collaudo richiesto nel CHANGELOG (voce 24 lug). Prossimi gradini fase 2 (ognuno L0): diff blob↔tabella → doppia lettura → estrazione dal blob con segnale versione minima; poi entità inbody → note; fase 3 = FK reali. Storia fasi precedenti ↓. **Fase 0.5 (16 lug 2026, commit `6ec732e`)** — variante **B2 pull differenziale**, dettagli nel CHANGELOG. **Fase 1, sotto-passi 1a+1b+1c:** 1a — tabella `collections` creata su Supabase (`{key,user_id,data jsonb,updated_at}`, RLS row-owner identica alle altre 5 tabelle, verificata da Fabrizio) (16 lug 2026, notte); 1b — doppia scrittura attiva (`_collectionsUpsert`) su tutti i 5 punti che scrivono i 4 meta-record, gated sul successo della scrittura legacy, **nessun cambio di lettura** (16 lug 2026, notte). **1c ✅ FATTA e collaudata in produzione (17 lug 2026, commit `e88e0fb`):** doppia lettura sui 4 read-point (`pullConcetiSupabase`, `_pazFetchMeta`, `pullAlimentiCustomSupabase`, `pullModelliSupabase`) — si legge SIA `collections` SIA il legacy e si sceglie il nuovo solo se presente, valido e **non più vecchio** del legacy (guardia `updated_at` via helper `_preferNuovo`/`_collectionsFetch`/`_tsMs`); in ogni altro caso ricaduta automatica sul legacy → **non può mai servire un dato più vecchio di prima**. Prima del 1c: verifica manuale di Fabrizio nel Table Editor che tutte e 4 le righe (`meta_collections`, `__concetti_educativi`, `__alimenti_custom`, `__modelli_rotazione`) si popolassero con l'uso reale e con lo stesso `user_id` (RLS ok). `_tsMs` normalizza il timestamp Postgres a prova di Safari/iPhone (spazio o `T`, `+00`/`+00:00`/`Z`, microsecondi). Verifica: `node --check` ok + 7 test unitari sulla logica di scelta + collaudo in produzione (PC e iPhone) di Fabrizio. **Prossimo passo:** collaudo del cutover 1d su PC e iPhone (reload forzato + spot-check + elimina-paziente↔sync) e verifica che `analisi_sangue` si popoli; poi backup + eliminazione delle 4 righe finte da `pazienti` e diff blob↔tabella per il gradino successivo della fase 2 · Priorità: Media-Alta · C: 5 | I: 5 | R: 4 · Modello: Fable 5 / Opus / Sonnet (sessione con più cambi modello, vedi CHANGELOG) · Autonomia: **L0**.

---

## ⭐ FOCUS SPECIALE — P90: gestione degli alimenti che compongono ricette e pasti (riprogettazione da zero)

**L'APPROCCIO ORIGINARIO:** "card dedicata per alimento, rotellina per la grammatura, gestione alimenti marginali" (Roadmap Zero #5) — un restyling della cella.

**LA CRITICA DEL CTO (perché il restyling è la risposta sbagliata):** il progetto ha oggi **due editor diversi per lo stesso identico problema** — "una lista di {alimento, grammi} con feedback nutrizionale":
1. nel **piano**, le celle si aggiungono da un popup a 2 pannelli e le grammature si ritoccano cella per cella, senza vedere l'effetto sul totale del pasto mentre lo si fa;
2. nell'**editor ricetta**, gli ingredienti sono UNA TEXTAREA a testo libero ("Pasta 80g, Pomodoro 100g") ri-parsata a ogni input dal ricalcolo del BLOCCO 17 — che è ottimo come motore, ma il testo libero come *fonte di verità* significa: refusi che diventano "ingrediente non riconosciuto", nessuna manipolazione per-riga, nessun colore semaforo/allergene mentre scrivi, e il paradosso per cui il dato più strutturabile dell'app vive nel campo meno strutturato.
Una "rotellina" sopra questo stato delle cose lucida la maniglia di una porta che va sostituita. In più, la rotellina è un pattern scadente su touch (il 50% dell'uso dichiarato è iPhone) e non risolve né l'inserimento né il feedback.

**LA SOLUZIONE OTTIMIZZATA — un componente unico: `FoodRowEditor`.**
*Modello dati (minimo, additivo):* riga = `{ref, label, g}` dove `ref` è la chiave canonica (`trovaChiaveAlimento`) o `custom:<id>` o `null` (testo libero, marcato ⚠ non verificabile — la stessa semantica della copertura di P61: i due sistemi si parlano).

*Flusso di inserimento (fluidità):* un solo campo con **combobox type-ahead** sull'indice precomputato (NOMI_CANONICI + ALIMENTI + custom): 2 lettere → suggerimenti con emoji, categoria e kcal/100g; Enter aggiunge la riga con la **porzione di default per categoria** (pasta 80, olio 10, verdura 200 — mini-mappa `PORZIONI_DEFAULT`) e rimette il focus nel campo → inserire 6 ingredienti = 6 digitazioni brevi + 6 Enter, mai il mouse. Voce non trovata → ultima opzione della tendina: "➕ crea '<testo>' come alimento custom" (aggancio diretto a P82) oppure "usa come testo libero ⚠".

*Gestione quantità (senza rotellina):* per riga, **stepper ±** con incremento intelligente per categoria (±10g solidi, ±5g condimenti), pressione prolungata = accelerazione, tap sul numero = edit diretto; **chip di porzioni note** contestuali ("1 cucchiaio = 10g", "1 fetta = 25g", "1 vasetto = 125g") — un tap e la grammatura è quella. Su iPhone: riga alta 44px, stepper largo, combobox in bottom-sheet.

*Feedback immediato (il cuore):* ogni riga mostra kcal della riga ricalcolate live (motore BLOCCO 17, per-riga invece che re-parse totale: più preciso e più veloce) e un **pallino semaforo calcolato SUL PAZIENTE attivo** — verde/arancione/rosso, e **bordo rosso + icona se allergene**: l'errore clinico viene bloccato *mentre viene digitato*, non scoperto dal validatore a valle (P61 resta la rete; questo è il guard-rail). In testa al gruppo, una **barra di budget del pasto**: kcal e P/C/G correnti vs target dello slot (dalla distribuzione attiva via `getTargetAttivi` di P55 — riuso, non ricalcolo), con tinta neutra/ambra/rossa per sotto/vicino/oltre.

*Granularità senza peso:* progressive disclosure — la riga mostra solo `[nome] [g][±] [kcal] [•]`; un tap sull'espansore rivela P/C/G, alternative (aggancio futuro P33b) e nota. Niente tabelle dense di default.

*Dove vive (rollout in 3 tappe, stessa componente):*
1. **Editor ricetta** (perimetro chiuso, rischio minimo): le righe strutturate diventano la fonte di verità in `r.ingredienti[]`; la textarea resta come **import** (incolla testo → parser P33 → righe) e come **export** (`ingredientiToString()` rigenera la stringa `r.ing` che TUTTO il resto dell'app continua a leggere: prompt, PDF, scomposizione — **zero breakage per costruzione**, il campo legacy è derivato). Il ricalcolo macro smette di ri-parsare testo: somma le righe.
2. **Celle del pasto** nella griglia unificata (AI+manuale insieme, grazie al BLOCCO 16): la cella diventa una FoodRow; il popup "Aggiungi alimento" resta per la navigazione per categorie, la combobox per chi sa cosa vuole.
3. Riuso gratuito in: colazioni fisse (P19), revisione import (P37), anteprima lista spesa (P84).

*Edge case previsti:* alimenti con q>0 in pezzi (uova) → unità nella mappa porzioni; righe `ref:null` escluse dal totale con contatore visibile ("2 righe non conteggiate"); rename custom (P82) aggiorna `label` via `ref`.

**FOCUS COMPONENTI COINVOLTI:** Frontend (componente + 2 integrazioni); struttura dati additiva (`r.ingredienti[]`, `PORZIONI_DEFAULT`); zero AI; zero DB. Dipendenze: `getTargetAttivi` (P55, ✅ disponibile dal 9 lug 2026) per la barra budget; sinergie: P61, P82, P19, P37, P84.
**SCHEDA:** Stato: Da fare · Priorità: **Media-Alta** (promossa: è il gesto più frequente dell'app) · C: 4 | I: 5 | R: 3 (tappa 2 tocca la griglia) · Modello: Fable 5 (Ragionamento Attivo Alto) per componente e contratto dati; Sonnet (Media) per porzioni/chip/rifiniture · Autonomia: L1 sulla UI, **L0** su semaforo/allergeni e sul ponte `r.ing`↔`r.ingredienti`.

---

## ⭐ FOCUS SPECIALE — P108/P109/P110: sezione "Alimenti" — catalogo unico, import INRAN, scanner barcode

> **Aggiornamento 13 lug 2026 sera:** **BLOCCO COMPLETO** — P108 (fasi 0+1), P109 e ora anche **P110** (scanner barcode, commit `689cfd8`) tutte chiuse e confermate funzionanti in produzione da Fabrizio, incluso il test su Safari/iPhone (dettagli in CHANGELOG). Lo scope di P109 è stato ridotto in corso d'opera rispetto a quanto scritto sotto: non un import massivo delle tabelle CREA-INRAN, ma il riempimento mirato dei buchi nel catalogo che Fabrizio già usa (95 alimenti con categoria ma senza macros → 68 colmati, 27 restano vuoti perché sono spezie/esotici/composti non presenti nelle tabelle CREA classiche). La motivazione: un import massivo avrebbe imposto le scelte cliniche di Fabrizio ad altri nutrizionisti che in futuro useranno NutriGest come SaaS — meglio che il catalogo di base resti snello e ognuno lo ampli dalla sezione Alimenti (P108 fase 1) o dallo scanner (P110), entrambi ora in produzione.

**Origine:** conversazione 12 luglio 2026 con Fabrizio, nata da un fastidio concreto ("non voglio cambiare nomi/valori dentro il profilo paziente") e sfociata in una richiesta più ampia: una sezione dedicata a sinistra per gestire gli alimenti, dove ognuno amplia il proprio database — a mano, da tabelle INRAN ufficiali, o scansionando il codice a barre del prodotto (tipo Yuka).

**Rapporto con P82 (già chiusa):** P82 ha risolto la sicurezza del rename/delete degli `alimentiCustom` **senza id**, con `scanRiferimentiAlimento()` che scandisce piani/ricette/profili per NOME e chiede conferma. Funziona ed è in produzione — non va toccato. Questa voce non lo sostituisce: **coesiste**. Il motivo per introdurre ora un id stabile non è più "rendere sicuro il rename" (P82 lo ha già fatto per nome), ma uno nuovo, emerso proprio dalla richiesta dello scanner: **due prodotti diversi con lo stesso nome a schermo** (es. due yogurt di marche diverse, o due letture barcode con nome generico identico) devono poter convivere come schede distinte senza che l'una sovrascriva l'altra. Il nome da solo non basta più a distinguerli quando è una scansione automatica — senza un umano nel loop — a crearli.

**LA CRITICA DEL CTO — perché non è "solo" un nuovo pannello:** oggi un alimento vive spezzato in tre punti tenuti insieme dal nome (`ALIMENTI` = catalogo per categoria/grammatura, `CREA_ALIMENTI` = valori nutrizionali per 100g, `db.alimentiCustom` = solo metà di questo, iniettato in `CREA_ALIMENTI` ma **mai** nel catalogo `ALIMENTI`). Risultato verificato nel codice: un alimento custom oggi può avere le kcal ma non ha una casa nel picker a categorie usato da preferenze cibi e costruttore piani — l'inserimento è a metà. In più `getValoriCREA()` fa fallback silenzioso sui generici (`Verdura mista`, `Frutta mista`…) quando il nome non matcha: un errore di battitura o un nome AI non riconosciuto degrada i macros del piano **senza avviso**. Aggiungere solo il form manuale senza chiudere questa asimmetria significa costruire la sezione sopra la stessa crepa.

**LA SOLUZIONE OTTIMIZZATA — tre fasi, stesso impianto dati:**

~~**P108 (fasi 0+1)**~~ ✅ **CHIUSA PER INTERO** (fase 0: 13 lug 2026 mattina, commit `f574bb5`; fase 1: 13 lug 2026 sera, confermata in produzione) — record unico + sezione Alimenti. Dettaglio tecnico completo nel CHANGELOG; qui resta solo il contesto per P109/P110 sotto: la scheda alimento unificata `{id, nome, categoriaSem, categoriaFunz, gDefault, per100g, tags[], barcode?, fonte:'crea'|'custom'|'off', attivo}` con risoluzione per id O per nome è la fondazione su cui P110 (scanner barcode) si aggancerà, salvando nel medesimo form di P108 fase 1.

**P109 — import tabelle INRAN.** Caricamento CSV, mappa colonne → scheda unificata, id assegnato in bulk, anti-doppioni per nome, report di cosa è entrato/cosa mancava.

**P110 — scanner barcode via Open Food Facts.** Database aperto, gratuito, senza chiave API (`world.openfoodfacts.org/api/v2/product/{barcode}.json`). Flusso: inquadra barcode → fetch prodotto → precompila nome + valori/100g nel form di P108 → **l'utente conferma/corregge prima di salvare** (mai auto-salvataggio: i dati Open Food Facts sono crowdsourced, qualità variabile) → l'alimento salvato vive SOLO nel database di NutriGest da quel momento (Open Food Facts è un rubinetto una-tantum, non una dipendenza runtime — un piano già generato non deve mutare se Open Food Facts cambia o è irraggiungibile). Copre solo prodotti confezionati (per definizione, serve un barcode); pollo/mela/verdura restano da INRAN o manuali. Fotocamera nativa su Chrome/Android; Safari/Firefox richiedono una libreria di lettura barcode via CDN — verificare compatibilità e prestazioni su iPhone prima del rollout, dato che è la piattaforma dichiarata come maggioritaria (P90 lo nota per FoodRowEditor: stesso vincolo qui).

**Sinergia con P90 (non sovrapposizione):** P90 disegna come una riga-alimento entra in una ricetta/cella (`FoodRowEditor`, combobox type-ahead). P108-110 disegnano da dove viene il *catalogo* che quella combobox interroga. Sono la stessa lista di alimenti vista da due punti diversi: il catalogo (qui) e il punto di consumo (P90). Ordine naturale: se si fa anche P90, farlo dopo P108 fase 0, così l'indice precomputato di P90 (`NOMI_CANONICI + ALIMENTI + custom`) include già il record unificato invece di doverlo poi rifattorizzare.

**Punto di alto valore rimandabile (non in questa apertura):** vincolare il prompt del generatore AI a scegliere i nomi solo dal catalogo unificato — chiude il fallback silenzioso sui generici e rende i macros dei piani AI affidabili quanto quelli manuali. Dipende da P108 fatto, va in coda come voce propria quando il catalogo è stabile.

**FOCUS COMPONENTI COINVOLTI:** Frontend (nuova sezione + form + import + scanner), struttura dati (`ALIMENTI`+`CREA_ALIMENTI`+`alimentiCustom` → record unico, additivo, id calcolato per compatibilità), integrazione esterna (Open Food Facts, sola lettura, nessuna chiave). Zero AI in P108/P109; P110 non chiama l'AI di NutriGest, chiama Open Food Facts.
~~**SCHEDA P110:**~~ ✅ **CHIUSA 13 lug 2026** (commit `689cfd8`, confermata funzionante in produzione da Fabrizio, incluso su Safari/iPhone). Dettaglio tecnico completo nel CHANGELOG. Con questa si chiude per intero il blocco P108/P109/P110: nessuna voce residua aperta su questa sezione.

---

---

### P91 — Modalità 7 slot (vista per-pasto)
**L'APPROCCIO ORIGINARIO:** schermata unica con 7 slot per la colazione, estendibile agli altri pasti.
**LA CRITICA DEL CTO:** "schermata unica" = seconda UI da mantenere. È la stessa griglia, trasposta.
**LA SOLUZIONE OTTIMIZZATA:** toggle "per giorno / per pasto" sulla griglia esistente: la vista per-pasto è una slice `giorni×[pasto]` renderizzata dalle STESSE celle (`_renderCelleGriglia`); si aggiunge solo "applica a tutti i giorni" (copia struttura cella sui 7). Il drag tra giorni può arrivare dopo: la copia copre il 90% dell'uso.
**FOCUS COMPONENTI COINVOLTI:** Frontend (render alternativo + copia). Zero dati.
**SCHEDA:** Stato: Da fare · Priorità: Bassa · C: 3 | I: 3 | R: 2 · Modello: Sonnet (Media) · Autonomia: L1.

### P92 — Consigli condizionali nel PDF
**L'APPROCCIO ORIGINARIO:** suggerimenti pre-pranzo/anti-dolce con attivazione condizionale, toggle come i promemoria.
**LA CRITICA DEL CTO:** corretta; unico rischio è cablarli. 
**LA SOLUZIONE OTTIMIZZATA:** estendere la struttura pillole/promemoria esistente con `{id, testo, condizione?}`: i due consigli sono RIGHE DATI, il renderer non cambia. Contenuti approvati da Fabrizio (P73-compliant).
**COME È STATA REALIZZATA (implementazione effettiva, 14 lug 2026):** la richiesta reale, emersa in sessione, non era i due consigli pre-pranzo/anti-dolce del footer promemoria, ma il ridisegno della riga esistente "Prima/Durante/Dopo" (routine/integratori) stampata accanto al nome del pasto nel PDF — segnalata da Fabrizio come "orribile" con un'immagine. Tre problemi trovati nel rendering originale (`pastoBlocco`, blocco `routineDelPasto`): (1) la riga partiva schiacciata a destra del titolo pasto con poco spazio, causando a-capo a metà parola; (2) le emoji nei nomi routine (es. "Succo Verde 🟢") non sono gestite dal font Helvetica di jsPDF e producevano glifi illeggibili tipo "Ø=ßâ"; (3) spaziatura tra lettere anomala come artefatto di compressione del testo. Fix: le voci sono raggruppate per momento (prima/durante/dopo) in **pillole colorate** (verde chiaro/verde/ambra) accanto al titolo del pasto, con l'etichetta Prima/Durante/Dopo in **grassetto corsivo**; più voci nello stesso momento si uniscono in un'unica pillola con " + " (es. "Durante · Vitamina D3 2000 + Curcuma e pepe nero 1 cucchiaino"); il wrap va a capo con pillole intere mai spezzate; nuova funzione locale `stripEmojiPDF()` rimuove emoji/simboli dal testo stampato nel PDF (non tocca i dati salvati, né la funzione globale `safe()` usata altrove nel file). Verificato con PDF di prova reale (jsPDF) prima della consegna.
**FOCUS COMPONENTI COINVOLTI:** Frontend/PDF (rendering, no dati paziente).
**SCHEDA:** Stato: **Fatto** (14 lug 2026, commit `c352514`) · Priorità: Bassa · C: 1 | I: 2 | R: 1 · Modello: Sonnet (Bassa) · Autonomia: L1.

### P93 — Sabato sera / alcol
**L'APPROCCIO ORIGINARIO:** combinazioni (pizza+sushi), spostamento nel generatore, emoji, toggle bevuto, gestione alcolici.
**LA CRITICA DEL CTO:** cinque desideri, nessun modello. Il "toggle bevuto/non bevuto" poi è tracking del consumato: appartiene al diario (P85/P50), non al piano — metterlo qui crea un dato senza casa.
**LA SOLUZIONE OTTIMIZZATA:** modellare il **pasto libero** come config nelle regole: `{giorno, pasto, opzioni:[pizza|sushi|...], alcol:{tipo, unità}?}`; il generatore lo riceve come vincolo ("sabato cena: pasto libero — non generare"), il PDF lo stampa come blocco dedicato con le opzioni ed emoji. Il tracking del bevuto: fuori, annotato per P85.
**FOCUS COMPONENTI COINVOLTI:** Frontend (regole + PDF) + AI Layer (una riga di vincolo).
**COME È STATA REALIZZATA (implementazione effettiva, 17 lug 2026):** su scelta di Fabrizio (3 domande in chat): (1) più opzioni alternative, (2) alcol con menu preimpostato, (3) blocco PDF a riquadro colorato evidenziato. Modello dati additivo e retrocompatibile sull'oggetto paziente: `p.weekend` (stringa, invariata) resta l'opzione **principale** e continua a guidare stima kcal (`getKcalWeekend`), vincolo AI e spunti calendario — zero regressione sui consumer esistenti; si aggiungono `p.weekendAltre` (array di alternative concesse, checkbox nel form) e `p.weekendAlcol` (stringa da select: nessuno / 1 calice di vino / 1 birra / 1 drink). Nessuna proprietà custom su array salvati (regola 8 CLAUDE.md rispettata: sono campi dell'oggetto paziente). Due helper puri top-level: `getWeekendOpzioni(paziente)` (principale+alternative, dedup, ordine) e `isWeekendLiberoAttivo(paziente)` (regola `sabatolibero !== false`). **PDF:** nel loop giorni, se il giorno è sabato (non speciale) col libero attivo e la cena non ha contenuto reale, la cena viene sostituita da un pasto sintetico `{_cenaLibera:true, _wl:...}` che scorre nel normale motore di layout (compressione/espansione) via i branch dedicati in `measurePasto`/`drawPasto`; `drawCenaLibera` disegna il riquadro ambra (`roundedRect` 'FD') con titolo 🍔, elenco opzioni ("A scelta tra:" se >1) e riga alcol 🍷; altezza condivisa tra misura e disegno (`_cenaLiberaHeight`) per non sforare. Emoji `1f354`/`1f377` aggiunte al preload `cpSet`. **AI Layer:** la riga di vincolo del prompt ora elenca opzioni+alcol ("Sabato cena: PASTO LIBERO — … — non generare nulla"). **Verifica:** `node --check` ok; suite automatica 63/63 verde sul file modificato; PDF di prova reso con pdftoppm e controllato a video (multi-opzione+alcol / singola / vuoto). Nota: se il sabato ha una cena reale inserita a mano, il riquadro non compare (rispetta l'override); se la regola `sabatolibero` è disattivata, sparisce del tutto.
**FOCUS COMPONENTI COINVOLTI (effettivo):** Frontend (form paziente: chip alternative + select alcol; load/save) + PDF (blocco dedicato) + AI Layer (riga di vincolo arricchita).
**SCHEDA:** Stato: **Fatto** (17 lug 2026, commit 4d50d15) · Priorità: Bassa · C: 2 | I: 3 | R: 1 · Modello: Opus · Autonomia: L1.
**REDESIGN ESTETICO + AUTO-MONITORAGGIO (17 lug 2026, commit 7ddffdf):** su richiesta di Fabrizio, il primo blocco (riquadro ambra a elenco puntato) è stato rifatto. Nuovo obiettivo doppio: (1) estetica più curata; (2) il blocco diventa strumento di auto-monitoraggio su carta. Scelte confermate da Fabrizio via mockup renderizzati (regola di progetto "mock visivo prima di implementare"): layout **A2** = griglia a 2 colonne, ogni opzione in una pillola bianca con **emoji del cibo** (🍕 pizza, 🥪 panino, 🍣 sushi, 🐟 pesce, 🥩 carne, 🆓 libero) + **4 caselline** (le 4 settimane fino al controllo) allineate a destra, che il paziente spunta a mano sulla sua copia; riga alcol con le sue 4 caselline. Palette **verde acqua (teal)**, coordinata col colore primario dell'app (l'arancione iniziale è stato scartato da Fabrizio). Emoji cibo aggiunte al preload PDF. Funzioni PDF: `_WEEKEND_FOOD_CP` (mappa opzione→emoji), `_drawBoxes4`, `_cenaLiberaHeight`/`drawCenaLibera` riscritte. Verifica: node --check + suite 63/63 + render dal codice reale estratto (7 opzioni+alcol / poche opzioni senza alcol / con compressione). **La scelta di QUALI opzioni mostrare resta per-paziente** (checkbox `p.weekendAltre` nel form): chi non ama sushi/pizza semplicemente non le vede.
**PASSO 2 — PANNELLO APP "DIARIO SABATO" (Fatto 17 lug 2026, commit e981772 — anticipato rispetto alla stima "~2 settimane"):** versione app del tracciamento. Nuova scheda **"🍔 Sabato"** nella scheda paziente (accanto a InBody/TDEE), stessa disciplina di `p.inbody`: storico su `p.diarioSabato = [{data, scelta, alcol, nota, kcal}]`, mai proprietà custom su array (regola 8). L'app **pre-elenca i sabati** tra `p.inizioAlim` e `p.controlloData` (helper `_sabatiPeriodo`, UTC-safe); per ogni sabato Fabrizio sceglie l'opzione (dal set per-paziente `getWeekendOpzioni`) + alcol; le **kcal compaiono in automatico** dalla tabella `KCAL_WEEKEND` (helper `_kcalScelta`, riuso); nota facoltativa. Riquadro **recap per il controllo** (`_recapSabatoHtml`): N/tot registrati, scelte più frequenti, quante volte con alcol, media kcal. Salvataggio via `salvaDiarioSabato(data, campo, val)` → `_diarioSabatoRec` + `save(p.id)` (identico al pattern `salvaInbody`), con pulizia dei record rimasti vuoti e refresh mirato di recap+cella kcal (niente ridisegno completo). Funzioni nuove: `_sabatiPeriodo`, `_kcalScelta`, `_diarioSabatoRec`, `salvaDiarioSabato`, `_aggiornaRecapSabato`, `_recapSabatoHtml`, `renderPdSabato` + tab/pannello `pd-sabato`. Verifica: node --check + suite 63/63 + test JSDOM end-to-end (elenco sabati, salvataggio su db.pazienti, kcal auto, recap, cleanup). Coerente con la critica CTO originale: il dato del "consumato" vive ORA nel diario (`p.diarioSabato`), non nella struttura del piano; il PDF resta auto-monitoraggio su carta.
**FUTURO (con app paziente P50):** sarà il paziente stesso a confermare pasto per pasto (rispettato / più / meno) e a segnare il sabato dal proprio telefono, generando il report kcal settimanale. Il pannello attuale è la versione "manuale" (compilata da Fabrizio al controllo) di quella visione. Questa scheda è di fatto la prima fetta concreta di **P85 (diario paziente)**.
**ESTENSIONE "CIBO" — RESOCONTO MENSILE DI ADERENZA AGGANCIATO ALL'AI (Fatto 17 lug 2026, commit 28675c3):** su richiesta di Fabrizio ("questa nuova sezione che ora si chiama cibo può diventare la sezione in cui quando il paziente torna al controllo dopo un mese mi riferisce nel dettaglio come è andata... e su questo si baserà anche l'interpretazione del controllo"), la scheda "🍔 Sabato" è stata ampliata e rinominata **"🍽️ Cibo"**, diventando il contenitore sia del resoconto mensile completo sia del diario sabato esistente (ora sotto-sezione, logica invariata, estratta in `_htmlDiarioSabato`). Scelte confermate via 3 domande in chat: (1) resoconto strutturato per pasto/abitudine (non testo libero unico), (2) ampliare la scheda esistente invece di crearne una nuova, (3) il resoconto deve entrare nell'analisi AI "Cosa proporre" del controllo. Modello dati additivo: `p.aderenza = [{id, data, voci:{chiave:{s,n}}, generale}]`, array di resoconti (uno per controllo/mese), il più recente per data è quello "corrente" mostrato in editing; nessuna proprietà custom su array (regola 8). 7 voci fisse (`VOCI_ADERENZA`): colazione, spuntino mattina, pranzo, merenda, cena, pre-nanna, sabato sera libero; per ciascuna Fabrizio seleziona uno stato (`STATI_ADERENZA`: Rispettato / Più del previsto / Meno del previsto / Altro-fuori piano) + nota libera facoltativa, più un campo note generali sul mese. Funzioni nuove: `_aderenzaCorrente` (get-or-create ultimo resoconto), `nuovoResocontoAderenza`/`delResocontoAderenza` (crea/elimina con conferma), `salvaAderenza` (salvataggio per voce/generale/data, refresh mirato recap), `_recapAderenzaHtml` (riquadro "N/7 voci compilate · N rispettate"), `_htmlAderenzaMese` (form + storico resoconti precedenti con ✕), `renderPdCibo` (compone form aderenza + separatore + diario sabato nello stesso pannello `pd-cibo`). **Aggancio AI (il punto centrale della richiesta):** nuova funzione `aderenzaSintesiTesto(p)` compone un testo unico che riassume il resoconto corrente (stato+note per voce, note generali) e il riepilogo del diario sabato (frequenza scelte, quante volte con alcol); questo testo viene iniettato in coda a `costruisciContestoPaziente(p)` — la funzione che costruisce il contesto inviato all'AI per generare "💡 Cosa proporre" e il percorso 5-7 mesi — con un'istruzione esplicita ("Usa questa aderenza per interpretare i risultati... e calibrare Cosa proporre"). Da questo commit in poi, ogni analisi AI del controllo tiene conto di ciò che il paziente ha riferito a voce, non solo dei numeri clinici (peso, InBody, esami). **Verifica:** node --check ok; suite 63/63 verde; test JSDOM end-to-end che conferma la stringa di contesto AI contiene letteralmente "ADERENZA RIFERITA DAL PAZIENTE" più le note digitate e il riepilogo sabato.
**SCHEDA P93 aggiornata:** Stato **Fatto** (v1 4d50d15 · redesign 7ddffdf · passo 2 e981772 · estensione Cibo/aderenza+AI 28675c3) — chiusa completamente: PDF, pannello app diario sabato, resoconto mensile agganciato all'AI.

### P94 — Giornate speciali
**L'APPROCCIO ORIGINARIO:** giornata extra (Natale, Pasqua, Viaggio) accodata dopo l'ultimo giorno, con regole proprie.
**LA CRITICA DEL CTO:** ok, ma "regole proprie" senza P3 = altro sistema di regole ad hoc. E c'è un edge ignorato: cosa ne fa il validatore/lista spesa/kcal medie di un giorno "speciale"?
**COME È STATA REALIZZATA (implementazione effettiva, 14 lug 2026):** la richiesta reale di Fabrizio era più semplice del previsto — il giorno speciale è un giorno IDENTICO agli altri (stessa struttura pasti/celle), l'unica differenza è l'etichetta a tema. Questo ha eliminato la dipendenza da P3: nessun preset dietetico dedicato, nessuna regola propria. Essendo un giorno vero nell'array del piano, entra automaticamente in medie kcal, lista spesa, validatore P61 e PDF — zero codice aggiuntivo su quei fronti.
Implementazione in 2 fasi:
- **Fase 1 (giorno vuoto):** bottoni-toggle preimpostati (🎄 Natale · 🏆 Giorno gara · 🚗 Viaggio in macchina · ✈️ Viaggio in aereo) sia nell'editor manuale sia nel Generatore AI (footer, riuso `window._pianoCorrente`). Accendere un bottone aggiunge un giorno vuoto in fondo al piano (`speciale:true`, `temaKey`); spegnerlo lo rimuove. Le giornate speciali restano SEMPRE ultime: il pulsante "+ aggiungi giorno" (`_ngCambiaNumeroGiorni`) inserisce i nuovi giorni normali PRIMA di eventuali speciali già presenti (`_ngIndiceInizioSpeciali`).
- **Fase 2 (generazione AI contestuale):** quando il giorno visualizzato è speciale, un pannello dedicato (campi guidati per tema — es. orario gara, orario volo — + note libere) permette di generare SOLO quel giorno con l'AI (`_generaGiornoSpecialeAI`), riusando l'intera pipeline esistente (`costruisciPrompt`, `_pianoToolSchema(1)`, `_pianoMaxTokens(1)`, `aiCall`, `_estraiPianoDaRisposta`, `espandiPiano`) con un'istruzione finale che vincola l'output a 1 giorno adattato al contesto, rispettando comunque kcal/macro/allergie del paziente. Costo stimato ~3-5 centesimi $ a chiamata (Sonnet, ~6-8K input + ~1.5K output) — trascurabile, verificato prima di procedere.
**FOCUS COMPONENTI COINVOLTI:** Frontend (editor manuale + Generatore AI, footer condivisi) + AI Layer (chiamata dedicata single-day). Nessuna dipendenza da P3.
**SCHEDA:** Stato: **Fatto** (14 lug 2026, commit 997d0ce → ca4137a) · Priorità: Bassa · C: 2 | I: 2 | R: 1 · Modello: Sonnet (Media) per fase 1, Opus (Alto)+Thinking per fase 2 · Autonomia: L1.
**BUG TROVATO E CORRETTO (14 lug 2026, commit 7aa3eb6):** i bottoni-toggle della Fase 1 erano stati scritti dentro `_renderGiornoAttivo`, funzione annidata in `_aggiornaPianoBox` — ma quel ramo di codice è raggiungibile solo nella vista legacy (`piano-piano-box` senza editor manuale né Generatore a pillole). Il Generatore AI a pillole (il percorso realmente usato in produzione, identificato da `#piano-select-paz`) chiama invece `_renderGiornoGen` e fa `return` prima di arrivarci: i bottoni non comparivano mai lì. Fix: aggiunto lo stesso blocco bottoni dentro `_renderGiornoGen`, subito dopo `_appendBtnConcetti`, con refresh via `_aggiornaPianoBox`.
**COLLAUDO FASE 2: SUPERATO il 12 agosto 2026** (Fabrizio, sull'app in produzione, commit `ecdad4b`). Paziente reale, tema «Giorno gara», contesto compilato (orario 18:00, «12 km corsa», note «ricarica di carboidrati a colazione e a pranzo, cena leggera proteica»). Esiti: **1 solo giorno generato**, etichetta a tema conservata, giorno rimasto in coda al piano; **kcal 2758 contro un target di 2695 — +63 kcal, +2%**; **validatore clinico: «Nessuna violazione rilevata»** (203/248 elementi verificati). *I 45 «non verificabili» NON sono un difetto*: sono righe-ricetta senza grammature estraibili, che il validatore dichiara di non saper controllare invece di far finta — è la proprietà per cui è stato scritto così. Anche la **fase 1 dal Generatore a pillole** è confermata: i bottoni-toggle e il pannello contesto (P94b, `20b019d`) compaiono e funzionano.
**IL COLLAUDO HA PRODOTTO UNA VOCE NUOVA → P159**: il pulsante «Vai →» del pannello validatore sembrava non fare niente. Non era rotto — cambiava il giorno senza portarci lo sguardo. Dettagli nella sua scheda.

### P95 — Nomi dei giorni configurabili
**L'APPROCCIO ORIGINARIO:** opzione Lun-Dom / Giorno 1-N / Giorno A-B; prima verificare lo stato attuale.
**LA CRITICA DEL CTO:** giusta la verifica; il rischio tecnico è che i nomi giorno siano CHIAVI (oggetti indicizzati per 'Lunedì') e non etichette — nel qual caso "rinominare" = migrazione, non opzione.
**LA SOLUZIONE OTTIMIZZATA:** verifica in 10 min (come indicizza `_ngCreaPianoManuale`/il piano AI); se chiavi: introdurre `giorno.label` separata dalla chiave (additivo) e far leggere SOLO la label a UI/PDF. L'opzione diventa banale e P33c la eredita gratis.
**COME È STATA REALIZZATA (implementazione effettiva, 14 lug 2026):** la verifica ha confermato che i giorni NON sono chiavi ma un array di oggetti (`{giorno:'Lunedì', pasti:{...}}`) — quindi nessuna migrazione necessaria, rischio R:2 escluso. Il nome del giorno però svolge tre ruoli sovrapposti nel codice: (1) chiave di lookup per `_trovaPasto`/`ngAggiungiSpuntinoVuoto`/`apriPannelloRicette`, (2) rilevamento semantico (weekend via `.includes('sab')`, ciclizzazione via regex `ON|OFF`), (3) etichetta mostrata a schermo/PDF. Fabrizio ha chiesto solo il punto (3): scelta finale ridotta a "Giorno 1" / "Giorno A" oltre al nome-settimana esistente, senza toccare la stringa interna — così i punti (1) e (2) restano intatti e il rischio scende a R:1.
Implementazione: funzioni condivise `_ngEtichettaGiorno`/`_ngEtichettaGiornoBreve`/`_ngModalitaNomeGiorno` calcolano l'etichetta di visualizzazione (Settimana/Numero/Lettera) a partire dalla stringa interna invariata; i giorni speciali (P94) mantengono sempre il loro titolo a tema in ogni modalità; il suffisso ON/OFF della ciclizzazione resta visibile. La modalità scelta si salva su `piano[0]._modoNomeGiorno` (campo di un oggetto normale, sopravvive al salvataggio su Supabase — non una proprietà custom sull'array, che JSON.stringify ignorerebbe). Selettore **Sett · 1 · A** posizionato nella riga delle linguette giorno, prima del primo tab (spostato lì su richiesta esplicita di Fabrizio, dopo un primo tentativo nell'intestazione verde). Applicato a: intestazione editor, linguette (abbreviate G1/GA per spazio), PDF paziente.
**FOCUS COMPONENTI COINVOLTI:** Frontend (editor manuale — Generatore AI a pillole — PDF). Nessuna dipendenza da P3/P33c toccata in questa fase (restano libere di ereditare la label in futuro).
**SCHEDA:** Stato: **Fatto** (14 lug 2026, commit ba5199f → 3f69f08) · Priorità: Bassa · C: 1 | I: 2 | R: 1 · Modello: Sonnet (Media) · Autonomia: L1.

### P96 — Estetica tag WE nel PDF
**L'APPROCCIO ORIGINARIO:** rivedere l'estetica del tag weekend; verificare prima.
**LA CRITICA DEL CTO:** voce-fossile di Roadmap Zero: probabile che i lavori PDF di giugno l'abbiano già assorbita.
**LA SOLUZIONE OTTIMIZZATA:** 5 minuti: generare un PDF con weekend attivo e guardare. Se ok → chiudere senza codice; se no → è un pomeriggio dentro un'altra sessione PDF.
**ESITO VERIFICA (17 lug 2026):** ipotesi del CTO confermata — il tag "WE" **non esiste più** nel motore PDF: nessuna occorrenza in tutto il codice di generazione, i lavori PDF di giugno (P72/P60/P92) l'avevano già assorbito. Nessuna estetica da correggere. La verifica ha però fatto emergere che il sabato sera libero non veniva stampato affatto nel PDF (slot cena vuoto → `measurePasto` restituisce 0 → non disegnato): buco chiuso contestualmente da P93, che ora stampa il blocco dedicato. Chiusa senza codice proprio (il valore aggiunto è confluito in P93).
**SCHEDA:** Stato: **Fatto/Verificata** (17 lug 2026, nessun codice proprio — assorbita da P93, commit 4d50d15) · Priorità: Bassa · C: 1 | I: 1 | R: 1 · Modello: — · Autonomia: L1.

### P97 — Stile "carta" nel PDF
**L'APPROCCIO ORIGINARIO:** sfondo/texture carta importabile per look editoriale.
**LA CRITICA DEL CTO:** un'immagine full-page per pagina = PDF che passa da ~200KB a molti MB (WhatsApp li comprime male, la stampa li sbiadisce) e testo meno leggibile. Costo alto, valore estetico discutibile.
**LA SOLUZIONE OTTIMIZZATA:** ottenere il "calore" con mezzi vettoriali: tinta di fondo crema (`setFillColor` full-page, +0KB), cornice/filetti, eventuale pattern leggerissimo SOLO in copertina. Texture raster: solo se dopo il mock Fabrizio insiste, e allora una sola immagine riusata e compressa. Test stampa B/N obbligatorio.
**SCHEDA:** Stato: Da fare (mock prima) · Priorità: Bassa · C: 2 | I: 2 | R: 2 (peso/leggibilità) · Modello: Sonnet (Media), mock visivo prima di implementare (regola di progetto) · Autonomia: L2.

### P98 — Concetti: estetica PDF, formattazione, foto
**L'APPROCCIO ORIGINARIO:** migliorare layout PDF; valutare barra grassetto/corsivo; card foto (richiede campo immagine).
**LA CRITICA DEL CTO:** tre voci con tre nature diverse incollate. La barra "stile Word" con contentEditable è un pozzo di sanitizzazione (che P70 dovrà poi bonificare); le foto base64 nel blob sono il modo più rapido di far esplodere localStorage (vedi P71-G1).
**LA SOLUZIONE OTTIMIZZATA:** (a) layout PDF: sì, un pomeriggio; (b) formattazione: markdown-lite (**grassetto**, *corsivo*, elenchi) con 3 bottoni che inseriscono i marcatori — niente contentEditable, sanitizzazione banale, il PDF li interpreta; (c) foto: SOLO dopo P74/decisione storage (Supabase Storage, mai base64 nel blob) — congelata con motivazione scritta.
**SCHEDA:** Stato: Da fare (a+b); foto congelata · Priorità: Bassa · C: 2 | I: 2 | R: 1 (a+b) · Modello: Sonnet (Media) · Autonomia: L1.

### P99 — Grafici InBody (dimensioni/uniformità)
**L'APPROCCIO ORIGINARIO:** grafici più compatti su desktop, uniformi su mobile; servono screenshot.
**LA CRITICA DEL CTO:** senza gli screenshot è un desiderio, non un task. E "uniformare" spesso significa solo: stesse opzioni Chart.js condivise invece di 4 config copiate.
**COM'È ANDATA DAVVERO:** arrivati gli screenshot, il problema non era il layout. Due dei tre grafici erano **sbagliati nel merito**: l'asse del tempo posizionava le misurazioni per indice invece che per data (80 giorni e 1 giorno larghi uguale), e la composizione a barre impilava grasso + muscolo + acqua contando l'acqua due volte (barre da ~100 kg per un paziente di 79). In più «Ultimo: −4,9 kg/sett» era un artefatto dell'ultimo periodo di 1 giorno, visibile al paziente. Non era una mezza sessione di CSS.
**COSA È STATO FATTO (28 lug 2026):** motore SVG proprio per G1/G3a/G3b/G4 (asse del tempo reale, barre larghe quanto la durata del periodo, nastri, mappa a quadranti — forme fuori portata di Chart.js); Chart.js resta solo per l'adiposità centrale. Soglia di 21 giorni sotto la quale il ritmo settimanale non si calcola. Composizione a barre che somma esattamente al peso, con l'idratazione come striscia a parte. Layout `.ib-g2col`: 6 riquadri su 2 colonne da PC, 1 colonna su telefono (vista iPhone invariata nella struttura). Massa grassa spostata su terracotta `#DD5A33` per superare la soglia di distinguibilità nel daltonismo rosso-verde. Racconto completo e lezioni nel CHANGELOG (28 lug 2026 h).
**RIFINITURE DOPO IL COLLAUDO (stesso giorno, commit successivo):** ordine dei riquadri scambiato fra composizione e adiposità (e reso dichiarativo in `_cOrdine`); numeri della card andamento riportati alla taglia delle altre tessere; **tetto di 52 settimane sulla proiezione all'obiettivo** (con peso quasi fermo usciva «circa 150 settimane», stessa famiglia del «−4,9 kg/sett»); etichette delle date sotto le barre del Ritmo uniformate alla sola data di fine.
**SCHEDA:** Stato: **CHIUSA** ✅ 28 lug 2026 · Test 410/410 · Priorità: — · Modello: Fable (Alto) · Autonomia: L1.
**STRASCICHI APERTI:** (a) «Adiposità centrale» ha ancora **due assi verticali** (0,85–0,93 a sinistra, lv.3–lv.5 a destra): due scale sullo stesso disegno fanno sembrare correlate due curve che non lo sono → nuova voce **P131**; (b) la fascia di ritmo consigliato (`_IB_RITMO_OK`) è fissa e andrebbe calcolata sul paziente → **P132**.

### P131 — Adiposità centrale: scale arbitrarie e soglie senza fonte
**IL PROBLEMA:** il grafico sovrapponeva due assi verticali con estremi scelti a mano (0,85–0,93 e lv.3–lv.5): un calo di 0,7 livelli di viscerale sembrava un crollo, e il punto d'incrocio tra le due curve — che dipende solo da dove cadono gli estremi — sembrava significare qualcosa.
**LA SCOPERTA PIÙ IMPORTANTE (di Fabrizio):** le soglie del viscerale `<10 / 10–14 / ≥15` erano **in produzione senza nessuna fonte**, mentre il suo InBody dichiara **1–9**. Erano lì da prima di P99 e sono state ricopiate nei grafici nuovi senza chiedersi da dove venissero — regola 14 violata da chi l'aveva appena scritta.
**COSA È STATO FATTO (28 lug 2026):** Fabrizio ha scelto di **tenere un grafico solo** con i due assi (le proposte di separarlo in due pannelli o di spostare il viscerale in una striscia sono state scartate). Quindi: (a) soglie in `_IB_RIF` **con la fonte accanto al valore, e la fonte scritta a schermo** — viscerale 1–9 riferimento InBody, cintura/fianchi 0,80–0,90 uomo / 0,75–0,85 donna criterio OMS, entrambi i limiti mostrati; (b) **scale che si adattano al paziente** (`_ibFinestra`), perché una scala fissa 0–20 rende invisibile mezzo livello su un magro; (c) i due contrappesi che rendono onesto lo zoom: **righello clinico completo di fianco** con la finestra evidenziata, e **variazione scritta in numeri** a fine curva; (d) numeri degli assi colorati come le rispettive linee. Con questo la scheda InBody **non usa più Chart.js**.
**RESTA VERO:** due righelli restano due, quindi l'incrocio tra le curve continua a non significare niente. Se in visita capita di leggerci una relazione, è il segnale per separarle.
**SCHEDA:** Stato: **CHIUSA** ✅ 28 lug 2026 · Test 410/410 · Modello: Fable (Alto) · Autonomia: L1.

### P133 — Intervalli di riferimento dal referto InBody + grafico a tre asticelle
**DA DOVE NASCE:** Fabrizio usa in visita il grafico InBody "Analisi Muscolo-Grasso" (tre asticelle peso / muscolo / grasso con zone Sotto-Normale-Sopra) e ci spiega le forme: **a C** (peso e grasso alti, muscolo basso), **a D** (poco peso, tanto muscolo, poco grasso), oppure le tre asticelle **equivalenti**. Vuole qualcosa di simile in NutriGest.
**PERCHÉ NON SI PUÒ COPIARE, E NON È (SOLO) UNA QUESTIONE DI DIRITTI:** l'idea e la lettura clinica non sono proteggibili, la loro grafica sì — quindi una versione nostra si può fare. Ma **le asticelle InBody sono in percentuale rispetto a un valore "standard" calcolato da una formula loro che non abbiamo**: ricostruire quella scala vorrebbe dire inventarsi il denominatore, cioè rifare l'errore del livello 15.
**LA SOLUZIONE:** il referto **stampa già l'intervallo di riferimento** accanto a ogni misura (`Peso 109,8 ( 52,8~71,4 )`). NutriGest ha già questa disciplina per il sangue ("sul referto del paziente fa sempre fede il range del laboratorio"): va estesa all'InBody. **Tappa 1** — il prompt di estrazione (`loadInbodyPDF`) cattura gli intervalli e li salva accanto ai valori. **Tappa 2** — il grafico a tre asticelle con le fasce di riferimento **allineate in verticale** (è ciò che fa emergere la forma) e il **riconoscimento automatico della forma** con la frase che Fabrizio direbbe a voce: è la parte che lo rende nostro e non loro. Prototipo grafico già fatto e approvato.
**COSA È STATO FATTO (28 lug 2026):** entrambe le tappe. **Tappa 1** — il prompt di `loadInbodyPDF` chiede anche gli intervalli stampati tra parentesi (l'esempio nel prompt viene da un referto reale InBody120); `_ibPuliRiferimenti` scarta un intervallo malformato invece di aggiustarlo; gli intervalli viaggiano in `window._ibRifImport` (azzerato da `openInbody`) e finiscono in `ib.rif`. **Tappa 2** — `_ibGrForme`: fasce di riferimento allineate in verticale e **riconoscimento automatico della forma** con la frase clinica (`_ibFormaDi`). Il grafico non compare se il referto non stampa gli intervalli.
**SCHEDA:** Stato: **CHIUSA** ✅ collaudata da Fabrizio il 29 lug 2026 sul primo import reale: gli intervalli arrivano dal referto, la card "Peso · Muscolo · Grasso" compare e la forma (a C) viene riconosciuta. · Test 410/410.

### P134 — Scheda InBody: filtri di periodo e lettura dei valori su telefono
**IL PROBLEMA:** Fabrizio ha pazienti da 4 e da 25 misurazioni, e cresceranno. Con 25 referti Ritmo e Mappa della qualità diventano illeggibili (già mitigati con lo scorrimento laterale, 28 lug). E **su iPhone i valori dei grafici non si vedono affatto**: su PC li dà il passaggio del mouse, sul telefono non c'è equivalente.
**LA SOLUZIONE:** (a) riga di pulsanti **6 mesi · 1 anno · 2 anni · Tutto** sopra la scheda, che filtra tutti i grafici insieme, default "Tutto", con scritto a schermo quante misurazioni si stanno vedendo su quante — mai troncare in silenzio; (b) **tocco / pressione prolungata per leggere i valori** su tutti i grafici, equivalente mobile del passaggio del mouse. Scartato invece il "tenere premuto per far comparire periodi nascosti": è un gesto che non si scopre e su PC non esiste.
**COSA È STATO FATTO (29 lug 2026):** implementate entrambe le parti; **la parte (a) è stata poi RIMOSSA su richiesta di Fabrizio** (vedi sotto). Resta in vigore solo il tocco.
**(a) Il filtro.** `_ibFiltraPeriodo` taglia a partire dall'**ultima misurazione**, non da oggi: chi non viene da un anno vedrebbe altrimenti "6 mesi" vuoto. In `renderPdInbody` l'archivio completo (`sortedTutte`) e la finestra scelta (`sorted`) sono due variabili distinte: i grafici usano la finestra, **la tabella in fondo e i conteggi usano sempre l'archivio**, così l'etichetta "Tutte le misurazioni (N)" non diventa una bugia. La barra compare solo da 4 misurazioni in su; un pulsante che lascerebbe meno di 2 misurazioni è **disattivato** e dice perché; cambiando paziente si riparte da "Tutto". Sotto i pulsanti c'è sempre scritto quante se ne vedono su quante, con la frase "le altre restano a un clic, non sono cancellate": il filtro non deve mai far pensare a una perdita di dati.
**(b) Il tocco.** Un `pointerdown` che ignora `pointerType==='mouse'` (il mouse continua ad avere il passaggio) e riusa **la stessa etichetta e gli stessi bersagli invisibili** del desktop — nessun testo scritto due volte, nessuna soglia di pressione da indovinare. L'etichetta esce **sopra il dito**, che altrimenti coprirebbe ciò che si è appena toccati, e si chiude toccando fuori, allo scorrimento o dopo 5 secondi.
**TRE COLLISIONI DI TESTO TROVATE GUARDANDO IL RENDER A 430px** (nessun test le vedeva): didascalia della mappa qualità sopra il titolo dell'asse → va a capo; "NELLA NORMA" più larga della sua fascia → "NORMA" quando è stretto; fonti dell'adiposità centrale tagliate dal bordo → due righe.
**LA PARTE (a) È STATA TOLTA (29 lug 2026, stessa giornata).** Fabrizio, vedendola in uso: *"non mi piace questa modifica che hai fatto con i 3 filtri, voglio tornare come era prima"*. La riga di pulsanti, il CSS e la separazione archivio/finestra sono stati rimossi: la scheda torna a mostrare sempre tutte le misurazioni. **Da ricordare se l'idea dovesse tornare:** il problema di partenza (25 referti illeggibili) resta risolto dallo scorrimento laterale delle card, non dal filtro; e la ragione per cui il filtro dava fastidio è che si aggiungeva un comando in cima alla scheda per un problema che in visita non si sente. Non è un fallimento tecnico: è che la scheda si guarda tutta intera.
**SCHEDA:** Stato: **CHIUSA** ✅ 29 lug 2026 — solo la parte (b), il tocco · Test 410/410 · Modello: Sonnet (Media) · Autonomia: L1.

### P138 — Scheda InBody: pulizia estetica e armonia fra i riquadri (CHIUSA)
**DA DOVE NASCE:** Fabrizio, dopo P137: "ci sono altre cose che voglio migliorare per rendere la sezione InBody più pulita esteticamente… **regola di base è che ci deve essere armonia di grandezza tra i grafici**". Otto richieste puntuali, tutte accolte.
**COSA È STATO FATTO (29 lug 2026):**
- **Peso casalingo e Memoria paziente affiancati in cima** (una colonna sotto i 900px). Prendevano una riga intera ciascuno: due fasce larghe quanto lo schermo prima ancora del primo grafico. Nella Memoria i delta scendono a una riga di testo piccolo — lì quello che serve è il pulsante dell'ascolto.
- **Via la fascia verde "Dal … ad oggi"**: gli stessi tre numeri stanno già nelle tessere di Composizione nel tempo.
- **Via SETTE didascalie** sotto i grafici (tempo, barre, ritmo, qualità, adiposità, peso·muscolo·grasso) e la riga "Media reale…" dal piede del Ritmo. La data di partenza di Composizione nel tempo passa nella testata del riquadro (`.ib-hd-sub`), come la fonte delle fasce in Peso·Muscolo·Grasso.
- **Analisi segmentale a metà riga** (non più a riga intera) con accanto la tendina "Tutte le misurazioni". La tendina resta a metà anche da aperta — scelta di Fabrizio — e scorre di lato; si allarga solo quando i grafici sono in numero pari e resterebbe da sola.
- **Armonia:** le altezze dei grafici stavano fra 234 e 360 px, ora tutti sui 300 (tempo 262→300, qualità max 360→320, barre 340→320, ritmo 306→290 senza il piede, forme 234→286). `.ib-g2col` passa a `align-items:stretch`: due riquadri accanto finiscono alla stessa altezza.
**DUE COSE SALVATE, PERCHÉ NON ERANO DIDASCALIE MA INFORMAZIONE:** nella riga tolta dal Ritmo c'era **`muscolo −0,01 kg/sett`**, che non stava scritto da nessun'altra parte → è salito in testata accanto a "Media grasso". Il **tratteggio** delle barre (periodo sotto le 3 settimane) non aveva più chi lo spiegasse → è diventato un quadratino nella legenda in alto. E la **fonte delle fasce** di Peso·Muscolo·Grasso (regola 14) è passata nella testata invece di sparire.
**COSA SI PERDE, DICHIARATO:** nella Mappa della qualità i pallini restano numerati ma l'elenco `1 22 ago→3 set · …` non c'è più: la data del periodo si legge solo col passaggio del mouse o col tocco. Fabrizio ha scelto così sapendolo.
**SCHEDA:** Stato: **CHIUSA** ✅ 29 lug 2026 · Test 410/410 · Modello: Opus (Alto) · Autonomia: L1.

### P137 — Grafici InBody alla prova dei 25 referti veri (CHIUSA)
**DA DOVE NASCE:** primo collaudo su una paziente reale con 25 misurazioni, periodi da 12 giorni ad anni, un dato anomalo (+24 kg di muscolo in una misurazione) e ±35 kg di escursione. Verdetto di Fabrizio, grafico per grafico: Composizione nel tempo e Adiposità centrale schiacciate ("voglio la barra di trascinamento, così ogni misurazione ha il suo spazio"), Ritmo "orribile", Mappa della qualità bella ma con i numeri degli assi "orribili". Composizione pezzo per pezzo: da non toccare.
**COSA È STATO FATTO (29 lug 2026):**
- **`_ibPasso`** — passo degli assi "gentile" (1·2·5 per potenza di dieci, ~5–8 etichette sempre): prima il passo era fisso per grafico e con ±35 kg uscivano oltre trenta etichette accatastate. Applicato a Composizione nel tempo, Ritmo, Mappa della qualità (entrambi gli assi) e Adiposità.
- **Scorrimento laterale anche per Composizione nel tempo e Adiposità centrale** (come già Ritmo e barre), solo oltre le 8 misurazioni: sotto, il layout resta identico a oggi.
- **Ritmo, scala robusta:** la scala segue il grosso dei dati (85° percentile); un solo periodo anomalo da ±3 kg/sett non schiaccia più tutte le altre barre in una striscia. Le barre tagliate hanno il marcatore ▲/▼ e il conteggio dei fuori scala è SCRITTO nel grafico — si taglia, mai in silenzio. Sotto i 30px la scritta "12 gg" non si stampa (resta la lineetta rossa e il valore nel tocco).
- **Date scelte sui pixel** (`_ibDate`): con l'asse del tempo reale, "una data ogni N misurazioni" faceva fondere le date dei referti ravvicinati ("22 ago" sopra "24 set").
- **Etichette di fine curva che si scansano** se le curve convergono (tempo e adiposità): il trattino resta agganciato al punto vero, così lo spostamento è dichiarato.
**SCHEDA:** Stato: **CHIUSA** ✅ 29 lug 2026 · Test 410/410 · Modello: Fable (Alto) · Autonomia: L1.

### P136 — Grafici InBody enormi finché non si toccava lo zoom (CHIUSA)
**IL SINTOMO (visto da Fabrizio):** aprendo la scheda InBody i grafici uscivano sgranati e con i testi giganti; bastava cambiare lo zoom della pagina da 100 a 90 e tornare a 100 perché si vedessero bene.
**LA CAUSA:** `renderPdInbody` viene eseguita da `openPaz` **mentre la linguetta InBody è ancora nascosta**. Lì `clientWidth` vale 0, e `_ibDisegnaSvg` cadeva sul valore di ripiego (240–320 px): il grafico veniva disegnato stretto e poi **stirato dal CSS** (`width:100%`) fino alla larghezza vera. Misurato sulla versione pubblicata: fattore di stiramento **2,02×** su tre riquadri su cinque. L'unico evento che faceva rientrare il codice era `resize` — ecco perché il cambio di zoom "riparava".
**LA CORREZIONE (29 lug 2026):** (a) se il riquadro misura meno di 80 px **non si disegna affatto** — una larghezza inventata è peggio di un riquadro momentaneamente vuoto; (b) un `ResizeObserver` su `#pd-inbody` ridisegna appena i riquadri ricevono la larghezza vera (passaggio da nascosto a visibile, cambio zoom, cambio finestra); (c) `data-ibw` memorizza la larghezza già usata, così l'osservatore non innesca ridisegni a vuoto.
**LA LEZIONE:** il difetto è vissuto per settimane perché **in collaudo la scheda veniva sempre resa visibile prima di disegnarla** — la prova non riproduceva il percorso reale dell'utente. Il test ora costruisce la scheda da nascosta, la mostra, e verifica che il rapporto larghezza-riquadro / larghezza-disegno sia 1,00.
**SCHEDA:** Stato: **CHIUSA** ✅ 29 lug 2026 · Test 410/410 · Modello: Sonnet (Media) · Autonomia: L1.

### P135 — Scheda InBody: lista misurazioni e ingrandimento (CHIUSA)
**IL PROBLEMA:** in fondo alla scheda c'era una card per ogni misurazione — nove numeri ciascuna, già raccontati dai grafici sopra. Con 7 referti ~1200px, con 25 una pagina infinita. E un difetto meno ovvio: **le card non si possono confrontare**, per seguire una singola voce (l'acqua, il metabolismo) bisogna saltare da un riquadro all'altro.
**COSA È STATO FATTO (28 lug 2026):** tabella dentro un `<details>` chiuso, con decimali fissi per colonna — **si legge in colonna**, che è la cosa che le card non potevano fare. In più, pulsante ⤢ su ogni riquadro che lo ingrandisce a tutto schermo: overlay proprio e non Fullscreen API, perché su iPhone Safari il fullscreen funziona solo sui video; il grafico viene **ridisegnato** alla larghezza grande, non ingrandito come immagine. Analisi segmentale a riga intera.
**SCHEDA:** Stato: **CHIUSA** ✅ 28 lug 2026 · Test 410/410 · Modello: Sonnet (Media) · Autonomia: L1.

### P132 — Ritmo: fascia consigliata calcolata sul paziente
**IL PROBLEMA:** `_IB_RITMO_OK` è fissa a −0,10 / −0,35 kg/sett di massa grassa per chiunque. Su un paziente normopeso in ricomposizione e su uno con obesità la stessa fascia dice cose diverse — e nel primo caso segnala "troppo lento" un ritmo che va benissimo.
**COSA È STATO FATTO (28 lug 2026):** `_ibFasciaRitmo(peso)` = 0,3–0,7% del peso a settimana in massa grassa (senza peso, nessuna fascia: non si inventa). **Fabrizio ha scelto la variante (b): il colore d'allarme segnala solo il lato pericoloso** — calo più rapido del consigliato e muscolo che scende prendono un ⚠ con il motivo nel tooltip; andare più piano non si colora. Il motivo: un paziente lento vedeva la barra fuori dal verde a ogni apertura della scheda, cioè un rimprovero a ogni visita per un fatto che spesso non dipende da lui. Nella stessa logica la proiezione all'obiettivo è passata da ambra a neutra.
**DUE TARATURE DA RICORDARE:** (a) la scala del grafico segue i **dati**, non la fascia — includerla tutta schiacciava le barre di un paziente magro nella metà alta; la fascia si taglia al bordo e si dichiara quando è fuori scala; (b) il ⚠ sul muscolo richiede **ritmo E quantità** (`rm<−0,03` e `dm<−0,25 kg`): con la sola soglia sul ritmo si accendeva sul rumore di misura.
**SCHEDA:** Stato: **CHIUSA** ✅ 28 lug 2026 · Test 410/410 · Modello: Sonnet (Media) · Autonomia: L1.

### P100 — Grasso viscerale: parser
**L'APPROCCIO ORIGINARIO:** rivedere l'estrazione nei casi in cui fallisce o è ambigua (livello vs area).
**LA CRITICA DEL CTO:** l'ambiguità livello (1-20) vs area (cm²) non è un bug del parser: è **assenza di contratto sul campo**. Finché `p.viscerale` non dichiara l'unità, ogni fix è un cerotto.
**LA SOLUZIONE OTTIMIZZATA:** definire il contratto (`{valore, unita:'livello'|'cm2'}` o normalizzare sempre a livello con conversione dichiarata); prompt di estrazione aggiornato per chiedere ENTRAMBI se presenti; sanity-check di plausibilità (livello 1-20, area 20-300) → fuori range = campo in staging P63, mai scritto diretto. Servono i 2-3 referti reali che falliscono.
**SCHEDA:** Stato: **Da verificare** (referti) · Priorità: Media se confermato · C: 2 | I: 3 | R: 2 · Modello: Fable (Alto) per il contratto, Sonnet per il prompt · Autonomia: L0.

### P101 — Referti non-InBody
**L'APPROCCIO ORIGINARIO:** prompt più generico + mappatura campi; provare prima un referto reale.
**LA CRITICA DEL CTO:** giusta la prova-prima. Il rischio vero è il **falso amico**: una bilancia diversa che riporta "massa grassa" segmentale con metodo non confrontabile → trend misti InBody/altro che mentono.
**LA SOLUZIONE OTTIMIZZATA:** dopo il test reale: prompt con sinonimi campo + unità normalizzate; salvare `misurazione.fonte:'inbody'|'altro:<marca>'`; i grafici storici segnalano il cambio fonte (linea tratteggiata/badge) invece di fondere in silenzio. P63 prima: il diff rende visibile cosa è stato estratto.
**SCHEDA:** Stato: **Da verificare** (referto) · Priorità: Media pre-vendita · C: 3 | I: 3 | R: 3 (dati clinici misti) · Modello: Fable (Alto) · Autonomia: L0.
**➔ ASSORBITA IN P153 (6 ago 2026):** non si lavora separatamente. L'intuizione del «falso amico» e la prescrizione `misurazione.fonte` restano valide e sono confluite nel modello dati unico di P153; il lavoro concreto è la **tappa 153b**.

### P153 — Le altre bioimpedenziometrie: aprire l'app a chi non ha né InBody né plicometro (aperta 6 ago 2026, nessun codice scritto)
**DA DOVE NASCE:** Fabrizio, 6 agosto 2026: *"oltre la bioimpedenziometria di InBody e la plicometria vorrei aggiungere in NutriGest la possibilità per tutti i nutrizionisti di usarlo anche se non hanno la BIA di InBody o la plicometria."* Stesso movente commerciale di P139: **oggi NutriGest ha un presupposto nascosto — serve un InBody** (il motore TDEE parte dal MB sulla massa magra InBody, il traguardo P122 dalla massa magra InBody, la scheda composizione è una scheda InBody).
**LA DOMANDA GIUSTA NON È «QUANTI DISPOSITIVI», È «QUANTE FORME DI DATO».** L'istinto è implementare una marca alla volta: ogni marca un modulo, ogni modello nuovo sul mercato un'altra voce di roadmap — una coda che non finisce mai. Il censimento dice altro: **i dispositivi sono decine, le forme del dato sono due.** È lo stesso ragionamento di P124: non abbiamo scritto un lettore per ogni laboratorio italiano, abbiamo scritto un lettore di *tabelle di referto*, e il numero dei laboratori è diventato irrilevante.
**FAMIGLIA A — consegnano l'elettricità.** Rz, Xc e angolo di fase, quasi sempre a 50 kHz, quattro elettrodi adesivi, paziente sdraiato; la composizione corporea non la misurano, la **calcolano** con equazioni di regressione scelte dal clinico. **Akern** (BIA 101 BIVA PRO / Bodygram — azienda italiana, il nome che ricorre di più negli studi italiani), Bodystat, Maltron, RJL/BIA 310e, BioTekna BIA-ACC. Il capostipite metodologico è la **BIVA di Piccoli**: il vettore Rz/Xc normalizzato per l'altezza, letto su un'ellisse di riferimento, *senza* passare per i compartimenti — ed è il motivo per cui la famiglia esiste ancora: su un paziente edematoso o disidratato le equazioni sbagliano, il vettore no.
**FAMIGLIA B — consegnano i compartimenti.** Multifrequenza segmentali, pedana con impugnature, equazioni proprietarie **non pubblicate**: esce già massa grassa, magra, muscolo scheletrico, acqua totale ed extracellulare, spesso per distretto. **InBody** (fatto), **Tanita** (MC-780MA/U, MC-580, DC-360), **seca mBCA** (515/525/554), Jawon, Charder, Evolt; in fondo alla scala le bilance domestiche dei pazienti (Withings, Omron, Garmin, Tanita BC-545N).
**LA PRIORITÀ È CONTROINTUITIVA, E VA DETTA.** L'istinto dice «facciamo Akern, è lo strumento italiano». Ma Akern è la famiglia col **motore da scrivere**; la famiglia B si apre quasi gratis riusando lo stampo InBody. Se il fine dichiarato è *rendere l'app usabile da chiunque*, si parte da dove il rapporto fra nutrizionisti sbloccati e codice scritto è più alto, non da dove il nome è più prestigioso.
**QUELLO CHE NON SI FA MAI — convertire fra strumenti.** Alla domanda «il paziente prima faceva l'InBody, ora ho un Tanita: converti lo storico?» la risposta è **no**, e il rifiuto va scritto nel codice, non lasciato al buon senso. Le equazioni della famiglia B sono proprietarie; e anche restando dentro la famiglia A, due equazioni diverse sulla stessa coppia Rz/Xc danno massa magra diversa. Un valore convertito sarebbe **un numero inventato con l'aria di un numero misurato** — regola 11, e P124 (*un suggerimento sbagliato è peggio di nessun suggerimento*). La risposta giusta è: **si cambia serie**, come le due bilance di P35 e come P101 prescriveva già.
**TRE LIVELLI D'INGRESSO, IN ORDINE DI COSTO.** (1) **A mano**: una scheda «misura» con lo strumento scelto da un elenco e i campi canonici tutti facoltativi — copre il 100% dei dispositivi esistenti **e futuri**, il giorno stesso in cui escono. (2) **Export CSV/XLS** del software del dispositivo (Bodygram, gestionale Tanita, seca analytics, LookinBody): mappatura colonne→campi per produttore, col tranello già noto delle intestazioni localizzate e della **virgola decimale italiana** — su dato di fonte esterna la virgola si scarta, non si converte (P128). (3) **Referto stampato letto dall'AI**: qui **P124 è riusabile quasi per intero** — orientamento rilevato guardando la pagina invece di credere al metadato `/Rotate`, una pagina per chiamata, impronta della riga, data del test che non può coincidere con la data di nascita, casella correggibile a mano prima di ogni controllo automatico.
**IL TRANELLO SPECIFICO DEL REFERTO BIA — i grafici a barre.** Il foglio InBody o Tanita mostra numeri *e* barre: l'AI che guarda l'immagine può leggere la posizione della barra invece della cifra. Lo smaschera la **coerenza interna dei compartimenti** (grasso + magra = peso; acqua totale dentro la massa magra; ECW/TBW in intervallo fisiologico): tre identità che *devono* tornare. È la regola 18 — *se i dati sono legati da identità aritmetiche, il controllo non ha bisogno né dell'AI né del documento originale* — applicata a dispositivi diversi da quello di P63b.
**IL MODELLO DATI:** una sola entità `misura`, indipendente dal dispositivo — `strumento` (marca, modello e **metodo**: BIA-monofrequenza / BIA-multifrequenza / BIA-segmentale / plicometria / DEXA / scanner-3D); campi **grezzi** separati (`Rz`, `Xc`, `frequenza`, `angoloFase`); campi **derivati** canonici, tutti annullabili; e per ogni derivato l'`origine`: **`letto`** dal referto oppure **`calcolato`** da noi, con l'`equazione` dichiarata accanto. I due non si mescolano mai nella stessa serie. Vale parola per parola la regola di P128: **`null` non è zero e non è «va bene»** — un dispositivo che non misura l'acqua extracellulare lascia il campo vuoto, l'app non ci scrive 0.
**NEI GRAFICI:** una serie per strumento, cambio di strumento marcato sull'asse del tempo, nessuna media fra serie diverse. E la soglia `_IB_MIN_GG=21` **non si copia**: è tarata sulla BIA InBody, ha senso su una BIA e molto meno su una plicometria.
**RAPPORTO CON P101 (Referti non-InBody):** P101 aveva già visto il rischio giusto — il «falso amico» — e prescritto `misurazione.fonte` più la segnalazione del cambio fonte nei grafici invece della fusione silenziosa. **P153 la contiene e la generalizza:** P101 restava dentro l'impianto InBody (un prompt più generico), P153 sposta il problema sul modello dati. **P101 si chiude dentro la tappa 153b e non si lavora separatamente.**
**RAPPORTO CON P139 (Plicometria) — e una decisione di ordine da prendere.** Anche la plicometria è «uno strumento che produce una misura di composizione corporea con la sua equazione». Se **153a viene fatta prima di P139**, la plicometria entra come *caso* del modello generale invece che come secondo motore separato, e il progetto si ritrova con **un'entità sola invece di tre** (InBody, pliche, altre BIA). È probabilmente la mossa che fa risparmiare più lavoro complessivo — ma rimanda una voce già progettata nel dettaglio. **Decisione di prodotto, da prendere consapevolmente, non per inerzia.**
**IL DATO CHE MANCA, DICHIARATO COME MANCANTE.** Che i dispositivi esistano e cosa producano è verificato sulle schede tecniche dei produttori. **Quanto siano diffusi negli studi italiani NON è verificato e non è pubblicato da nessuno:** le ricerche di mercato danno il giro d'affari globale e i tre nomi in testa (InBody, Tanita, seca), non il parco installato italiano; i siti dei singoli professionisti sono un campione autoselezionato (chi ha speso per un Akern lo scrive in homepage, chi ha una Tanita da 400 € no). **La fonte migliore non è una ricerca di mercato: è chiedere a dieci nutrizionisti che strumento hanno.** Finché quel dato manca, l'ordine fra 153b e 153c non è decidibile su basi solide — regola 16: *contare non è ancora il lavoro, il lavoro è classificare.*
**TAPPE:** **153a** modello dati `misura` + inserimento a mano + una serie per strumento nei grafici — costo medio, sblocca **tutti** i dispositivi subito · **153b** referto PDF/foto della famiglia B riusando P124 + i tre controlli di coerenza dei compartimenti (**assorbe P101**) — costo medio-basso, il grosso è già scritto · **153c** motore famiglia A, da Rz/Xc ai compartimenti, con equazione dichiarata e scelta dal clinico — **costo alto: è ricerca clinica prima che codice** (Sun 2003, Kyle 2001; le fonti primarie si cercano su PubMed, connettore collegato il 6 ago 2026) · **153d** vettore BIVA (ellisse di Piccoli) come lettura a sé, senza compartimenti · **153e** import CSV dagli export dei software dei dispositivi — basso per formato, ma uno per formato.
**RAGIONAMENTO COMPLETO:** `claude/NutriGest_P153_Altre_Bioimpedenziometrie_Ragionamento.md` nel progetto Claude — censimento per famiglia con le fonti dei produttori, le tre domande ancora aperte e il confronto coi software concorrenti italiani.
**SCHEDA:** Stato: **Da fare** — progettata, nessun codice · Priorità: **Media-Alta pre-vendita** (insieme a P139 è ciò che toglie il presupposto InBody) · C: 4 | I: 5 | R: 3 (ennesima fonte di composizione corporea) · Dipendenze: P124 per 153b; nessuna per 153a · Modello: Fable/Opus (Alto) per 153c-d, Sonnet per 153a/b/e · Autonomia: **L0**.

### P139 — Plicometria: il secondo motore d'ingresso (aperta 30 lug 2026, nessun codice scritto)
**DA DOVE NASCE:** Fabrizio: *"molti nutrizionisti usano la plicometria come metodo di misura, vorrei aggiungerla. Ma prima ragioniamo se ne vale la pena."* **Fabrizio non ha mai usato il plicometro**: la voce non nasce da un bisogno della sua pratica ma dal posizionamento commerciale.
**IL VERDETTO — sì, ma il motivo giusto è uno solo.** Come *stima della % di grasso* la plicometria a lui non serve: ha l'InBody, otterrebbe un secondo numero meno preciso della stessa grandezza. Il valore vero è che **oggi NutriGest ha un presupposto nascosto: serve un InBody.** Il motore TDEE parte dal MB sulla massa magra InBody, P122 deriva il traguardo dalla massa magra InBody, la scheda composizione è una scheda InBody. Un collega senza InBody compra l'app e ne trova spenta la metà caratterizzante. Mercato verificato: Dietosystem la vende come modulo dedicato, WinFood/MetaDieta/Bodygeo/Sifa la hanno; i gestionali economici (Nutribook, Appuntoo, Nutriverso) non gestiscono composizione corporea. **Non averla colloca NutriGest in quella seconda fascia.**
**LA PROVA NUMERICA CHE DECIDE L'ARCHITETTURA (calcolata, uomo 42 anni 88 kg 178 cm, pliche plausibili):** Jackson-Pollock 3 → **18,6%**, JP7 → 20,0%, Durnin-Womersley → 27,3%, Peterson → 27,2%. **8,8 punti di ampiezza sullo stesso paziente**, che propagati a Katch-McArdle fanno **da 1.751 a 1.918 kcal di MB — 167 kcal decise da quale riga di codice si è scelta.** Dal lato opposto, il minimo cambiamento *rilevabile* (MDC₉₅ = 2,77 × TEM) su una Σ7 è ≈ 7 mm, cioè **meno di 1 punto percentuale**. L'errore del metodo è dieci volte il segnale.
**LA DECISIONE ARCHITETTURALE:** **si salvano i millimetri, la percentuale è derivata.** Indicatore primario = **somma pliche in mm** e sua traiettoria; la % grasso è output terziario collassato, con equazione ed errore dichiarati accanto. È la terza applicazione del pattern "fonte di verità grezza + specchio derivato" già usato in P118 tappa 1 e in P122 (`pesoTarget`). Posizione convergente della letteratura recente (German J Sports Med 2022; position statement IOC/Ackland 2012; prassi ISAK): convertire in percentuale aggiunge un passaggio d'errore più grande del segnale.
**IL RISCHIO PRINCIPALE — è il "falso amico" di P101, auto-inflitto.** Diventerebbe la terza fonte di verità sulla composizione corporea (InBody, peso casalingo, pliche). Famiglia già vissuta due volte (P118, P120): è la ragione delle lezioni 10-11 del CLAUDE.md. **Serie plicometrica SEMPRE separata da quella InBody, mai fuse in un unico grafico o campo "% grasso".** L'unico confronto legittimo fra i due metodi è **indicizzato alla variazione dal basale** — cioè il grafico già scelto in P99 (Composizione nel tempo, proposta A).
**SCELTE TECNICHE GIÀ FATTE:** schema dati **ISAK a 8 pliche** (standard formativo in Italia, sovrainsieme delle equazioni classiche) + profilo ACSM selezionabile per JP7. Equazione di default **Durnin-Womersley** (l'unica citata da Società Italiana di Endocrinologia e ISS/EpiCentro → difendibile in Italia; bias −2% vs 4C contro −6,6% di JP). Siri/Brozek selezionabile e sempre dichiarata. Equazione **congelata sul paziente**, come il plicometro e il lato. **Faulkner NON come default:** non è di Faulkner, è un errore bibliografico smentito nel 2007 (deriva da coefficienti mai pubblicati di Yuhasz) e non ha popolazione di validazione né SEE documentati; se inclusa, va etichettata come storica non validata.
**TRE DETTAGLI CHE DECIDONO SE LA FUNZIONE VIENE USATA O ABBANDONATA:** (a) inserimento **per SERIE, non per sito** — ISAK prescrive il giro completo degli 8 siti poi si ricomincia, perché il tessuto compresso non torna subito allo spessore e la seconda misura di fila è sistematicamente più bassa; una griglia sito×ripetizione incoraggia l'errore; (b) **dettatura vocale** — durante la misura si hanno due mani sul calibro e le dita non lasciano la presa, senza voce si torna al foglio di carta; (c) **guida al reperto sempre a schermo**, non in una schermata di aiuto: 1 cm di spostamento cambia il valore nel ~70% dei siti.
**VINCOLO NORMATIVO VERIFICATO:** linee guida ONB/FNOB (delibera 433/2019, par. 7) vietano di demandare il rilievo al cliente → **niente inserimento pliche lato app paziente**, mai. Il biologo nutrizionista può invece eseguirla senza vincoli (par. 8, apparecchi non invasivi). Restare su "calcolo e registro" invece che su classificazioni diagnostiche automatiche tiene l'app lontana dalla soglia MDR (Reg. UE 2017/745).
**IL RISCHIO DI COLLAUDO, DICHIARATO:** Fabrizio non sa usare il plicometro, quindi **non può collaudare sul campo** — e la lezione del 29 lug dice che su questo genere di lavoro il collaudo vero è guardare il risultato reale. Contromisure, in ordine di costo: (1) collaudo **numerico** delle equazioni nella test-suite contro calcolatori indipendenti (casi di prova già calcolati nel documento); (2) un plicometro da €30 per provare l'interfaccia con due mani occupate; (3) **un collega che la usa già** — vale più di tutta la bibliografia, da cercare prima della tappa 3.
**TAPPE:** **1** registro plicometrico (`p.pliche[]` + `p.plicoSetup`, inserimento per serie, terza misura automatica sopra il 5% di scarto, dettatura, fuori scala) → somma in mm, **nessuna % grasso, nessun aggancio al TDEE** (4-5 h) · **2** grafico con **banda di errore** + mappa del corpo + marker di discontinuità su cambio operatore/strumento (3-4 h) · *— qui ci si ferma e si collauda —* · **3** motore delle equazioni (3 h) · **4** aggancio: `fonteComposizione`, FFM → Katch-McArdle → TDEE con **MB mostrato come intervallo**, `metodoMisura` sul traguardo P122 (3 h) · **5** circonferenze e indici, vita/WHR/WHtR/MUAMC/AMA (2-3 h).
**PERCHÉ QUEST'ORDINE:** le tappe 1-2 sono deterministiche e verificabili a tavolino; le 3-5 richiedono giudizio clinico. L'ordine fa cadere il rischio di collaudo il più tardi possibile. E le tappe 1-2 da sole sono già un prodotto: un registro plicometrico con banda d'errore è più di quanto documenti pubblicamente qualsiasi concorrente italiano.
**RAGIONAMENTO COMPLETO:** `claude/NutriGest_Plicometria_Ragionamento.md` nel progetto Claude — contiene le formule esatte di tutte le equazioni con i coefficienti completi, la tabella Durnin-Womersley per fascia d'età, i sei punti bibliografici ancora da chiudere prima di codificare (§11.1), il tranello anatomico delle tre "sovrailiache" e le fonti primarie.
**NOTA DEL 6 AGOSTO 2026 — leggere P153 prima di aprire questa voce.** P153 (le altre bioimpedenziometrie) definisce un modello dati `misura` indipendente dal dispositivo. Se la tappa **153a** viene fatta per prima, la plicometria entra come *caso* di quel modello invece che come motore separato: si evita di costruire la terza struttura dati sulla composizione corporea. L'ordine fra le due è una decisione aperta, esplicitamente non ancora presa.
**SCHEDA:** Stato: **Da fare** — progettata, nessun codice · Priorità: **Media-Alta pre-vendita** (è ciò che rende l'app usabile senza InBody) · C: 4 | I: 5 | R: 3 (terza fonte di composizione corporea) · Modello: Fable/Opus (Alto) per le tappe 3-4, Sonnet per la 1-2 · Autonomia: **L0**.

---

# TRIGGER

### P38 — Ghiaccioli della salute
**Sintesi:** concetto educativo + routine stagionale. **Critica:** è contenuto, non codice; la "routine stagionale automatica" riusi getStagioneCorrente (BLOCCO 17) — niente logica nuova. **Soluzione:** al trigger, 1h contenuti + un flag stagione sulla routine. **Componenti:** dati. **SCHEDA:** Da fare (trigger) · Bassa · C1|I1|R1 · Sonnet (Bassa) · L1.

### P39 — Template keto nell'editor ROT
**Sintesi:** 1-2 modelli keto a mano, zero codice, al primo paziente keto. **Critica:** perfetta così — l'unica nota: salvarli con nome-versione ("KETO-base-v1") così P47 potrà evolverli senza ambiguità. **Componenti:** dati. **SCHEDA:** Da fare (trigger) · Bassa · C1|I2|R0 · nessun modello · L1.

### P40 — Passi giornalieri + storico ⚠️ **PARZIALE — il campo c'è ed è già in uso clinico, manca lo storico**
**⚠️ ATTENZIONE PRIMA DI TOCCARLA (verificato 4 ago 2026): il campo passi NON è da fare, esiste e decide già le calorie del paziente.** Questa voce diceva «campo passi + grafico al trigger smartwatch» come se fossero entrambi da costruire. In realtà:
- **Il campo esiste** in anagrafica: `grep -n "passiGiornalieri" index.html` → input `p-passi` letto e scritto in tutti i punti del ciclo di vita del paziente (`p.passiGiornalieri=gn('p-passi')` in `salvaPaz`, precompilazione del modal, riga «Passi/giorno» nella scheda, preservazione fra i campi anagrafici).
- **E soprattutto alimenta già il motore TDEE:** `grep -n "function calcolaTDEE" index.html` → dentro `calcolaTDEE` la riga `const passi = p && p.passiGiornalieri!=null ? +p.passiGiornalieri : null;` entra in `hasDatiAttivita` e nella **curva NEAT** del metodo MET additivo (v. anche `_neatFrazione` e le righe «→ NEAT … kcal» del contesto AI). Conseguenza pratica: **cambiare i passi cambia il TDEE e quindi le kcal prescritte**. Se `passiGiornalieri` manca, `calcolaTDEE` ripiega sul selettore LAF manuale — è il ripiego di cui parla F8.
- **Da non fraintendere:** la frase «non entrano in nessun calcolo» che compare accanto ai passi in una riga del contesto AI riguarda **tipo/intensità/ore di allenamento** (voce P126), **non** i passi.

**QUELLO CHE MANCA DAVVERO — ed è tutto il residuo di questa voce:** i passi sono **un solo numero dichiarato**, non una serie. Non esiste **storico dei passi nel tempo** né **grafico/sparkline**: non si può vedere se il paziente si sta muovendo di più o di meno da una visita all'altra, e il numero dichiarato a gennaio continua a calcolare le calorie ad agosto senza che nulla dica che è vecchio.
**Critica (invariata):** non creare l'ennesima serie storica ad hoc: lo storico nasce già nella forma misurazioni-per-data (come `pesiIntermedi`), sparkline riusata da P35. **Nota aggiunta il 4 ago 2026:** quando si farà, va deciso esplicitamente **quale valore alimenta `calcolaTDEE`** — l'ultima misurazione, una media, o il campo dichiarato che resta com'è. Aggiungere una serie senza rispondere a questa domanda crea due fonti per lo stesso numero (famiglia F4/F9) su un dato che **muove le calorie**.
**Componenti:** dati+frontend. **SCHEDA:** Stato: ⚠️ **PARZIALE — campo passi in produzione e attivo nel calcolo TDEE; storico e grafico DA FARE** (trigger smartwatch) · Priorità: Bassa · C1|I2|R1 · Sonnet (Bassa) per lo storico/grafico, **ma L0/decisione di Fabrizio** sulla domanda «quale valore entra nel TDEE» · L1.

### P41 — Link paziente Fase 1
**Sintesi:** token univoco, piano sola-lettura mobile. **Critica del CTO:** la versione "pagina statica con token nell'URL" è **inaccettabile per dati sanitari**: il link inoltrato/loggato è il dato. E richiede comunque P70 (escaping) sul rendering. **Soluzione:** farla POST-P66: Edge Function `piano/:token` con token firmato, scadenza e revoca, `noindex`, rendering server-lite o client con escaping; il medico genera/revoca dal paziente. I concetti in vista paziente entrano qui. **Componenti:** Edge + Frontend. **SCHEDA:** Da fare (trigger) · Media · C3|I4|R3 · Fable (Alto) · **L0**.

### P42 — Offline con coda
**Sintesi:** coda locale al trigger connessione instabile. **Critica:** con P68 chiuso (9 lug 2026), `window._dirtyIds` È il dirty-set — vive in memoria, non persistito tra reload (se il browser si chiude a metà flush, l'id sporco si perde ma il dato è già salvo in localStorage via saveLocal: ritardo nel push cloud, non perdita dato). Manca ancora: (1) persistenza del set stesso su reload, (2) retry con backoff esponenziale sugli id falliti (oggi restano nel set ma solo un nuovo `save(id)` o una sincronizzazione manuale li ritenta), (3) indicatore "N modifiche in attesa" in UI. Con P69 chiuso (9 lug 2026) il rilevamento conflitti multi-dispositivo copre già il caso "due dispositivi offline poi online insieme"; questa voce resta comunque utile per l'esperienza offline (nessun dato perso, solo latenza di sync). **Soluzione:** persistere `_dirtyIds` in localStorage, retry esponenziale sul flush fallito, badge di stato. **Componenti:** sync. **SCHEDA:** Da fare (trigger) · Bassa · C2|I3|R2 · Sonnet (Media) · L1.

---

# LONG-TERM

### P47 — Keto avanzato
**Sintesi:** template dai piani keto storici + reintroduzione carbo a step. **Critica:** dipende da P48 (i piani vanno prima digitalizzati) — la roadmap non lo dice; ~~la reintroduzione a step è un PRESET SEQUENZIALE~~ superata: Fabrizio ha chiesto gestione MANUALE caso per caso, non preset sequenziali. **Componenti:** contenuti + P3. **SCHEDA:** METÀ FATTA (21 lug 2026, commit P-KETO-USCITA — vedi CHANGELOG): reintroduzione carbo implementata come modale manuale "Uscita graduale" + blocco REINTRODUZIONE nel prompt generatore + regola frutta/legumi keto. RESTA da fare: template dai piani keto storici (dipende da P48) · Bassa · C3|I3|R2 · Fable (Alto) · L2.

### P48 — Storico piani (400+ PDF)
**Sintesi:** caricare i piani storici; doppio uso storia clinica + "training" del generatore. **Critica:** "training" è la parola sbagliata e va corretta prima che generi aspettative: niente fine-tuning; l'uso reale è **retrieval few-shot** (piani simili per profilo → esempi nel prompt) e statistiche. E la pipeline è LA STESSA di P37: costruirne due sarebbe assurdo. **Soluzione:** riuso pipeline P37 (staging+review) con target `piani{origin:'archivio'}`; il retrieval arriva dopo, come esperimento misurabile su P66 (costi tracciati). Prerequisito: P71-G1/G3 (volume). **Componenti:** AI+DB. **SCHEDA:** Da fare · Bassa · C4|I3|R2 · Fable (Alto) · L1.

### P49 — Refactor qualità codice
**Sintesi:** funzioni centralizzate, debounce, globals→NG. **Critica:** `calcolaTargetMacros centralizzata` = P55/getTargetAttivi: NON aspettare il long-term per quella (è già nel Blocco A). Il resto senza P78 è pericolo gratuito. **Soluzione:** assorbire la parte target in P55 (fatto sopra); il resto diventa il "riscaldamento" di P102, stessa disciplina (test verdi prima/dopo). **SCHEDA:** Da fare · Bassa · C3|I3|R3 · Sonnet dopo piano Fable · L1.

### P102 — Modularizzazione incrementale
**Sintesi:** ES modules per aree, un'area alla volta, P78 obbligatoria. **Critica:** giusta; l'unico inganno è l'ordine "costanti prima": psicologicamente facile, ma il valore sta nell'isolare PDF e sync (le aree che cambiano di più). E i 357 handler inline vanno convertiti in delega eventi DURANTE l'estrazione di ogni area, non "poi" (sennò i moduli restano incatenati a window). **Soluzione:** ordine per valore: pdf → sync → generatore → dati; per area: estrai + delega eventi + test; build minimale (esbuild) solo quando serve il primo import. **SCHEDA:** Da fare (post P66/P74) · Media · C5|I4|R4 · Fable (Massimo) piano, Sonnet esecuzione · L0 sul piano, L1 sull'esecuzione.

### P50 — App paziente Fasi 2-3
**Sintesi:** prenotazione autonoma, poi app completa. **Critica:** qui si paga la decisione P85: la tenancy paziente (auth, RLS a due ruoli, consensi propri) va progettata UNA volta, qui — P41 e il diario devono confluirvi, non precederla con scorciatoie. **Soluzione:** al trigger, iniziare dal modello di identità/permessi (documento), non dalle feature. **SCHEDA:** Da fare (15-20 pazienti) · Bassa oggi · C5|I4|R4 · Fable (Massimo) · L2.

### P51 — Infrastruttura Vercel
**Sintesi:** hosting alternativo. **Critica:** non è una voce autonoma: è la variabile della decisione P65 (vedi). Tenerla aperta separatamente = decidere due volte. **Soluzione:** si chiude DENTRO P65 con la matrice (privato+functions+preview vs status quo). **SCHEDA:** Da verificare (decisione con P65) · Media · C2|I3|R2 · — · L2.

### P52 — Instagram + FitChef
**Sintesi:** strategia contenuti. **Critica:** fuori dal codice; unico aggancio tecnico utile: i reel "ricette dal DB" diventano quasi gratis se P37 popola il ricettario e il seed P89 fornisce screenshot puliti. **SCHEDA:** Da fare (business) · Bassa · C—|I—|R— · — · L2.

### P53 — Vendita SaaS
**Sintesi:** pricing, EULA, GDPR, MDR, dipendenze tecniche aggiornate. **Critica:** un punto sottovalutato: **MDR dipende dal wording**. "Il software genera e VERIFICA CLINICAMENTE il piano" (claim proposto) avvicina il prodotto al perimetro dispositivo medico; "supporta il professionista, che decide" lo allontana. P73 e il copy di P52/P53 vanno scritti CON il consulente regolatorio, presto e una volta sola. **Soluzione:** checklist di lancio ordinata: P66→P67→P75→P79→P89, consulente MDR alla definizione del claim. **SCHEDA:** Da fare · Alta (come programma) · C—|I5|R4 · Fable (Alto) per i materiali tecnici · L0 su testi legali/claim.

### P103 — Percorso societario e fondi
**Sintesi:** forma societaria, limiti dipendente pubblico, bandi. **Critica:** il vincolo "dipendente pubblico" è il gate di TUTTO P53: va sciolto per primo, dal professionista giusto (non da un LLM). **Soluzione:** primo appuntamento consulente; Claude prepara solo il one-pager del progetto per il commercialista. **SCHEDA:** Da fare (con P53) · Media · — · L0.

### P104 — Ecosistema multi-app
**Sintesi:** visione app multiple coordinate. **Critica:** oggi è una slide, e va bene così; l'unico output utile ora è il **principio d'interfaccia**: tutto ciò che il paziente vedrà (P41, P84-share, P86) nasce già come "contenuto pubblicabile" (dati serializzabili, niente dipendenze dal DOM del gestionale). **SCHEDA:** Da fare (discussione a P50) · Bassa · — · L2.

---

### P117 — Richiesta analisi, fase 2 (nata 24 lug 2026, dopo la chiusura di P116)

**Contesto:** P116 ha portato in produzione il generatore di richieste esami per il medico curante (catalogo, preselezione automatica, PDF, invio WhatsApp). Restano tre cose che P116 ha volutamente lasciato fuori, tutte già predisposte nel codice.

**1. Confronto "richiesto vs ricevuto".** Ogni voce del catalogo dichiara già `map:[nomi di ANALISI]` e ogni richiesta è registrata in `p.richiesteAnalisi[]`. Serve solo la vista: nella card Analisi del sangue, "richiesti 15 · arrivati 12 · mancano 3", con l'elenco dei mancanti. È il pezzo che trasforma la richiesta in un promemoria di follow-up per i pazienti che spariscono. Costo stimato: basso. **Sonnet · Medium · Thinking OFF.**

**2. Seconda richiesta automatica sui valori alterati.** Il flusso naturale è a due tempi: prima visita → richiesta base; caricamento referto → l'app propone "questi tre valori sono fuori range, genero la richiesta di approfondimento?". Le regole di accensione (`RICH_REGOLE`) esistono già e girano sui valori salvati: manca l'aggancio al momento dell'import referto (`loadAnalisiSanguePDF`). **Sonnet · Medium · OFF.**

**3. Catalogo modificabile per utente (multiutente).** Oggi `RICH_CATALOGO` e i flag SSN/privato sono costanti nel codice, e l'intestazione professionale vive in localStorage. Per il multiutente vero servono: catalogo + pannelli su Supabase con un template di default clonabile, intestazione nel profilo sincronizzato, e flag SSN modificabili (variano per regione e per convinzione clinica del singolo professionista). Da fare insieme al resto del lavoro multiutente, non prima. **Opus · High · ON.**

**Nota operativa aperta:** il bucket pubblico `richieste` su Supabase Storage (+ policy INSERT per `authenticated`) va creato da Fabrizio prima che l'invio col link funzioni. Finché non esiste, l'invio ricade da solo su "scarica PDF + WhatsApp col testo" senza errori a video.

**SCHEDA:** Stato: **Da fare** · Priorità: Media (punto 1 e 2), Bassa (punto 3, legato al multiutente) · Categoria: Prodotto / clinica · Dipendenze: P116 (chiusa 24 lug 2026); il punto 3 dipende dal lavoro multiutente · Autonomia: L1 per i punti 1-2, L2 per il punto 3.

---

### P118 — Analisi del sangue: storico datato, range di riferimento, andamento (nata 24 lug 2026)

**Origine:** richiesta di Fabrizio durante il collaudo di P116 — "quando carico le analisi non vedo la data" e "vorrei vedere i range di riferimento di ogni valore". Tre tappe, la prima chiusa in giornata.

**Tappa 1 — Referti datati ✅ CHIUSA 24 lug 2026** (baseline `9d898a5`). `p.refertiSangue[]`, migrazione idempotente, selettore/data/Nuovo/Copia/Elimina, import che crea un referto nuovo con data obbligatoria (precompilata dall'AI quando la trova nel documento). `p.analisiSangue` sopravvive come specchio derivato del quadro attuale — dettaglio della regola e del perche' nel Contesto e nel CHANGELOG. Test 130→140.

**Tappa 2 — Range di riferimento ✅ CHIUSA E VALIDATA 24 lug 2026.** `RANGE_STD` copre tutte e 119 le voci; il range stampato dal laboratorio viene estratto all'import e ha la precedenza; la riga compare sotto ogni valore. Tabella **validata da Fabrizio il 24 lug 2026**: nei referti reali il laboratorio stampa quasi sempre il proprio intervallo, che ha la precedenza, quindi RANGE_STD entra in gioco solo per i valori inseriti a mano o per i referti che non lo riportano. Descrizione originale della tappa: Oggi `RANGE_RIF` copre **10 voci su 119**. Serve: (a) tabella di riferimento per tutte le voci, sesso-specifica dove serve, che Fabrizio valida voce per voce — e' contenuto clinico, non codice; (b) estrazione dei range STAMPATI dal laboratorio durante l'import (il campo `rf.range` esiste gia' vuoto), che hanno la precedenza perche' variano da laboratorio a laboratorio; (c) visualizzazione sempre visibile sotto ogni valore, accanto al pallino che c'e' gia'. **Opus · High · ON** — sono soglie cliniche.

**Tappa 3 — Andamento nel tempo ✅ CHIUSA 24 lug 2026.** Opzione B scelta da Fabrizio su mockup: tracciato + variazione sotto ogni valore, pannello con grafico grande e tabella in fondo alla scheda. La regola del colore guarda la distanza dal range, non la direzione (dettaglio nel Contesto). Test 149→161. Descrizione originale della tappa: Freccia con la variazione rispetto al referto precedente accanto a ogni valore, e mini-grafico per i valori che si vogliono seguire. Dipende dalla tappa 1 (fatta) e si appoggia alla tappa 2 per colorare la variazione rispetto al range. **Sonnet · Medium · OFF.**

**SCHEDA:** Stato: **CHIUSA E VALIDATA 24 lug 2026** — tutte e tre le tappe complete, soglie validate da Fabrizio · Priorità: Media · Categoria: Motore clinico / UX · Dipendenze: nessuna a monte; la tappa 3 conviene dopo la 2 · Autonomia: L1 per le tappe 1 e 3, **L0 per la tappa 2** (soglie cliniche: Claude propone, Fabrizio valida).

---

### P119 — Ricettario grande: pescata bilanciata dell'ispirazione per l'AI (nata e chiusa 25 lug 2026)

**Origine:** Fabrizio ha molte ricette pronte da caricare e ha rimandato per mesi per paura di "sovraccaricare" il generatore o di rendere più pesanti le modifiche al codice. Analisi fatta prima di rispondere (baseline `ccdf6c4`): **entrambe le paure erano infondate** — le ricette non stanno in `index.html` (solo le 6 di `RICETTE_DEFAULT`) ma nella tabella dedicata `ricette` su Supabase, quindi il file non cresce di una riga; e all'AI arrivano **solo i nomi**, quindi il costo in token non dipende dal numero di ricette. L'analisi ha però trovato un problema diverso e reale, ed è quello che questa voce chiude.

**Il problema (reale):** `costruisciPrompt` costruiva l'elenco ispirazione con `ricetteDB.slice(0,80)` — le **prime** 80 nell'ordine di arrivo da `pullRicetteSupabase`, che interroga `?select=id,data` **senza `ORDER BY`**. Ordine arbitrario ma stabile ⇒ venivano scartate **sempre le stesse ricette di coda**, a ogni generazione e per ogni paziente. Con 200 ricette candidate, ~120 lavoravano e ~80 erano scritte per niente. Due effetti collaterali: rigenerare un piano per lo stesso paziente attingeva sempre allo stesso pool (poca varietà), e un ricettario sbilanciato (60 pranzi, 5 colazioni) poteva annegare le colazioni.

**✅ CHIUSA 25 lug 2026** — `_ricPescaBilanciata()` dentro `costruisciPrompt`: tetto alzato a **120** nomi (80 nomi ≈ 600 token, il margine c'era tutto), posti ripartiti per **pasto attivo** con pesi (colazione 1 · spuntino 1 · pranzo 1,5 · cena 1,5 · pre-nanna 0,5), **mescolata Fisher-Yates dentro ogni gruppo**, quota max 15% per le ricette a pasto indeterminato, redistribuzione dei posti avanzati dai gruppi piccoli, deduplica dei nomi (una ricetta su pranzo+cena conta una volta). I tre filtri conservativi a monte (pasto attivo, stagione, keto) restano invariati. Test 161 → **169**, tutti verdi (`s2-ispirazione-pescata.test.js`: tetto, rappresentanza di ogni pasto, casualità fra due generazioni, ricettario sbilanciato, ricettario piccolo senza regressioni, doppio pasto, pasto indeterminato, ricettario vuoto).

**Resta da fare (fase 2, non urgente, decisa con Fabrizio di rimandare):**
1. **Casella di ricerca nei due popup di scelta ricetta** — `_ngPescaRicetta()` e `apriPannelloRicette()` elencano tutto il filtrato senza ricerca (la pagina Ricette invece la ha, `renderRic`): con 200+ ricette diventano scroll lunghissimi. Piccolo. **Sonnet · Low · OFF.**
2. **Controllo anti-doppioni sui nomi** — `_ngScomponiRicettaNelPasto()` cerca la ricetta **per nome**, non per id: due omonime → prende sempre la prima. Con un ricettario grande le collisioni diventano probabili. È lo stesso controllo previsto da **P81**: farli insieme.
3. **Import in blocco** se il totale supera ~300: `salvaRic()` chiama `pushRicetteSupabase()`, che rispedisce **tutte** le ricette custom a ogni salvataggio (nessun dirty-tracking come P68/P69 sui pazienti) → caricamento uno-a-uno O(n²). ~55 KB per salvataggio a 100 ricette, ~170 KB a 300, ~280 KB a 500. Impercettibile fino a ~150. *(Spazio localStorage non è un problema: 500 ricette ≈ 280 KB su ~5 MB — il peso vero sono i pazienti, v. P71.)*

**Trappola già esistente, da non dimenticare mentre si caricano ricette:** se un salvataggio mostra `⚠️ Ricetta salvata SOLO in locale — sync fallito`, va risalvata **prima** di sincronizzare o ricaricare la pagina. `syncNow()` fa prima il pull, e `pullRicetteSupabase()` **sostituisce** `db.ricette` con `[RICETTE_DEFAULT + quelle del server]`: una ricetta mai arrivata su Supabase viene cancellata in silenzio.

**Collaudo in produzione 25 lug 2026 — esito positivo.** Console su generazione reale (`🔄 Rigenera`, che salta la cache 90gg): `[Prompt] Filtro stagionale ATTIVO (estate): 31/31 ricette candidate` → `[Prompt] Ispirazione: 31/31 ricette pescate (tetto 120, bilanciata per pasto attivo + casuale)`, e i 31 nomi presenti nel prompt completo. Con un ricettario sotto il tetto passano tutte, come atteso. **Osservazione dal collaudo:** 31/31 dopo il filtro stagionale significa che **nessuna ricetta ha `attributi.stagioni` valorizzato** — il pre-filtro esiste ma non ha su cosa lavorare. Da ricordare quando si caricheranno ricette in quantità: metadata compilati = pool già su misura del paziente e tetto quasi mai raggiunto.

**SCHEDA:** Stato: **CHIUSA E COLLAUDATA 25 lug 2026** (fase 1) · fase 2 (3 punti sopra) **Da fare** · Priorità: Media · Categoria: Generatore piani / prompt AI · Dipendenze: nessuna a monte; il punto 2 della fase 2 va fatto con **P81** · Autonomia: L1 — è selezione dell'ispirazione, non una regola clinica: il prompt e i filtri clinici non sono stati toccati.

---

### P120 — Storico InBody a prova di carico graduale (nata e chiusa 25 lug 2026, 2ª sessione)

**Origine:** Fabrizio ha molti pazienti storici con 1, 2 o anche 10 referti BIA e vuole caricarli **un paziente alla volta nel tempo**, tipicamente il giorno che il paziente torna. L'analisi ha mostrato che quel piano era esattamente lo scenario in cui il codice sbagliava in silenzio.

**Il problema (silenzioso, quindi il peggiore):** una ventina di punti — motore TDEE, contesto AI del generatore, badge BMI, cross-check Mifflin, PDF — leggono la misurazione corrente come `p.inbody[p.inbody.length-1]`, cioè **l'ultima inserita, non la più recente per data**; solo tre punti ordinavano per data, e `salvaInbody()` faceva `push` senza riordinare. Salvi la BIA nuova, poi carichi 5 referti vecchi → "l'attuale" diventa un referto del 2023 e i calcoli girano su quello. In più la **data del test non veniva chiesta all'AI** e il campo restava sulla data di oggi: 10 referti storici importati = 10 misurazioni datate oggi.

**✅ CHIUSA 25 lug 2026** — tre interventi nell'area InBody:
1. `_ibOrdinaPerData(p)` mantiene `p.inbody` ordinato per data (chiamata in `salvaInbody`, `_pazFetchBlob`, `loadLocal` come migrazione idempotente). Una sola funzione rende corretti tutti e ~20 i punti di lettura **senza toccarne nessuno**; le voci senza data finiscono in testa e non possono diventare "l'attuale".
2. `data_referto` nel prompt di `loadInbodyPDF` + `_ibNormalizzaData()` (ISO e DD/MM/YYYY con varianti, con o senza ora; scarta futuro, pre-1990, giorni inesistenti). Data trovata → campo compilato con conferma verde; non trovata → campo **svuotato**, avviso arancione e `salvaInbody` che blocca il salvataggio. Rimosso il ripiego `|| today()`.
3. Anti-doppione per data con scelta sostituisci/aggiungi (due BIA nello stesso giorno restano legittime: digiuno + post-pranzo).

Test 169 → **181**, tutti verdi (`s2-inbody-storico.test.js`).

**Perché ordinare invece di correggere i ~20 punti:** correggerli uno per uno voleva dire toccare motore TDEE, prompt AI e PDF nello stesso commit — rischio alto su codice clinico per un beneficio identico. L'invariante "array ordinato" concentra la correttezza in un punto solo. Stessa scelta della P118 tappa 1.

**Metodo di caricamento (nel doc di progetto `NutriGest_Pazienti_Storici_Metodo.md`):** bastano nome e cognome per creare il paziente; il primo referto regala nascita, sesso e altezza. Se si precaricano pazienti storici come attivi con `visitaData` vecchia, `renderScadenzeAlert` accende "👻 Paziente sparito" oltre i 28 giorni → archiviarli o lasciare `visitaData` vuota.

**Resta da fare (fase 2, non urgente):** import di più referti in un colpo con schermata di revisione in blocco (una riga per referto: data · peso · % grassa · basale, tutte modificabili, un solo Conferma). Ha senso con pazienti da 8-10 referti; da valutare dopo una decina di pazienti fatti a mano, misurando il tempo reale. ~2 ore. **Sonnet · Medium · OFF.**

**Collaudo in produzione 25 lug 2026 — esito positivo** (verificato da Fabrizio su paziente reale): data del test letta dal referto invece di "oggi", secondo referto più vecchio caricato dopo il primo senza che diventi "l'attuale", avviso anti-doppione sulla stessa data. È il collaudo che sblocca il caricamento dei pazienti storici col metodo graduale.

**SCHEDA:** Stato: **CHIUSA E COLLAUDATA 25 lug 2026** (fase 1) · fase 2 **Da fare** · Priorità: Media · Categoria: Composizione corporea / integrità del dato · Dipendenze: nessuna · Autonomia: L1 — nessuna soglia clinica toccata, solo ordine e data del dato.

---

### P121 — Motore unico delle grammature delle alternative (nata e chiusa 25 lug 2026, 4ª sessione)

**Origine:** cambiando la grammatura di un alimento, le alternative a volte si aggiornavano e a volte no, con numeri spesso strani (10g di olio → avocado ora 20g ora 75g; 60g di riso → 100g di patate). Analisi completa nel doc di progetto `NutriGest_Grammature_Analisi.md`.

**Il problema non era una formula sbagliata:** esistevano **cinque sorgenti di grammatura che non si parlavano** (motore di equivalenza, porzioni commerciali, default di database, scalatura proporzionale, numeri inventati dall'AI) e **due comandi di modifica con comportamento opposto** — la modifica dal piano scalava le alternative, quella dal pannello Macros non le toccava. In più: verdure equivalate sulle kcal (200g zucchine ≡ 63g carote), avocado dentro la frutta con equivalenza sui carboidrati (150g mela ≡ 833g avocado), e un arrotondamento verso liste chiuse di porzioni che troncava in silenzio fino al −65% (102g di fette biscottate → 36g).

**✅ CHIUSA 25 lug 2026** — regole decise con Fabrizio (`NutriGest_Grammature_Regole.md`) e un solo motore:
1. `ricalcolaAlternative(cella)` è l'**unico punto** che scrive la grammatura di un'alternativa; le alternative non si scalano più, si **ricalcolano** dal principale. Chiamato da tutti e 4 i punti di modifica + `_normalizzaPianoNuovo` (l'AI decide *cosa*, l'app decide *quanto*).
2. Gruppi di equivalenza: cereali/frutta → carboidrati · proteine → proteine · legumi → carboidrati ma solo tra legumi · olio+grassi → **grassi** (non più kcal) · verdura → **nessuna equivalenza**, stessa grammatura del principale. Gruppi diversi → porzione standard di database, che è come i "120g di legumi in barattolo" del prompt e l'equivalenza convivono senza contraddirsi.
3. `arrotondaGrammatura` + `_PESI_UNITARI`: numero intero di **pezzi senza tetto** (uovo 55g, fetta biscottata 10g, scatoletta 60g), multipli di 5g per tutto il resto. Latticini esclusi di proposito: lo yogurt deve poter salire a 200g.
4. **Nessun tetto di plausibilità**, scelta esplicita di Fabrizio: 80g di pasta valgono davvero 354g di patate, il valore vero si mostra sempre.

Corretti nello stesso giro due bug silenziosi: il ripiego del popup "Aggiungi alternativa" leggeva `a.g` mentre gli oggetti hanno `gDefault` (codice morto che sembrava funzionante), e il popup "Aggiungi alimento" salvava la categoria semaforo al posto della funzionale, con la conseguenza che un alimento assente da CREA contava **0 kcal** senza alcun errore a video.

Test 181 → **197**, tutti verdi (`s2-grammature-alternative.test.js`).

**✅ COLLAUDATA 26 lug 2026.** *(Prove originali: aprire un piano, cambiare la grammatura di un principale sia dal piano sia dal pannello Macros e verificare che le alternative si aggiornino allo stesso modo; controllare una cella olio/grassi, una di verdura e una con legumi sotto un cereale; generare un piano nuovo e verificare che le alternative arrivino già coerenti.)*

**Resta da valutare (fase 2, non urgente):** estendere i gruppi semaforo così che "Frutta secca & Semi" e "Olio & Condimenti" siano intercambiabili nel menu "+ Aggiungi alternativa" — oggi l'avocado e la frutta secca nella cella dell'olio ci arrivano solo tramite l'AI, non si possono aggiungere a mano. ~30 min. **Sonnet · Low · OFF.**

**SCHEDA:** Stato: **CHIUSA 25 lug 2026, COLLAUDATA 26 lug** (equivalenza sui carboidrati verificata nel popup alternative: riso 60g · crackers 75g · frisella 40g · pasta integrale 75g · gnocchi 150g, con i semafori corretti) · Priorità: Alta · Categoria: Generatore piani / grammature · Dipendenze: nessuna · Autonomia: L2 — le regole di equivalenza sono decisioni cliniche, prese da Fabrizio e non dedotte dal codice.

---

### P122 — L'obiettivo del paziente: dal peso deciso a mano al traguardo derivato ✅ **CHIUSA E COLLAUDATA 26 lug 2026** (nata 25 lug 2026, 5ª sessione — tutte e 5 le tappe chiuse + 5 correzioni post-collaudo)

> 🔧 **Correzione del titolo (verificato 4 ago 2026).** Questo titolo diceva «Tappa 1 chiusa, tappe 2-5 aperte»: era **il testo più vecchio della voce**, rimasto fermo al momento in cui la scheda è nata. Contraddiceva il corpo della voce stessa — le tappe 2, 3, 4 e 5 sono tutte marcate «✅ CHIUSA» qui sotto, la riga **«P122 COMPLETA»** sta ~38 righe più in basso, e la SCHEDA in fondo dice **«CHIUSA E COLLAUDATA 26 lug 2026»** con il collaudo in studio su paziente reale. Confermato dalla Guida modello/effort in cima al file, dove P122 è già barrata come chiusa e collaudata il 26 lug 2026. Il titolo è stato allineato al resto; **nessun contenuto delle tappe è stato tolto**.

**Origine:** in visita Fabrizio chiede al paziente "qual è il tuo obiettivo?", ma nell'app quella risposta vive solo come testo libero (`p.obiettivo`), mentre il numero che guida tutto (`p.pesoTarget`) lo digita lui a mano. Sua domanda diretta: chi dovrebbe deciderlo — lui, il paziente, il Peso Ideale InBody o il BMI? Analisi completa nel doc di progetto `NutriGest_Obiettivo_Ragionamento.md`.

**Diagnosi:** "obiettivo" oggi è **tre cose schiacciate in una**: la motivazione del paziente, l'indicazione clinica e il traguardo operativo delle prossime 8-12 settimane. Nessuna delle quattro opzioni proposte regge da sola: deciderlo lui non è riproducibile né trasferibile a un altro professionista (e l'app va venduta); farlo decidere al paziente porta aspettative sistematicamente irrealistiche (Foster 1997: il "peso dei sogni" sta intorno a −30%, e persino il peso "deludente" resta sopra a ciò che i trattamenti ottengono → abbandono al 4°-6° mese); il Peso Ideale InBody **non usa la massa magra che la macchina ha appena misurato**; il BMI è statistica di popolazione. La strada giusta è che **il peso non si decida ma si derivi** dalla % di grasso obiettivo, con ruoli separati: il medico fissa il **corridoio** (soglie, ritmo, durata dei blocchi), il paziente sceglie **dove stare dentro il corridoio**, l'app fa i conti e registra chi ha deciso.

**✅ TAPPA 1 CHIUSA 25 lug 2026 — il motore del traguardo.**
1. `calcolaTraguardoComposizione` (pura): due scenari — massa magra conservata e quota del calo persa come magra (default 20%, regolabile: 10-15% con proteine alte e pesi, 25-30% senza allenamento). Il traguardo è una **fascia**, non un punto.
2. Soglie di grasso essenziale **per sesso** (M: blocco <6%, avviso <10% · F: blocco <14%, avviso <20%): il 10-12% abituale di Fabrizio è una soglia maschile, l'equivalente femminile sta sul 18-22%. Senza sesso in anagrafica il motore si ferma e spiega perché.
3. `_traguardoScrivi`: unico punto di scrittura, storico delle revisioni che non si sovrascrive mai, `p.pesoTarget` come specchio derivato (proiezione P115, PDF, contesto AI invariati).
4. UI nel box riferimenti della scheda Macros; i chip esistenti declassati a "solo per confronto" con scritto perché.

**✅ F5-salvaPaz chiusa nello stesso commit** *(rinominata da «F5» il 4 ago 2026: la sigla F5 era già usata per la vittoria gratuita PostgREST — v. nota di collisione nei findings trasversali)**:** `salvaPaz` preservava dal paziente esistente solo una **whitelist** di campi, ferma a prima delle ultime funzioni — salvare l'anagrafica cancellava in silenzio `p.percorso` (P115), `p.refertiSangue` (P118), `p.richiesteAnalisi` (P116), `p.consuntivo` e `p.creato`. Risolto nel punto di scrittura con `_pazPreservaCampi` (si riporta per costruzione tutto ciò che il form non produce), non allungando la lista. Dettaglio e lezione nel CHANGELOG.

Test 197 → **212** (`s2-traguardo-composizione.test.js`).

**✅ TAPPA 2 CHIUSA 25 lug 2026 — la domanda in visita, strutturata.** Sezione 🎯 nel tab Dati del modal (che ricrea anche il campo `p-obiettivo`, sparito dal markup: ogni salvataggio lo azzerava — bug **F6**, v. CHANGELOG): categoria, motivo, **aspettativa del paziente registrata anche se irrealistica**, scadenza personale, importanza/fiducia 0-10. Scrittura in `obiettivoPercorso.paziente` senza toccare clinico/storico, data che resta quella della prima dichiarazione finché il contenuto non cambia. Confronto aspettativa ↔ corridoio nel pannello 🎯 (divario quantificato, lato ambizioso che si ribalta in massa), avviso "importanza alta / fiducia bassa → traguardi comportamentali", blocco OBIETTIVO DEL PAZIENTE nel contesto AI con la riga di divario. Test 212 → 225 (`s2-obiettivo-paziente.test.js`).

**✅ TAPPA 3 CHIUSA 26 lug 2026 — modelli di periodizzazione + riallinea.** `_percorsoGeneraFasi` (pura): 4 modelli (ricomposizione / dimagrimento a cicli / massa / mantenimento-salute) con le regole cliniche codificate — deficit mai oltre 12 settimane, mantenimento 4 tra i blocchi, stabilizzazione 6 prima della massa, guardia a 8 cicli. Ritmo = TDEE × %fase ÷ 7700, lo stesso della proiezione P115. Le fasi generate sono fasi normali (modificabili una per una); la generazione chiede conferma prima di sostituire fasi esistenti; senza traguardo manda al pannello 🎯. **⏩ Riallinea a oggi**: il piano trasla con ancora sull'ultima pesata e si riprende esattamente dal giorno-fase dell'interruzione (fissato da test); il badge "fuori dalle fasi" è diventato "⏸ Il piano è rimasto indietro — capita in tutti i percorsi veri". Test 225 → 237 (`s2-percorso-generatore.test.js`).

**✅ CORREZIONI POST-COLLAUDO — 26 lug 2026.** Il primo collaudo sul campo (note in `NutriGest_P122_Collaudo_e_Correzioni.md`) ha trovato **due errori di modello, non di calcolo**:
1. **Il motore non sapeva cos'è la ricomposizione.** Conosceva solo massa magra costante o in calo: puntare al 9% di grasso veniva letto come "dimagrire 6.1 kg" anche su chi deve *perdere grasso e mettere muscolo*. Su 83 kg con 70 di magra, al 9%: magra ferma → 76.9 kg, +2 → 79.1, +4 → 81.3, +6 → **83.5** (peso invariato, obiettivo raggiunto). Ora esiste il modo `ricomposizione` (`peso = (magra + guadagno)/(1−T)`, default +2 kg), **prescelto dalla categoria dichiarata nella Tappa 2**, e il pannello mostra grasso/magra/peso invece di "da perdere X kg".
2. **Referti InBody incoerenti + quarta occorrenza del pattern "due fonti per lo stesso dato".** Un referto con peso 83, magra 70 e %grasso 10 produceva «massa grassa 13 kg (10%)»; e una sola riga dell'app derivava la FFM dalla percentuale mentre tutto il resto legge il campo `m` («FFM 74.7» in alto, «calcolato su FFM (70 kg)» in fondo alla stessa schermata). Ora la % è sempre derivata dalla massa magra usata, l'incoerenza viene **dichiarata con entrambi i traguardi possibili** (avviso, non blocco — scelta di Fabrizio), e la FFM ha una fonte sola. Non è cosmetico: al 9% il traguardo passa da 76.9 a 82.1 kg a seconda del dato usato.
3. Confronto aspettativa: riconosce le **direzioni opposte** (pesa 83, ne vuole 86, il traguardo lo porta a 79) guardando il peso attuale e lo scenario in uso, non il centro della fascia.
4. Etichette riscritte («quanto del calo è massa magra») e messaggio corretto per quota 0 (i due scenari *coincidono*, non "non calcolabile").
5. Traguardo scritto a mano nel campo: il disallineamento con quello clinico viene dichiarato, con il pulsante per registrarlo come scelta manuale.
Test 237 → **254** (`s2-traguardo-correzioni.test.js`).

**✅ TAPPA 4 CHIUSA 26 lug 2026 — traguardi multipli, condizione di uscita, chiusura con esito.** Promossa a necessaria dal collaudo: in ricomposizione il peso può non muoversi affatto mentre il percorso funziona.
- `p.obiettivoPercorso.traguardi[]`: sette tipi (% grasso, massa grassa, massa magra, peso, girovita, esame del sangue, **comportamento**), ognuno col valore attuale letto dai dati esistenti, partenza fotografata alla creazione, progresso 0-100% e verso dedotto dove serve. Dato mancante → "non disponibile", mai un numero inventato.
- **Comportamentali**: unico tipo senza misura automatica, si segnano ✓/✕ a mano. Libreria scelta da Fabrizio: passi · allenamenti · sonno · alcol · verdura · sgarri · acqua. Sono l'unica vittoria disponibile in un mese storto.
- **Condizione di uscita** della fase (% grasso / peso / massa magra): quando scatta l'app **suggerisce e basta** — scelta esplicita contro l'accorciamento automatico, fissata da un test che verifica che il piano non cambi di una virgola.
- **Chiusura fase con esito** 🔒: fotografa peso, % grasso e massa magra del giorno; riapribile.
- Bug corretto nello stesso giro: `_percorsoGet` ricostruiva la fase con i soli tre campi originari, quindi condizione/stato/esito sparivano per chi leggeva dalla normalizzazione (stessa famiglia di F5-salvaPaz).
Test 254 → **270** (`s2-traguardi-multipli.test.js`).

**✅ TAPPA 5 CHIUSA 26 lug 2026 — la vista paziente.** Il preset esisteva dalla P115 ma spegneva solo strati del grafico: ora è una modalità vera che cambia cosa si racconta. Tre riquadri — *Dove sei adesso* (in fase di massa **il peso non compare**, al suo posto i chili di muscolo), *Cosa hai già ottenuto* (vittorie **dall'inizio del percorso**, con la frase per la ricomposizione: "il peso è praticamente lo stesso, ma hai perso 2.6 kg di grasso e messo 3 kg di muscolo") e *Adesso* (fase in corso, settimane che restano, traguardo di **questa** fase e non quello a otto mesi) — più i traguardi della Tappa 4 con le barre. Spariscono editor, generatore, proiezione tecnica, condizioni, riallineo, strati e legenda tecnica. In fase di massa la linea della massa magra si **accende** (il vecchio preset la spegneva: era il contrario di ciò che serve). Il messaggio WhatsApp eredita le variazioni di composizione e due istruzioni esplicite all'AI: costruire sul risultato di composizione quando il peso è fermo, e **non citare il peso** in fase di aumento. Test 270 → **283** (`s2-vista-paziente.test.js`).

**P122 COMPLETA** — 5 tappe + 5 correzioni post-collaudo in due giorni. Resta il collaudo in studio su pazienti veri.

**✅ Collaudo in studio fatto il 26 lug 2026** su un paziente reale con 7 referti InBody e nessuna analisi del sangue: tutte e cinque le tappe e le cinque correzioni funzionano. Verificata anche la degradazione pulita del traguardo di tipo *esame* su un paziente senza referti del sangue.

**Regole permanenti di questa voce:** (a) il traguardo si ricalcola a ogni nuovo InBody ma l'app **propone, non riscrive** — nessun cambiamento silenzioso su un dato clinico; (b) le soglie di grasso restano sesso-dipendenti; (c) tutti i campi nuovi sono opzionali: un paziente senza traguardo funziona esattamente come prima.

**SCHEDA:** Stato: **CHIUSA E COLLAUDATA 26 lug 2026** — 5 tappe + 5 correzioni, provata in studio su paziente reale (Mariano, 7 referti InBody, nessuna analisi del sangue: verificata anche la degradazione del traguardo di tipo esame). Percorso generato giudicato clinicamente corretto. · Priorità: Alta · Categoria: Percorso clinico / obiettivi · Dipendenze: P115 (timeline, per la tappa 3), P118 (referti datati, per i traguardi di laboratorio della tappa 4), P50 (app paziente, solo per l'aderenza) · Autonomia: **L0** sulle soglie di grasso essenziale (sicurezza clinica, le decide Fabrizio), L2 sul resto.

---

### P123 — Le strade per arrivare al traguardo (nata e chiusa 26 lug 2026, 6ª sessione)

**Origine:** durante il collaudo di P122, davanti al pannello 🎯: *"senti io non riesco a capirlo"*. E la richiesta vera subito dopo: *"fare previsioni è difficile… la cosa utile è che, una volta scritta la percentuale a cui punta, mi dai un consiglio su quante calorie dovrebbe assumere, e magari più soluzioni, una più aggressiva e una più lenta… la parte che mi interessa di più è la programmazione nel lungo periodo."*

**La scoperta che semplifica tutto:** i chili di **grasso** da togliere non dipendono quasi per niente dal muscolo che il paziente metterà. Su Mariano al 12%: muscolo fermo → −2.8 kg di grasso, +2 kg di muscolo → −2.6 kg. **Due etti**, contro 2.2 kg di differenza sul peso finale. La previsione sul muscolo, che Fabrizio non vuole fare, è quindi anche irrilevante per ciò che va programmato: quanto deficit e per quanto tempo. Il muscolo si **misura al controllo**.

**✅ CHIUSA 26 lug 2026.**
- Blocco **🛣 Come ci arrivi** sotto il pannello 🎯: `kg grasso/sett = deficit × 7 ÷ 7700`, `settimane = grasso ÷ ritmo`. Tre strade standard decise da Fabrizio (**−10 / −15 / −20%**) più campo libero. Per ognuna: calorie, deficit, ritmo, settimane, data di arrivo. Guardrail: 1% del peso a settimana, target sotto il metabolismo basale, oltre 12 settimane → "spezzare in cicli".
- **«Usa»** imposta il regime energetico e propone di riscrivere le fasi su quel ritmo: `_percorsoGeneraFasi` accetta `{pctDeficit}`. Traguardo, calorie e programmazione diventano una cosa sola.
- **La data che conta**: con la scadenza personale della Tappa 2, dice dove sarà a quella data ("nemmeno la strada più decisa ci arriva — sarà intorno al 12.5%").
- **Pannello 🎯 reso leggibile**: via le etichette *ottimista/realistico* (in ricomposizione erano girate al contrario — "ottimista" era lo scenario senza muscolo), via la parola *Fascia*, avvisi in riquadro solo se richiedono una decisione.
Test 290 → **301** (`s2-strade.test.js`).

**Resta da fare — la parte chetogenica.** In keto i protocolli sono definiti in **kcal assolute** con bande proprie (PSMF 400-800, VLCKD 600-800, LCKD 800-1500; Mediterranea e WKD in %), e la domanda non è "quanto ci mette" ma **"quanto può durare"**. Servono: le durate massime per protocollo (nel codice ci sono già come testo di avviso: PSMF 2-4 settimane, sotto-basale 8-12), e la proposta di ciclo keto → uscita graduale (P47, già implementata) → mantenimento quando il tempo necessario supera la durata. Rinviata per scelta di Fabrizio. **Autonomia L0:** durate e limiti sono decisioni cliniche sue.

**SCHEDA:** Stato: **CHIUSA E COLLAUDATA 26 lug 2026 (parte bilanciata) · parte keto aperta** — parte keto **rinviata una seconda volta la sera del 26/7** su richiesta esplicita di Fabrizio ("la voglio fare più in là"): resta com'è scritto sopra, con l'avviso in pagina al posto delle strade. Il cerchio "misura al controllo" che questa scheda annunciava è stato chiuso da **P127**. · Priorità: Alta · Categoria: Percorso clinico / programmazione · Dipendenze: P122 (traguardo e scadenza personale), P115 (fasi) · Autonomia: L0 su ritmi e guardrail.

---

### P126 — Il contesto AI citava i campi che il motore TDEE scarta (nata e chiusa 26 lug 2026, coda 7)

**Origine:** una delle due "cose promesse e non fatte" segnate in cima alla roadmap semplice, nate parlando il 26/7.

**Il problema:** il blocco Attività di `costruisciContestoPaziente` passava al ragionamento clinico *"passi · tipo · intensità · ore/sett"*. Ma dal motore MET additivo quei campi vengono **scartati** quando esistono i dati migliori: con un'attività specifica selezionata il MET viene da quella (Circuit training = 8 MET) e non dalla griglia tipo×intensità; con sedute e minuti compilati le ore effettive sono `3 × 36 min = 1,8 h/sett`, non le 3 del campo generico. L'AI riceveva quindi un profilo di allenamento che il calcolo non aveva usato, e commentava numeri diversi da quelli su cui erano tarati i macro che aveva davanti.

**✅ CHIUSA 26 lug 2026.** Il contesto ora racconta la scomposizione vera (NEAT dai passi + eventuale bonus lavoro · MET usato e la sua provenienza · ore EFFETTIVE col conto che le produce · EAT · TEF · somma = TDEE) e, in una riga separata, **"Dichiarato ma NON usato dal calcolo"** con il motivo di ogni scarto e l'istruzione di non commentarlo come carico allenante — ma di segnalarlo se contraddice i dati usati. Un campo dichiarato e inutilizzato resta informazione clinica: si toglie dal posto sbagliato, non si nasconde.

**La scelta che regge nel tempo:** i numeri **non si ricalcolano** nel contesto. `calcolaTDEE` espone ora `oreEffSett`, `oreEffGiorno`, `fonteOre` e `fonteMet`, e il contesto li legge. Ricalcolarli avrebbe creato la seconda fonte che diverge alla prima modifica del motore — la famiglia di bug F4/P118/P120. Un test confronta la stringa scritta con l'output di `calcolaTDEE`. Test 350 → 356 (`s2-contesto-attivita.test.js`).

**SCHEDA:** Stato: **CHIUSA 26 lug 2026 — da collaudare** · Priorità: Alta · Categoria: Ragionamento clinico AI / motore TDEE · Dipendenze: P7 (motore MET), P114 (sedute×minuti, lavoro, orario) · Autonomia: L2 (nessuna soglia clinica: si dichiara ciò che il calcolo già fa).

---

### P127 — La verifica al controllo (nata e chiusa 26 lug 2026, coda 7)

**Origine:** la seconda "cosa promessa e non fatta", e la più richiesta nella pratica: *"quando torna il paziente, l'app dovrebbe dirti quanto muscolo ha messo davvero dall'ultimo controllo e se il ritmo reale è più lento o più veloce della strada scelta, proponendo di ritararla"*. È il pezzo che chiude il cerchio di P123: lì si è deciso di **non prevedere** il muscolo perché la previsione è difficile ed è anche irrilevante per programmare — il muscolo si **misura al controllo**. Questa voce è quella misura.

**✅ CHIUSA 26 lug 2026.** Blocco 🔎 *"Com'è andata davvero"* in **due posti** (scelta di Fabrizio: pannello 🎯 sopra le strade + scheda Percorso), generato da una sola funzione: il tasto che ritara le calorie compare solo dove il campo delle calorie è in pagina, e in vista paziente il blocco non compare affatto. Dice: cosa è cambiato (grasso, massa magra, muscolo scheletrico, peso, % grasso) col ritmo settimanale · cosa era atteso a quelle calorie e se il reale è in linea (±20%), più lento o più veloce · il consumo reale che quel calo implica, con la proposta di ritaratura · quanto manca **al ritmo reale** e se la data che conta per il paziente regge · una riga sul cammino dall'inizio quando i referti sono ≥3.

**Le scelte di metodo — tutte per non inventare numeri:**
- Il **"previsto"** viene dal deficit **realmente prescritto** in quel tratto (media pesata sui giorni degli slot di `macrosStorico`), non dal regime impostato oggi: confrontare il calo di maggio col regime di luglio darebbe uno scarto finto. Il regime attuale è solo un ripiego, e il riquadro lo dichiara.
- Il ritmo si legge sul **grasso**, non sul peso (acqua e glicogeno sono peso).
- Le due misurazioni vengono dallo **stesso `_misuraDaReferto`**, estratto da `_traguardoMisura`: leggere il referto vecchio da `peso−grassa` e quello nuovo dal campo `m` produrrebbe un delta **di metodo, non del paziente**.
- La **ritaratura** si propone solo con ≥21 giorni fra i referti e ≥60% del tratto coperto da un target salvato; sotto quelle soglie un "consumo misurato" è rumore travestito da numero. E **propone, non applica**: scrive nel campo calorie, il salvataggio resta esplicito.
- Sotto le tre settimane avverte che la massa magra è in buona parte acqua; in regime non in deficit non parla di velocità di calo ma di massa magra.

**Soglie decise in questa sessione (rivedibili, sono cliniche):** tolleranza ±20% · tratto minimo leggibile 7 giorni · minimo 21 giorni per la ritaratura · copertura minima 60%. Fabrizio non ha scelto l'intervallo di confronto ("la soluzione migliore"): implementato **ultimo referto vs precedente** come riga principale — è il tratto su cui quelle calorie sono state davvero prescritte — con il cammino complessivo come riga di contesto. Test 356 → 370 (`s2-verifica-controllo.test.js`).

**SCHEDA:** Stato: **CHIUSA 26 lug 2026 — da collaudare** · Priorità: Alta · Categoria: Percorso clinico / controllo · Dipendenze: P122 (traguardo, scadenza personale), P123 (le strade), P120 (storico InBody ordinato), P114 passo 4 (TDEE osservato: stessa aritmetica) · Autonomia: **L0** sulle soglie (tolleranza, giorni minimi, copertura) — sono decisioni cliniche di Fabrizio.

---

### F9 — Due tabelle di regole colore attive insieme, e il pulsante "🔄 Ricalcola" applicava quella sbagliata (aperta e chiusa il 26 lug 2026)

**Come è saltata fuori:** chiudendo la Scoperta #5 il controllo finale ha trovato due nomi corretti (`Maiale arista`, `Vitellone tagli magri`) ancora presenti nel file, ma **fuori** dal blocco appena sistemato. Erano in una seconda tabella.

**I fatti (com'erano prima della chiusura):**
- `REGOLE_SEMAFORO_ALIMENTI` (15 condizioni, guidata dalle **checkbox** `p.checkSemaforo`) era il sistema vivo, validato clinicamente e coperto dai test: 0 nomi orfani.
- `REGOLE_SEMAFORO` (19 condizioni, marcata DEPRECATA, guidata dal **testo libero** `p.patologie`) era **ancora eseguibile**: 118 occorrenze su 42 nomi che il DB non contiene, e una scala di colori tutta sua (`grigio_scuro_1/2`, `celeste_1/2`).
- `resetSemaforoAuto` — il pulsante **"🔄 Ricalcola"** — cancellava TUTTI i colori automatici (compresi quelli del sistema nuovo) e chiamava solo `_applicaRegoloSemaforoLEGACY`, mai `applicaRegoloSemaforo`.

**Cosa succedeva in pratica:** un paziente colorato dalle 15 condizioni validate, premendo "🔄 Ricalcola", perdeva quei colori e riceveva quelli dedotti dal campo testuale `p.patologie` — che nel flusso attuale è spesso vuoto, quindi il risultato può essere **nessun colore**, senza un avviso. Stessa famiglia di F4/F5-salvaPaz: una seconda fonte che sopravvive e vince in silenzio.

**Il danno peggiore, scoperto analizzando i consumatori:** le schermate riconoscevano entrambi i vocabolari di colore, ma prompt AI, validatore del piano e avvisi allergeni **solo `grigioScuro`**. Un alimento marcato dal motore vecchio si vedeva grigio a schermo ed era invisibile ai controlli — e restava lì, perché `applicaRegoloSemaforo` ripuliva solo i suoi due colori. Il pulsante era il sintomo; questa era la malattia.

**Le 9 condizioni esclusive** (stitichezza, gonfiore, menopausa, ciclo abbondante + 5 interazioni con i farmaci) non sono state buttate: **P129** le riscrive da zero.

**✅ CHIUSA 26 lug 2026 (coda 9).** Decisione di Fabrizio: **cancellare**, non migrare — "erano 19, siamo arrivati a 15 ma fatte bene e validate". Eliminati `REGOLE_SEMAFORO` (565 righe), `_applicaRegoloSemaforoLEGACY` e `selTuttiAl` (codice morto che scriveva sui colori). Un solo vocabolario (`_SEM_COLORI_AUTO`), `applicaRegoloSemaforo` che ripulisce tutti e sei i colori, migrazione idempotente `_semaforoMigraPaziente`/`_semaforoMigraTutti` nei tre punti d'ingresso dei dati (cache locale, blob dal server, import di backup), pulsante 🔄 Ricalcola sul sistema valido e riquadro che elenca le condizioni davvero spuntate. `p.regolaAttive` resta sui dati ma non è più né scritto né letto. Test 382 → 394 (`s2-semaforo-fonte-unica.test.js`, 12 test: fra questi la prova che l'esclusione, prima invisibile a `_alimentiEsclusiPaziente`, dopo la migrazione esiste).

**Il dettaglio che ha deciso la gravità:** le schermate riconoscevano entrambi i vocabolari, ma prompt AI, validatore del piano e avvisi allergeni **solo `grigioScuro`**. Un alimento marcato dal motore vecchio si vedeva grigio ed era invisibile ai controlli. Il pulsante era il sintomo, non la malattia.

**Verificato sul campo dopo il deploy:** sui 38 pazienti reali `p.regolaAttive` è vuoto ovunque — quel campo lo scriveva solo il motore vecchio, quindi non era **mai girato** su questi dati: rischio armato e mai scattato, nessun piano da rigenerare per F9. (Il difetto che invece riguardava tutti è quello della cache, qui sotto.)

**Bonus della stessa famiglia, corretto qui:** `_pianoCacheKey` leggeva `p.alimentiVerdi`/`alimentiRossi`/`alimentiEsclusi`, tre campi mai scritti da nessuna riga → il semaforo non entrava nella chiave della cache e rigenerare un piano dopo aver cambiato i colori restituiva quello vecchio. Ora la chiave contiene l'impronta reale di `p.alimenti`.

**SCHEDA:** Stato: **CHIUSA 26 lug 2026 — da collaudare** · Priorità: Alta · Categoria: Semaforo clinico · Dipendenze: nessuna · Autonomia: L2 (la decisione clinica — cancellare invece di migrare — l'ha presa Fabrizio). **Seguito: P129.**

---

### P129 — Le nove condizioni da riscrivere (aperta 26 lug 2026)

**Origine:** la chiusura di F9 ha eliminato la tabella vecchia. Nove delle sue condizioni **non hanno equivalente** fra le 15 validate, e sono clinicamente utili: non sono state buttate, vanno riscritte da zero.

**Le nove:** `stitichezza` · `gonfiore/meteorismo` · `menopausa/perimenopausa` · `ciclo abbondante (carenza di ferro)` · e le **cinque interazioni con i farmaci**: `metformina` (B12, latticini, alcol) · `levotiroxina` (calcio, soia, fibre a distanza dalla compressa) · `statine` (**pompelmo**) · `anticoagulanti warfarin/coumadin` (**vitamina K**: verdure a foglia) · `cortisone cronico` (sodio, zuccheri, potassio, calcio).

**Perché non si copiano e basta:** le liste originali avevano 118 nomi che il DB alimenti non contiene, comprese le voci decisive — il `Pompelmo` delle statine **non esiste in tabella**, quindi quella regola era muta proprio dove serviva. Materiale di partenza recuperabile da git: `git show a1251c5:index.html` (blocco `REGOLE_SEMAFORO`, righe ~8254-8761).

**Come farle, quando si farà:**
1. Una condizione alla volta, liste riviste da Fabrizio con le fonti — il test `s2-regole-nomi-alimenti` fa da rete: un nome che il DB non contiene rende rossa la suite.
2. Gli alimenti mancanti si aggiungono al DB (pompelmo, sale, acciughe, sardine, semi di sesamo/girasole, menta…), come già fatto nella coda 8.
3. Nuove checkbox accanto alle 15 attuali. Per i farmaci, **proposta da valutare**: l'app legge `p.farmaci` e **propone** di accendere l'interazione ("ho letto 'Eutirox': accendo levotiroxina?") — propone, non applica, come traguardo e strade. Così non si torna a regole che si attivano da sole per una parola in un campo di testo.
4. Attenzione alle sovrapposizioni: `gonfiore` aveva 16 grigi su 20 già dentro `all-fodmap` — forse non serve una condizione a sé.

**SCHEDA:** Stato: **Da fare** · Priorità: Alta · Categoria: Semaforo clinico · Dipendenze: F9 (chiusa) · Autonomia: **L0** — liste cliniche e interazioni farmacologiche le decide Fabrizio.

---

### P128 — Colorazione automatica quando il database alimenti diventerà grande (aperta 26 lug 2026)

**Origine:** domanda di Fabrizio subito dopo la saldatura della Scoperta #5: *"quando inizierò a ingrandire la lista degli alimenti col codice a barre, quegli alimenti futuri come faremo a capire se in base alla patologia dobbiamo colorarli grigio scuro, celeste o lasciarli normali?"* Domanda giusta al momento giusto: il meccanismo attuale (liste di nomi propri, 15 condizioni) regge a 278 alimenti scritti a mano e **non regge** a migliaia di prodotti industriali. Allungare le liste non è la strada.

**La direzione discussa (da confermare quando si parte):**
1. **Regole sui numeri dell'etichetta** per le patologie metaboliche: sodio, zuccheri, grassi saturi, fibra per 100 g arrivano insieme al codice a barre. Una regola diventa "sodio > X g/100 g → grigio per l'iperteso". Vale da sola su ogni prodotto futuro. **Le soglie sono decisioni cliniche di Fabrizio, una volta sola.**
2. **Allergeni dichiarati** (obbligatori per legge) per glutine, lattosio, frutta a guscio, soia: coprono da soli le regole di intolleranza — oggi le peggio messe.
3. **Categoria come rete di sicurezza** quando i numeri mancano (un prodotto in "Insaccati & Salumi" eredita il grigio dell'insaccato). Grossolana ma meglio del nulla.
4. **Le liste di nomi restano solo come eccezione esplicita**, non come meccanismo.

**Il punto di sicurezza, più importante del resto:** oggi la casella bianca significa due cose diverse — "valutato e va bene" e "non l'ho mai guardato" — e a schermo sono identiche. Con 278 alimenti curati a mano passa; con migliaia di prodotti diventa il rischio principale dell'app, perché un alimento mai valutato sembrerà approvato. Serve un **quarto stato "non valutato"**, visibile, prima di aprire il DB al codice a barre.

**Non copribile dai numeri:** nichel, FODMAP, purine, ossalati non stanno in etichetta e non si deducono. O una tabella per ingrediente-base, o restano gestiti a mano — e finché sono a mano, i prodotti nuovi vanno marcati "non valutato" su quelle condizioni, non bianchi.

**⚠️ DIPENDENZA CORRETTA IL 5 AGOSTO 2026.** Questa scheda diceva «dipende da P90». È sbagliato:
P90 è il `FoodRowEditor` (come una riga alimento+grammi entra in una ricetta) e non c'entra col
catalogo. Ciò che P128 aspettava era **il codice a barre e il record unico, cioè P110 e P108** —
chiusi il 13 luglio 2026. **La voce era sbloccata da tre settimane senza che nessuno lo sapesse.**

**DECISIONI PRESE DA FABRIZIO IL 5 AGOSTO 2026** (ragionamento completo nel documento di progetto
`NutriGest_P128_Alimenti_Etichetta_Ragionamento.md`):
1. Lo stato di valutazione è **per condizione**, non per alimento — e non si compila, **si deriva**:
   manuale (vince sempre) → automatico (se la regola ha trovato il dato) → altrimenti «da valutare».
   Nessuna migrazione dati, nessun campo nuovo: il buco è calcolato.
2. Nel piano AI un alimento «da valutare» **si propone ma si marca**, e la segnalazione arriva nella
   verifica clinica (P61). Non si esclude.
3. La ciambella della scheda alimento rappresenta la **percentuale delle calorie** (C×4, P×4, G×9),
   non dei grammi: quella in grammi schiaccia i grassi e non si confronta col target.
4. Si parte dal **raccogliere i dati**, prima di qualsiasi vista.

**LE 15 CONDIZIONI, per quanto l'etichetta può dirne** (chiavi reali di `REGOLE_SEMAFORO_ALIMENTI`):
- *dai numeri:* `pat-ipert` (sodio), `pat-diabete` (zuccheri), `pat-lipidi` (saturi), `pat-irc`
  (parziale: potassio e fosforo su OFF sono rari);
- *dagli allergeni dichiarati:* `all-glutine`, `all-lattosio` — **con il correttivo `gluten-free` /
  `lactose-free`**, altrimenti un delattosato risulta vietato al paziente per cui è fatto;
- *a mano per sempre (nove):* `all-nichel`, `all-fodmap`, `pat-uricemia`, `pat-ossalati`, `pat-ibs`,
  `pat-reflusso`, `pat-tiroid`, `csp-gravidanza`, `csp-allattamento`.
Nove su quindici non si coloreranno mai da sole: è la ragione per cui «da valutare» deve esistere.

**TAPPA 1 ✅ FATTA IL 5 AGOSTO 2026** — raccolta allargata: la chiamata a Open Food Facts chiede
tutti i campi utili, `_offEstraiEtichetta` produce una scheda d'etichetta di forma costante, il
record la conserva in `etichetta` (additiva, nessuna migrazione), e il riquadro del barcode dichiara
a schermo cosa è arrivato **e cosa no**. 19 test nuovi, suite a 685. Nova e Nutri-Score raccolti ma
**mai clinici**. Racconto nel CHANGELOG del 5 ago 2026 (6/6).

**ADDENDUM 5 AGO 2026 (sera), da domanda di Fabrizio:** «non è meglio distinguere le voci *non
contiene* da *nessuno l'ha ancora compilata*?». Sì, e si può: il segnale che decide **non è un
bollino di completezza ma la lista degli ingredienti**, perché è da quella che Open Food Facts
ricava gli allergeni. `_offStatoAllergene` ha tre valori — `contiene` / `assente` / `incompleta` —
e in dubbio resta su `incompleta`. `completeness` e `states_tags` raccolti come corroborazione ma
la regola non ci si appoggia (`states_tags` non è confermato nella documentazione ufficiale).
Raccolto anche `nutrient_levels`: **controprova** delle soglie della tappa 3, mai sostituto.

**TAPPA 2 ✅ FATTA IL 5 AGOSTO 2026** — la scheda alimento (`_schHtml`, modale `mo-alim-scheda`,
pulsante 🍽 su ogni riga della sezione Alimenti, anche sui CREA perché è sola lettura). Ciambella in
percentuale di **calorie**, interruttore 100 g / porzione, i quattro numeri col metro delle soglie
**dichiarate provvisorie a schermo**, allergeni a tre stati, valutazione delle 15 condizioni per
famiglia col contatore. Non tocca dati e non entra in nessun calcolo. 18 test nuovi, suite a 710.
> **Difetto clinico trovato da un test:** uno yogurt delattosato risultava **vietato** all'intollerante
> al lattosio, perché dichiara il latte fra gli allergeni e la regola guardava l'allergene prima della
> dichiarazione «senza lattosio». Ora la dichiarazione «senza» viene **prima**. Vale identico per il
> pane senza glutine certificato con «tracce di frumento».

**TAPPA 3 — DECISIONE DEL 5 AGOSTO 2026: si adottano le soglie del semaforo britannico (UK FSA),
per 100 g, CONSAPEVOLMENTE PROVVISORIE.** Sale basso ≤0,3 / alto >1,5 · zuccheri ≤5 / >22,5 ·
saturi ≤1,5 / >5. Non sono soglie cliniche: sono soglie da scaffale. Si adottano lo stesso perché
**un alimento valutato con una soglia grossolana è meglio di un alimento che nessuno ha guardato** —
che è il difetto vero nel momento in cui il database cresce col codice a barre. La provenienza e la
provvisorietà sono **dichiarate a schermo** nella scheda alimento, e un test lo verifica.

**IL RAGIONAMENTO CHE HA PORTATO ALLA DECISIONE** (5 ago 2026, documenti nel progetto Claude
`NutriGest_P128_Soglie_Metodo.md` e `NutriGest_P128_Come_Fanno_Gli_Altri.md`):
- Fabrizio: *«NutriGest colora gli alimenti perché il nutrizionista scelga con più facilità, però la
  scelta ultima è sempre del nutrizionista»*. Se il colore è **un aiuto e non un verdetto**, la
  precisione della soglia conta molto meno: si sta ordinando una lista, non misurando.
- Come lo fanno gli altri: Yuka/Nutri-Score danno un voto **uguale per tutti**, senza condizioni
  cliniche; Fig lavora sugli **ingredienti** con 50.000 relazioni dieta-ingrediente; **Monash FODMAP**
  — l'unico rigoroso — misura in laboratorio e usa soglie **sulla porzione, non sui 100 g**; il
  software professionale per dietisti in gran parte **non affronta il problema**.
- **Nessuno di loro ha uno stato «non l'ho ancora valutato»**: è la parte più preziosa e più rara di
  questa voce, ed è quella che protegge il semaforo esistente quando il database cresce.

> ### ⏳ P128b — RIVALUTARE LE SOGLIE (aperta il 5 ago 2026, nessuna fretta)
> Le soglie UK FSA sono un punto di partenza dichiarato tale. Da riaprire **dopo aver visto abbastanza
> prodotti veri**, con due strade candidate:
> 1. **Quota del budget giornaliero per porzione** (la strada consigliata):
>    `(valore per 100 g × grammi di porzione ÷ 100) ÷ budget giornaliero`, con budget da fonte
>    autorevole (OMS: sale <5 g/die, saturi ≤10 % dell'energia, fibra ≥25 g/die). Tre soli numeri di
>    soglia per tutte le condizioni, **si adatta al paziente attraverso il TDEE** che l'app ha già, e
>    `gDefault` esiste già in ogni record: non serve nessun dato nuovo.
> 2. **Mostrare la quantità invece del colore** (idea di Fabrizio, 5 ago): *«una porzione porta il 34 %
>    del sale della giornata di questo paziente»*. **Non richiede nessuna soglia**: elimina del tutto
>    la decisione più difficile, resta personalizzato, e si dice al paziente a voce.
>
> **Come si rivaluta, quando si rivaluta:** far girare le soglie candidate su tutto il catalogo e
> guardare la **distribuzione** (se colora il 60 % il grigio smette di significare qualcosa; se colora
> il 2 % non protegge nessuno), poi leggere i **20 alimenti appena sopra e i 20 appena sotto**. Se fra
> i grigi compare l'olio extravergine o il salmone, la soglia è sbagliata **a prescindere da quanto è
> autorevole la fonte**. Trappola nota: l'etichetta dichiara zuccheri **totali**, l'OMS parla di
> zuccheri **liberi** — una soglia sui totali colora di grigio lo yogurt bianco e la frutta.
> *Priorità: Bassa. Autonomia: L0. Non bloccante: le soglie attuali funzionano e sono dichiarate.*

**TAPPA 4 ✅ FATTA IL 5 AGOSTO 2026** — il semaforo legge anche l'etichetta. `applicaRegoloSemaforo`
ha una seconda sorgente (`_semApplicaEtichette`) che, per i soli alimenti scansionati, riversa i
verdetti di `_semEtichettaValuta` negli **stessi contatori** delle regole per nome: tooltip, avvisi
allergeni, esclusioni del generatore e PDF non sono stati toccati e funzionano già.
Perimetro: lattosio e glutine dagli allergeni dichiarati, sodio/zuccheri/saturi dalle soglie della
tappa 3. Le altre dieci condizioni restano fuori. **Regola non negoziabile: `null` non è «va bene»** —
un'etichetta muta non produce mai un celeste. Ricalcolo immediato sul paziente aperto al salvataggio
di un alimento. 14 test nuovi, suite a 724.

**TAPPA 5 ✅ FATTA IL 5 AGOSTO 2026** — il «da valutare» è visibile dove si sceglie. Il semaforo
tiene traccia della **copertura** (quali condizioni hanno ricevuto un verdetto, da regola per nome,
da etichetta o da colore manuale); ciò che resta scoperto va in `p.nonValutati` e la lista alimenti
mostra il badge **«? N»** col dettaglio nel tooltip e una riga di riepilogo in testa.
> **La riga di confine che tiene in vita il segnale:** il «da valutare» vale **solo per gli alimenti
> che non vengono dalle tabelle CREA-INRAN**. Sui CREA le liste di nomi sono state costruite
> guardando proprio quel catalogo: l'assenza dalla lista del nichel è una *decisione*, non un buco.
> Senza questa riga sarebbero 10 condizioni × 278 alimenti tutte da valutare, e il segnale morirebbe
> il giorno stesso. Un colore manuale chiude la questione: è la firma del nutrizionista.
8 test nuovi, suite a 732.

**SCHEDA:** Stato: **In corso** — tappe 1, 2, 3 (provvisoria), 4 e 5 fatte; resta: 6 marchio nel piano AI (**L0**) · Priorità: Alta · Categoria: Semaforo
clinico / dati alimenti · Dipendenze: **P108 e P110, entrambe chiuse** · Autonomia: **L0** su soglie
nutrizionali e significato del bianco.

---

# VALUTAZIONI APERTE — verdetti del CTO

- **Ricette fit (#2):** non cancellare, ARCHIVIARE: tag `archiviata` + filtro default che le nasconde. Cancellare dati per fare ordine è sempre la scelta sbagliata. → 20 min dentro P82/P80.
- **"Test da sforzo" (#17):** tagliare. Nessuno ha saputo dire cosa sia in tre roadmap: se una voce non sopravvive alla domanda "che problema risolve?", non merita la quarta.
- **Posizionamento (#18):** adottare il claim in forma MDR-safe: *"il gestionale che genera il piano con l'AI **e lo verifica contro il profilo clinico del paziente, sotto il controllo del professionista**"*. Diventa vero il giorno in cui P61 va live — che è un altro motivo per farla per prima.
- **Posizione competitiva esplicita (C3 della revisione Fable 5) ⚠️ DA RIVALUTARE (aggiunta dopo):** NutriGest non compete con Practice Better/That Clean Life sulla gestione dello studio (agenda, fatturazione, telehealth — terreno dove perderebbe), ma su profondità clinica + generazione AI verificata. Conseguenza dichiarata: NON inseguire feature-parity gestionale; integrare dove serve (es. export calendario) e concentrare lo sforzo sul core clinico. Non era stata portata nella prima fusione Fable5→Roadmap come posizione strategica a sé (solo il lato claim/MDR era stato recepito sopra) — riportata qui per essere ridiscussa insieme al posizionamento quando si arriva a P52/P53, non prima.

---

## CHIUSURA — le 5 cose che cambierei domattina

> **Stato (8 lug):** il punto 1 (P78) è chiuso; i punti 2-5 restano validi.

1. **P78 prima di tutto** (mezza giornata): senza rete, ogni voce clinica è un salto senza corda.
2. **Tombstone dentro P64**: il bug di resurrezione è il più grave non scritto in nessun documento.
3. **P55 come refactor (getTargetAttivi), non come banner**: un'ora in più oggi, una classe di bug in meno per sempre.
4. **P90 riprogettata come componente unico** ingredienti/celle: è il gesto più frequente dell'app e oggi ha due implementazioni, di cui una a textarea.
5. **Le decisioni-lampo da 10-30 minuti** (P65/P51 hosting, P67-T1 region UE, P71-G1 gauge, P96 screenshot): quattro incertezze che evaporano in un'ora totale.

## Scoperte tecniche chiave (da non dimenticare)

1. **FX / generatore sono 2 cose diverse** (dal 25 giu 2026, P16, commit 84e776a). `avviaFX` (max_tokens 1400) = UNA chiamata che produce in un solo output la scheda macro+composizione+parere (ex-F1) **e** i flag clinici (ex-F3); il contesto (costruisciContestoPaziente) viaggia una volta sola. Prima erano due chiamate parallele F1(900)+F3(450) con contesto duplicato (Promise.allSettled). Il **piano alimentare** resta una chiamata **separata** (chiamaGeneraPiano → costruisciPrompt, max_tokens 12000).
2. **Il vero buco del P20** era il **generatore del piano** (costruisciPrompt), che ignorava emotivo/farmaci/patologie/analisi — NON F1/F3. ✅ Risolto.
3. **Input duplicato (P16) — RISOLTO 25 giu 2026 (84e776a):** F1 e F3 inviavano lo stesso contesto due volte; ora `avviaFX` lo invia una sola volta. Risparmio sull'input, output invariato.
4. **Cache piano (90gg) + hash deterministico:** difesa token principale, da preservare ESATTAMENTE.
5. **Nomi alimenti regole** devono combaciare esatti con le chiavi DB (`trovaChiaveAlimento`) o sono ignorati in silenzio. ✅ **SALDATA 26 lug 2026 (coda 8):** erano **32 nomi** a vuoto (`Nduja` sconsigliata in 6 condizioni e mai colorata, `Maiale arista` invertito in 4 liste, `Dado da brodo` per il celiaco, `Mozzarella Protinella` per il lattosio). Corretti i refusi, aggiunti 7 alimenti al DB, sostituiti i nomi INRAN coi tagli veri, senape spostata fra gli sconsigliati del nichel. Il letterale è ora `REGOLE_SEMAFORO_ALIMENTI` a livello globale e `s2-regole-nomi-alimenti.test.js` (12 test) **fa fallire la suite** al primo nome inesistente. **Resta valido come regola di scrittura** — e va ripensato del tutto quando il DB crescerà col codice a barre: v. voce "Colorazione automatica su DB grande" sotto.
6. **6 stati colore automatici** (grigioScuro, celeste, grigio_scuro_1/2, celeste_1/2) NON sono scelte del medico. Solo si/verde/arancione/rosso sono manuali.
7. **P26 ✅ COMPLETATO 25 giu 2026 (c9fab21):** l'ancora finale NON è "TARGET MEDICO" nell'output FX, ma "TARGET FINALE" nel riassunto post-raffinamento (`_ragRiassunto`) — necessario perché il riassunto incorpora eventuali correzioni della chat. Stesso fix applicato anche al fallback del generatore (bug gemello non previsto inizialmente).
8. **Twemoji 14.0.2 (P23-bis):** i codepoint emoji con variation selector (`-fe0f`) esistono su Twemoji solo per varianti con tono di pelle o genere specifico. Il file base è il codepoint nudo (`1f3cb.png`). Verificare sempre contro il catalogo reale — un 404 silenzioso non genera errore, semplicemente l'emoji non compare.
9. **jsPDF `doc.text(..., {baseline:'middle'})`** è più robusto di un offset empirico per centrare verticalmente testo rispetto a elementi disegnati sulla stessa riga — da preferire nel PDF.
10. **Popup costruiti a mano con `position:fixed` proprio sono invisibili a qualsiasi bonifica centralizzata basata su `.overlay`/`.modal`.** Nell'app esistono 4 popup così (`popup-add-cat`, `popup-add-alt`, `popup-ric`, `popup-ricetta-composta`). **Regola:** ogni nuovo popup riusa `.overlay`/`.modal` standard o va registrato negli helper `ngChiudiModale`/`ngChiudiPopupCoppia`.
11. **Pattern bug "reset di stato senza aggiornare la UI dipendente" (P27):** ogni volta che si resetta una variabile di stato globale, verificare se esiste una funzione "render label/UI" dipendente e chiamarla subito dopo.
12. **Pattern bug "chiave scritta con un nome, letta con un altro" (fix NaN grassi):** quando due strutture dati rappresentano lo stesso concetto con chiavi diverse (`g100` vs `g`), il punto di conversione è dove i refusi si nascondono per mesi — audit mirato ogni volta che si tocca quel ponte.
13. **Pattern "calcolo parallelo duplicato che diverge dalla logica reale" (P34):** quando una UI "di anteprima" ricalcola dati che un'altra funzione userà per l'azione vera, farla puntare alla STESSA funzione sorgente (helper unico `_setupPianoTargets`), mai una copia locale.
14. **Gli id dei checkbox patologie/allergie/speciali sono CONDIVISI** tra campo testuale legacy e `checkSemaforo` (BLOCCO 17, commit 5a0721f): ogni nuova UI che tocca quei checkbox deve rispettare l'ordine "prima setXFromStr, poi checkSemaforo" e il merge in `salvaPaz` — dettaglio nel Contesto (STRUTTURA DATI → p.checkSemaforo).
15. **I Pointer Events non sono simulabili in jsdom** (barra giorni BLOCCO 16, riordino ricette BLOCCO 17): i drag&drop si verificano SOLO a mano in browser, su desktop e iPhone.
16. **parseJSONSicuro "ripara" chiudendo le parentesi** (revisione Fable 5): riparazione cosmetica invariata; dal 7 lug 2026 P62 aggiunge un confronto STRUTTURALE (giorni/pasti attesi vs ottenuti) sopra questa riparazione. Dal 7 lug 2026 (sessione serale, commit 676927e) **P77 ha sostituito il percorso primario** con tool-use/JSON schema vincolato (garanzia strutturale a monte); parseJSONSicuro resta attivo SOLO sul ramo di fallback legacy, previsto per la settimana di campo — da rimuovere insieme al blocco FORMATO OUTPUT del prompt nel commit di chiusura fallback.

---

## Principi operativi

- **Una modifica alla volta**, spiegata riga per riga prima di eseguire.
- **Prima di ogni modifica, dichiarare modello/effort consigliato** (vedi "Guida modello/effort" in apertura).
- Codice sempre da GitHub main a inizio sessione (mai chiedere upload).
- Modifiche delicate (dati pazienti, prompt AI, salvataggio) → passaggio dedicato verificato.
- Commit: blocco unico copia-incollabile su una riga.
- "Last save wins by timestamp" → ora **tra TDEE e FX**.
- Cache 90gg e hash deterministico: preservare esattamente.
- Nomi alimenti nelle regole: match esatto col DB.
- **Aggiornare i file (roadmap + contesto) solo a modifica chiusa e testata** — e sempre secondo la REGOLA FONDAMENTALE in testa: la voce esce da qui ed entra nel Contesto nello stesso momento.
- **Modifiche di rendering/layout estese:** dopo l'implementazione, verificare con un test di rendering reale (jsPDF in Node o equivalente) prima del commit — soprattutto quando più funzioni annidate condividono un fattore di scala.
- **Lavoro da due computer:** `git pull` sempre prima di iniziare; idealmente un dispositivo alla volta (fine sessione → push → cambio). Il punto debole storico era il push parallelo senza sync nel mezzo — da P69 (chiusa 9 lug 2026) è visibile anche a livello dati, con dialogo di risoluzione invece di sovrascritture silenziose.

### Procedura "una chat per sessione di lavoro" (introdotta 22 giugno 2026)

> Obiettivo: chat brevi (meno token, più gestibili) con roadmap+contesto come unica memoria persistente tra una chat e l'altra.

1. **Dentro la chat:** si lavora normalmente, una modifica alla volta, commit Git ad ogni feature completata (come da regole d'oro nel contesto).
2. **A fine sessione**, Fabrizio chiede esplicitamente l'aggiornamento di roadmap + contesto. Claude:
   - riparte dalla versione di roadmap/contesto già presente nel project knowledge (non da zero, non rigenerando tutto);
   - applica **solo le modifiche puntuali** relative a quanto fatto in quella sessione, con `str_replace` — mai una riscrittura integrale del documento;
   - **include sempre il numero di commit Git** di ogni modifica descritta, così la chat successiva può verificare con certezza, scaricando da GitHub main, che il codice corrisponda a quanto dichiarato;
   - applica la REGOLA FONDAMENTALE: voce rimossa da qui = funzionalità inserita nel Contesto, nello stesso aggiornamento.
3. **Fabrizio scarica entrambi i file aggiornati e li salva in DUE posti:** Desktop (copia di lavoro) e **project knowledge** (sovrascrivendo — passo obbligatorio: la chat successiva legge solo da lì).
4. Fabrizio può cancellare la chat appena chiusa: nulla si perde, roadmap e contesto ne contengono già la sintesi completa con riferimento al commit.
5. **Nuova chat:** Claude legge la versione fresca di roadmap+contesto dal project knowledge e riparte da lì; se serve, verifica lo stato reale scaricando da GitHub main e confrontando col commit citato.

**Punto debole conosciuto:** se al passo 3 il ricaricamento nel progetto viene saltato, la chat successiva riparte da file vecchi e le modifiche "non esistono" per Claude finché non vengono raccontate di nuovo.

---

## Materiali che Fabrizio invierà al momento

- **P99 (ex P22-materiale):** screenshot InBody (grafici da migliorare).
- **P4:** questionario anamnesi originale.
- **P100:** 2-3 referti in cui il grasso viscerale viene letto male.
- **P101:** un referto di bilancia non-InBody per il primo test di compatibilità.

---

# ARCHIVIO — ragionamento CTO delle voci chiuse

> Voci completate per intero e uscite dalla pianificazione attiva (REGOLA FONDAMENTALE). Il ragionamento CTO originale è conservato qui perché "c'è SEMPRE un modo di sapere perché è stata presa una decisione". Lo stato del codice, i commit e le note di sessione sono nel CHANGELOG e nel Contesto.

### P113 — Una sola procedura di sessione (unificazione rinnovo token) ✅ CHIUSA E COLLAUDATA 21 dicembre 2026 (commit `57f5375`)
**Descrizione:** quattro punti diversi del codice rispondono alla stessa domanda "sei collegato? rinnova il token": `assicuraTokenValido` (sync, timer ogni 30 min), `_aiTokenPerProxy` (chiamate AI), `verificaSessioneEAvvia` (avvio), `_aiPronto` (guardia UI). Tutti usano lo stesso refresh_token **monouso**: due rinnovi concorrenti (es. timer + generazione piano) sono una gara; dentro la finestra di tolleranza di Supabase va bene, fuori il secondo fallisce. Prima di P66c il fallback diretto mascherava l'esito; ora un fallimento sarebbe visibile.
**Soluzione:** una sola funzione di rinnovo con "lucchetto" anti-concorrenza (chi arriva mentre un rinnovo è già in corso ne attende l'esito invece di lanciarne un altro); le altre diventano involucri sottili; buffer unificato a 120s.
**15 dic 2026 — il caso previsto si e' visto:** salvando un piano da un PC di lavoro, `piani` ha risposto 401 / `42501` (RLS) due volte; al secondo tentativo, a token rinnovato, il salvataggio e' riuscito. Nessun dato perso, ma e' esattamente la gara di rinnovo descritta qui. **Prossima voce dopo il collaudo di P71.**
**21 dic 2026 — implementata (CHANGELOG):** rinnovo unico in `rinnovaSessioneConRefreshToken`; pass controllato prima di ogni scrittura su Supabase (guardia meccanica nel test `s2-sessione-scaduta`); piani rifiutati che non spariscono piu' (`ng_piani_non_inviati`); senza rete il «resta connesso» non si cancella. Collaudata da Fabrizio su Safari/Mac il 21 dic 2026 (CHANGELOG).
**SCHEDA:** Stato: ✅ **Chiusa e collaudata** (21 dic 2026, commit `57f5375`) · Priorità: **Alta dal 15 dic 2026** (era Media: sono comparsi errori di sessione durante l'uso) · Categoria: Robustezza/Auth · Dipendenze: nessuna (post P66c) · Modello: Fable piano, Sonnet esecuzione · Autonomia: L1 con test verdi prima/dopo · Origine: indagine del 18 lug 2026.

### P71 — Storage locale → IndexedDB ✅ CHIUSA E COLLAUDATA 21 dicembre 2026 (G1+G3, commit `f55a6ad`)
**STATO AL 20 DIC 2026 (leggere prima del resto della scheda, che e' il ragionamento di luglio).** La misura che G1 doveva fornire e' arrivata dai fatti: Safari si fermava a 36-42 pazienti ("quota exceeded"), e un paziente creato sul Mac non e' mai arrivato su Supabase perche' l'eccezione di `saveLocal()` fermava il push. Fatti insieme G1 (avviso rosso `#ng-salva-ko`, contatore `#ss-mem`) e G3 (db in IndexedDB, migrazione verificata, `saveLocal()` che non lancia mai). **G2 (compressione) saltato di proposito**: toppa che rimanda il limite. Dettaglio, test e rollback nel CHANGELOG del 20 dic 2026 (sera). Collaudata da Fabrizio su Mac e iPhone il 21 dic 2026 (CHANGELOG).
**L'APPROCCIO ORIGINARIO:** migrare l'intero db a IndexedDB con layer di compatibilità e migrazione automatica.
**LA CRITICA DEL CTO:** è la voce più "da manuale" della roadmap, e per questo sospetta: **nessuno ha misurato**. Se i referti non vengono persistiti come base64 nel blob, il db reale potrebbe pesare 300KB e la migrazione essere ingegneria per un problema inesistente. In compenso l'impatto nascosto è concreto: IndexedDB è async → il boot dell'app diventa async → tutto il flusso di init (login, load, render) va rivisto.
**LA SOLUZIONE OTTIMIZZATA:** tre gradini, si sale solo se i numeri lo chiedono. (G1 — oggi, 20 min: gauge `JSON.stringify(db).length` in Impostazioni + warning non-silenzioso al 60% dei ~5MB + verifica: i base64 dei referti finiscono nel blob? Se sì, smettere subito di persistirli è la vera correzione). (G2 — se >2MB: compressione LZ-string sul valore localStorage: 3-5× di pista con 30 righe e zero cambi di architettura). (G3 — se cresce ancora o arriva P48: IndexedDB con wrapper async e boot rivisto). La roadmap parte da G3: si parte da G1.
**FOCUS COMPONENTI COINVOLTI:** Frontend/storage; G3 tocca il boot (rischio init).
**SCHEDA:** Stato: ✅ **Chiusa e collaudata** (21 dic 2026, commit `f55a6ad`) · Priorità: Alta (era Bassa→Media; i dati hanno deciso) · C: 1/2/4 per gradino | I: 3 | R: 1/1/4 · Modello: Sonnet (Bassa) G1-G2; Fable (Alto) G3 · Autonomia: L1.

### P145 — La scheda InBody alla PRIMA misurazione ✅ CHIUSA 30 luglio 2026 (5ª sessione)
**IL PROBLEMA (portato da Fabrizio con uno screenshot di un paziente nuovo):** su un paziente con una sola misurazione la scheda InBody non mostrava **nessun grafico**. Tutti e sei i riquadri erano costruiti dentro un unico `if(hasMulti)` (`sorted.length>=2`), e restavano a video solo la silhouette segmentale e la tendina delle misurazioni.
**LA DIAGNOSI:** `hasMulti` era diventato una scorciatoia per "abbiamo abbastanza dati", ma i sei grafici non hanno lo stesso fabbisogno. Quattro raccontano un PERCORSO e con un punto solo non hanno nulla da disegnare: *Composizione nel tempo* misura la variazione dal basale (con un referto sono tre zeri), *Ritmo* e *Qualità* lavorano sui periodi e un periodo è la distanza fra due referti, la *curva* dell'adiposità è una curva. Ma gli altri due sono FOTOGRAFIE di un referto: la *composizione a barre* (l'Analisi Peso-Muscolo-Grasso del referto InBody) e soprattutto **G5 «Peso · Muscolo · Grasso»** (P133), la cui funzione `_ibGrForme(ib,w)` riceve **una** misurazione e non la serie. Il grafico più utile alla prima visita era l'unico che alla prima visita non si vedeva — e non per un vincolo, ma per il punto del file in cui era stato scritto.
**LA LEZIONE GENERALIZZABILE:** una condizione di guardia scritta per un gruppo di funzioni tende ad assorbire tutto ciò che viene aggiunto dentro quel gruppo, anche ciò che non le appartiene. Quando si aggiunge un riquadro a un blocco condizionale, la domanda non è "sta bene qui?" ma **"questa condizione parla anche di lui?"**.
**LA SOLUZIONE SCELTA (opzione B di tre mostrate a Fabrizio in un mockup a confronto):** i tre riquadri che reggono con un punto solo escono da `if(hasMulti)` — G5, la composizione a barre (con un ramo "barra unica" che si allarga e porta i nomi delle fette di fianco invece che nel tooltip), e l'adiposità centrale che alla prima misurazione mostra i **righelli clinici** (`_ibRighello`, componente già esistente) al posto della curva. I quattro longitudinali restano dentro.
**DECISIONI DI FABRIZIO (30 lug 2026):** (a) scheda "prima visita" completa, non il solo G5; (b) quando `ib.rif` manca, il riquadro **dice perché** e invita a reimportare il PDF, invece di sparire; (c) etichette corte «Peso / Muscolo / Grasso» al posto del taglio automatico alla prima parola.
**FOCUS COMPONENTI COINVOLTI:** Frontend, scheda InBody. Nessun cambio di struttura dati, nessuna migrazione.
**SCHEDA:** Stato: ✅ Chiusa 30 lug 2026 · Baseline `047f135` · Suite 410/410 · Priorità: Alta (difetto visibile a ogni paziente nuovo) · C: 2 | I: 4 | R: 1 · Autonomia: L1.

### P87 — Centro comunicazione (WhatsApp/Telegram/email) ✅ CHIUSA 28 luglio 2026 (3 tappe in giornata)
**L'APPROCCIO ORIGINARIO:** punto unico canali, template, storico invii, invio PDF analisi via WhatsApp.
**LA CRITICA DEL CTO:** contiene una promessa impossibile a costo zero: "invio automatico" WhatsApp richiede la Business API (approvazioni, costi per conversazione, niente allegati arbitrari facili). Oggi esiste solo `wa.me` (apre l'app con testo precompilato: l'allegato lo fa l'utente). Se non lo si dice, la voce arriverà in sviluppo e morirà lì.
**LA SOLUZIONE OTTIMIZZATA:** scope onesto v1: tab "Comunicazione" nella scheda paziente = template variabilizzati ({nome},{link},{prossimo appuntamento}), bottoni wa.me/mailto, log invii unificato (oggi il log WA-AI vive già in localStorage: si consolida lì), e per "inviare le analisi": genera PDF + istruzione allega (o link P41 quando esiste). Telegram: fuori. Business API: si rivaluta con P50, non prima.
**FOCUS COMPONENTI COINVOLTI:** Frontend. Zero backend.
**PERCORSO A TAPPE (deciso 28 lug 2026, doc `NutriGest_P87_Comunicazione_Analisi.md`):** il valore non è la sezione ma il REGISTRO unificato degli invii, costruibile subito; la sezione è solo la vista finale.
- **Tappa 1 — FATTA (28 lug 2026, 2ª sessione):** registro unico `p.invii[]` (ordinato alla scrittura, cap 50), motore di invio riusabile `inviaMateriale` (estratto dai 3 livelli di `richInviaWhatsApp`, upload generalizzato `_materialeUpload`), primo cliente = bottone "📋 Invia elenco FODMAP" nell'intestazione scheda paziente (verde+data calcolato dal registro, non da flag). PDF generato dalle liste del semaforo.
- **Tappa 2 — FATTA (28 lug 2026, 3ª sessione):** ogni invio lascia traccia nel registro unico: piano (`apriWhatsApp` → tipo 'piano'), messaggi AI (click sul link → tipo 'ai'), e `p.richiesteAnalisi[]` MIGRATO in `p.invii[]` (tipo 'analisi', voci/n conservati; campo vecchio eliminato — F4). Migrazione idempotente per firma nei 3 punti d'ingresso dati (load, blob server, import — regola 12). 9 test nuovi (`s2-invii-registro.test.js`).
- **Tappa 3 — FATTA (28 lug 2026, 3ª sessione):** tab "📨 Comunicazione" = vista completa su `p.invii[]` con filtri per tipo + 5 template di serie variabilizzati ({nome},{cognome},{appuntamento} dal calendario reale via getEventi) + template personali in localStorage + anteprima modificabile + bottoni wa.me/mailto/copia, ogni azione registrata (tipo 'messaggio'). 7 test nuovi (`s2-comunicazione.test.js`).
**FUORI PERIMETRO (eredità):** passaggio dell'invio PIANO al motore a 3 livelli (richiede che `generaPDF` restituisca il doc: voce a sé se servirà); {link} paziente arriverà con P41; Business API si rivaluta con P50.
**SCHEDA:** Stato: **✅ CHIUSA (28 lug 2026)** — tutte e 3 le tappe fatte in giornata · C: 2 | I: 3 | R: 1 · Autonomia: L1.

### P111 — Chiarezza UI: medie settimanali su piano parziale ✅ CHIUSA 13 luglio 2026 (commit `737b790`)

**Origine:** 13 luglio 2026, Fabrizio ha segnalato macros che sembravano assurdi in un piano di test (115 kcal per un pasto di pollo+pasta, −96% dal target). Verificato: nessun bug nei dati o nel calcolo — la tabella "PRIME SCELTE / MEDIA PONDERATA" divide sempre per 6 giorni, e il piano aveva un solo pasto compilato su 6. I conti tornavano esattamente, ma la UI non comunicava che si trattasse di una media settimanale su un piano incompleto, e il numero risultante sembrava un errore invece che un dato corretto ma parziale.

**Il problema:** un nutrizionista che compila un piano un pasto alla volta (flusso normale di lavoro) vede numeri fortemente sottostimati finché non ha riempito tutti i giorni, senza alcun segnale che lo avvisi che è normale. Rischio concreto: prendere per buono (o rifiutare come bug) un numero che invece dipende solo da quanti giorni sono ancora vuoti.

**Soluzione implementata (commit `737b790`):** come da soluzione minima proposta — `giorniCompilati`/`pianoParziale` calcolati dentro `calcolaMacrosPiano` senza alterare il calcolo della media; badge "(parziale: N/M gg)" e avviso giallo in `renderBadgeMacrosReali` quando il piano è incompleto. Dettaglio tecnico completo nel CHANGELOG (voce 13 lug 2026, sessione serale).

**SCHEDA:** Stato: ✅ Chiusa (commit `737b790`) · C: 1 | I: 3 | R: 1 · Modello: Sonnet, Low/Medium, Thinking OFF · Autonomia: L1.

### P106 — Blindare/rimuovere `rls_auto_enable()` ✅ CHIUSA 13 luglio 2026
**L'APPROCCIO ORIGINARIO:** la funzione `public.rls_auto_enable()` (SECURITY DEFINER) è eseguibile da `public` e da utenti loggati senza restrizioni (2 warning del Security Advisor Supabase, visti 12 lug 2026). È la funzione che ha acceso la RLS sulle tabelle in autonomia in passato. Da decidere con Fabrizio: (a) `REVOKE EXECUTE` a public/authenticated lasciandola solo per uso manuale da service_role, o (b) `DROP FUNCTION` se non serve più (RLS ormai stabile su tutte le tabelle sync).
**Motivo:** una funzione SECURITY DEFINER eseguibile da chiunque loggato è superficie d'attacco non necessaria — se contiene logica che tocca lo schema/permessi, un utente autenticato potrebbe invocarla.
**ESITO REALE E CHIUSURA:** (b) DROP scartata dopo verifica: `DROP FUNCTION` ha fallito con errore `2BP01` — un **event trigger attivo `ensure_rls`** (su evento `ddl_command_end`) dipende dalla funzione e la richiama automaticamente ogni volta che viene creata una nuova tabella in `public`, accendendole subito la RLS (`ispezione codice: EXECUTE format('alter table if exists %s enable row level security', ...)`). Eliminarla avrebbe disattivato questo automatismo, lasciando le tabelle future scoperte fino a intervento manuale — rischio peggiore del warning originale. Applicata quindi (a) **REVOKE**, con un irrobustimento aggiuntivo per il secondo warning (search_path mutabile):
```sql
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM anon;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM authenticated;
ALTER FUNCTION public.rls_auto_enable() SET search_path = pg_catalog, public;
```
Verificato sul campo: creata una tabella di prova (`_test_rls_p106`) dopo la revoca, confermato `relrowsecurity = true` (l'automatismo funziona ancora, non passa dai permessi EXECUTE utente), poi tabella rimossa. Nessun file applicativo modificato (`index.html` non referenzia mai questa funzione) — operazione puramente lato Supabase, nessun commit Git.
**SCHEDA:** Stato: **CHIUSA** · Priorità: Media · Categoria: Sicurezza · Modello: Opus/Fable (High), Thinking ON — permessi DB.

### P68 — Push incrementale (dirty tracking) ✅ CHIUSA (commit `5487754` + `97f0d53`, 9 lug 2026)
**L'APPROCCIO ORIGINARIO:** set di id sporchi, push solo di quelli, reset a successo, coerenza con `_syncPendingFail`.
**LA CRITICA DEL CTO:** giusto, ma sottovaluta il punto operativo: `save()` è chiamato in ~47 punti e molti non sanno QUALE paziente hanno toccato. Se si prova a istruire tutti i call-site in un colpo, si introduce il bug opposto (modifiche non pushate = perdita dati silenziosa: rischio peggiore del problema di partenza).
**LA SOLUZIONE OTTIMIZZATA (implementata):** `save(pazId?)` retro-compatibile: senza argomento → comportamento storico invariato (push completo, ancora usato da `importa` e dall'eliminazione definitiva paziente); con argomento → marca dirty in `window._dirtyIds` e pusha il set dopo debounce 2s (raffiche di save → 1 POST per id coalescato). Meta-record (`meta_collections`, `__alimenti_custom`, `__modelli_rotazione`, `__concetti_educativi`) trattati come id sporchi normali via `_pushRigaPerId`. Reset del set SOLO a 2xx per-id (un fallimento non azzera gli altri). Migrati 44/47 call-site (parte 2, Sonnet Medio): i 3 rimasti anonimi sono voluti. Telemetria temporanea `p68SaveAnon` per censire eventuali save() anonimi residui non previsti.
**NON INCLUSO (residuo, vedi F3 sotto):** retry automatico con backoff esponenziale sugli id falliti e indicatore "N modifiche in attesa" — questo pezzo resta la voce a sé stante più in basso nella roadmap (ex-P89, coda offline), che ora si appoggia al dirty-set già persistito in memoria da P68 invece di doverne creare uno nuovo.
**FOCUS COMPONENTI COINVOLTI:** Frontend/sync. Zero DB.
**SCHEDA:** Stato: ✅ Chiusa (meccanismo + migrazione call-site) · Priorità: Media (Alta >30 pazienti) · C: 3 | I: 4 | R: 3 (perdita dati se sbagliato) · Modello: Fable 5 (Alto, meccanismo) + Sonnet (Medio, migrazione call-site) · Autonomia: L0 sul meccanismo, L1 sui call-site.

### P69 — Conflitti multi-dispositivo (updated_at) ✅ CHIUSA (commit `eb52ece`, 9 lug 2026)
**L'APPROCCIO ORIGINARIO:** confrontare updated_at remoto vs ultimo pull; avvisare; scelta ricarica/sovrascrittura.
**LA CRITICA DEL CTO:** il confronto con "l'ultimo pull" richiede una mappa etag locale che invecchia male (pull rari). Più robusto e più semplice: chiedere al server la verità un attimo prima di scrivere.
**LA SOLUZIONE OTTIMIZZATA (implementata):** con P68 chiuso, il push per-id premette una `SELECT id,updated_at` dei soli id sporchi (una chiamata, payload minuscolo): se remoto > baseline locale (`p69Baseline` in localStorage, salvata a ogni pull/push riuscito per-record) → dialogo a tre vie: "ricarica loro / sovrascrivi (consapevole) / esporta la mia copia e ricarica". Niente merge per-campo (fuori scopo finché il blob è blob — onestà architetturale). Il caso "record assente remoto" con baseline nota = tombstone (P64) → non ricreato. Fail-open: un pre-check di rete fallito non blocca il salvataggio (torna al last-write-wins pre-P69, mai peggio). Record in conflitto restano "pending" fino a decisione (niente dialoghi ripetuti a ogni debounce).
**FOCUS COMPONENTI COINVOLTI:** Frontend/sync. Zero DB.
**SCHEDA:** Stato: ✅ Chiusa · Priorità: Media · C: 3 | I: 4 | R: 2 · Modello: Fable 5 (Alto) · Autonomia: L0.

### P105 — Fix sessione: RLS 42501 su sincronizzazione ✅ CHIUSA (commit `d32f6aa`, 12 lug 2026)
**Scoperta (non pianificata in roadmap, emersa da segnalazione utente):** `sincronizzaTutto()` falliva con `42501 — new row violates row-level security policy for table "pazienti"` dopo circa 1h di sessione aperta; i pull tornavano silenziosamente 0 righe. Verificato prima con query read-only su Supabase (`pg_tables`, `pg_policies`, `information_schema.columns`, `auth.users`) che lo schema NON era la causa: colonna `user_id` con `default auth.uid()` e `NOT NULL`, policy `owner_all_pazienti` (`ALL`, `USING`/`WITH CHECK` = `user_id = auth.uid()`) corrette e già presenti su tutte le tabelle sync. Escluso anche il sospetto iniziale (righe orfane su due `user_id` diversi): erano semplicemente due account distinti dello stesso Fabrizio (42 righe l'account principale, 2 righe un secondo account di test) — nessuna riga senza proprietario, tenuti volutamente separati, non uniti.
**LA CAUSA REALE (nel client, non nel DB):** `getSessioneSalvata()` cancellava da `localStorage` la sessione appena il suo `expires_at` risultava scaduto — perdendo con essa il `refresh_token` necessario a rinnovarla. Il rinnovo periodico/pre-sync (`assicuraTokenValido`, P29) non aveva quindi più nulla da rinnovare; `supaHeaders()` ripiegava in silenzio sulla chiave anonima; la richiesta arrivava a Supabase con `auth.uid()` NULL e la RLS (correttamente) la respingeva. Concausa: `sincronizzaTutto()` (il bottone "Sincronizza" premuto dall'utente) non chiamava affatto `assicuraTokenValido()` prima di scrivere, a differenza di `syncNow()` e del flush incrementale P68; e questi ultimi due ne ignoravano comunque l'esito (`await` senza controllo del valore di ritorno).
**LA SOLUZIONE (implementata):** (1) `getSessioneSalvata()` su token scaduto ritorna `null` ma NON cancella più il record in `localStorage` — il `refresh_token` resta disponibile al rinnovo; la sessione viene sovrascritta al login/rinnovo successivo e cancellata solo dal logout esplicito (`cancellaSessione`). (2) Nuovo guard `_garantiscoSessionePerSync()`: chiama `assicuraTokenValido()` e, se il rinnovo fallisce, avvisa l'utente ("Sessione scaduta — esci e rientra per sincronizzare") e ferma la scrittura invece di procedere in anonimo. (3) `syncNow`, `sincronizzaTutto` (che prima non aveva alcun controllo) e `_flushDirtyIds` (che ora libera correttamente `window._syncInFlight` se si ferma) chiamano il guard invece del vecchio `assicuraTokenValido()` non verificato. Verificato con `node --check` sul blocco script (17.651 righe, sintassi valida) + 9 asserzioni mirate in Node (sessione scaduta non cancellata/refresh_token preservato/guard ritorna false e avvisa se il rinnovo fallisce/ritorna true senza falsi allarmi se ok), tutte verdi. Confermato anche a mano dall'utente: uscire e rientrare ripristina il sync verde.
**FOCUS COMPONENTI COINVOLTI:** Frontend/auth/sync. Zero DB (schema e policy Supabase già corretti, non toccati).
**SCHEDA:** Stato: ✅ Chiusa · Priorità: Alta (bloccava la sincronizzazione multi-dispositivo) · C: 2 | I: 4 | R: 3 (autenticazione/dati pazienti) · Modello: Opus (High, Thinking ON) · Autonomia: L0.
**Nota per P66c:** la precondizione "qualche giorno di uso stabile in produzione col proxy" ora è finalmente osservabile — prima di questo fix il sync si rompeva in silenzio ogni ~1h e avrebbe mascherato eventuali fallback anomali del proxy AI nello stesso modo.
**Residui aperti dalla stessa sessione di scoperta (Security Advisor Supabase):** P106 (funzione `rls_auto_enable()` SECURITY DEFINER da blindare/rimuovere) e P107 (Leaked Password Protection da attivare) — vedi voci in PRIORITÀ 0b.

### P72 — SRI + versioni pinnate CDN ✅ CHIUSA 13 LUG 2026 (self-hosting)
**L'APPROCCIO ORIGINARIO:** integrity+crossorigin su Chart.js e jsPDF, versioni pinnate.
**LA CRITICA DEL CTO:** giusto, ma c'è un'opzione più pulita che la roadmap non considera: **self-hosting**. Due file .min.js copiati nel repo = zero terze parti a runtime, funziona offline, niente SRI da mantenere. Col repo privato (P65) non ci sono controindicazioni.
**COSA È SUCCESSO IL 9 LUG 2026:** tentativo di generare gli hash SRI (sha384) per i due tag `<script>` CDN. Bloccato da un limite d'ambiente, non da una decisione: `cdnjs.cloudflare.com` non è raggiungibile dalla rete del sandbox (403), e il tool di fetch web restituisce i JS come dato binario opaco, non hashabile localmente. Copiare un hash "riportato" da terzi è stato scartato come rischioso: esiste un bug noto e documentato (cdnjs/cdnjs discussion #14124) per cui l'hash pubblicato sul sito cdnjs a volte NON combacia col file realmente servito — un `integrity` sbagliato blocca silenziosamente lo script in produzione. Nessun codice modificato.
**COSA È SUCCESSO IL 13 LUG 2026 — CHIUSURA:** stesso blocco di rete su cdnjs (403, confermato di nuovo). Soluzione: le stesse identiche versioni (Chart.js 4.4.1, jsPDF 2.5.1) scaricate via **npm registry** (dominio raggiungibile dal sandbox), verificate una per una: dimensione file, hash sha384 calcolato localmente, stringa di versione dichiarata dentro al file stesso (corrispondenza esatta). Confermato che l'app non usa plugin extra (nessun `chartjs-plugin-*`, nessun `jspdf-autotable`), quindi i due file bastano da soli. Copiati in `vendor/chart.umd.min.js` e `vendor/jspdf.umd.min.js`, i due tag `<script>` ora puntano ai file locali. Hash sha384 annotati come commento HTML sopra ciascun tag. Verificato `node --check` dopo la modifica.
**FOCUS COMPONENTI COINVOLTI:** Frontend (2 tag script) + repo (nuova cartella `vendor/`).
**SCHEDA:** Stato: ✅ Chiusa · Priorità: — · C: 1 | I: 2 | R: 1 · Modello: Sonnet (Bassa) · Autonomia: L1.

### P59 — Marker 🍎 frutta per spuntini a sole celle ✅ CHIUSA — SCARTATA dopo test (commit `d3c50e0` → revert `177dce9`, 7 lug 2026)
**L'APPROCCIO ORIGINARIO:** estendere l'aggancio del marker al pasto (prima riga disponibile o riga sintetica).
**LA CRITICA DEL CTO:** la "riga sintetica" è vietata: inquinerebbe i DATI per aggirare un limite del RENDERER. Il flag frutta è per-pasto; è il disegno PDF che deve saperlo, non la struttura del piano.
**COSA È SUCCESSO:** implementata (riga sintetica "+ frutta"/emoji sotto il blocco celle quando `!hasRicette`, riuso di `getFruttaMarker`) e verificata via screenshot reale. Fabrizio ha segnalato che la riga è ridondante e confonde la lettura quando la cella è già un alimento-frutta esplicito con propria emoji (es. "🍎 Frutta mista 150g"). **Decisione di prodotto, non errore tecnico:** il marker frutta resta agganciato SOLO alle righe ricetta testuali. Revert completo di `measurePasto`/`drawPasto` (commit `177dce9`), comportamento tornato identico a prima di P59.
**FOCUS COMPONENTI COINVOLTI:** Frontend/PDF. Zero dati.
**SCHEDA:** Stato: ✅ Chiusa (scartata dopo verifica clinica) · Modello usato: Sonnet (Bassa) · Autonomia: L1.

### P60 — Separatore "+" tra ricetta ed emoji frutta ✅ CHIUSA (commit `17064c8`, 7 lug 2026)
**L'APPROCCIO ORIGINARIO:** "+" grigio attenuato tra testo e emoji.
**LA CRITICA DEL CTO:** nulla da criticare, solo da inchiodare i dettagli: colore = var testo terziario già in palette, allineamento con `baseline:'middle'` (Scoperta #9), e spaziatura che non sposti il wrapping delle righe lunghe.
**LA SOLUZIONE OTTIMIZZATA (implementata):** "+" disegnato in GRIGIO3 (160,160,160, stesso tono di "Alternative:") prima dell'emoji stagionale, emoji spostata della larghezza reale del "+" misurata con `measure()`. Applicato nel ramo ricette testuali di `drawPasto`; l'estensione al blocco celle (P59) è stata rimossa insieme al suo revert.
**FOCUS COMPONENTI COINVOLTI:** Frontend/PDF.
**SCHEDA:** Stato: ✅ Chiusa · Modello usato: Sonnet (Bassa) · Autonomia: L1.

### P55 — Sorgente unica target macros (`getTargetAttivi`) ✅ CHIUSA (commit `85b18ea`, 9 lug 2026)
**L'APPROCCIO ORIGINARIO:** banner pre-generazione se si entra nel ramo fallback; allineare la logica duplicata in `costruisciContestoPaziente`.
**LA CRITICA DEL CTO:** il banner cura il sintomo e "allineare la duplicazione" ammette di volerla mantenere. La causa è che funzioni multiple ricalcolano i target per conto proprio — pattern della Scoperta #13, già pagato una volta con P34.
**LA SOLUZIONE OTTIMIZZATA (implementata):** in fase di implementazione l'audit ha trovato **6 sedi duplicate** (non 2 come stimato), già divergenti tra loro su riferimento peso/FFM e g/kg personalizzati. Estratta `getTargetAttivi(p)` come sorgente unica: priorità (1) target salvato dal medico (`_getActiveMacrosTarget`, vince il più recente tra FX/TDEE) → fonte `fx`/`tdee`; (2) fallback canonico unificato (FFM/BMI≥25 + g/kg personalizzati, mai più hardcoded 1.8/0.9 ignorando i custom) → fonte `fallback`. Le 6 sedi (`costruisciContestoPaziente`, `_aggiornaAnteprimaCiclizzazione`, box macros generatore, `calcolaTargetsCiclizzazione`, `_setupPianoTargets`, `costruisciPrompt`) ora consumano tutte `getTargetAttivi`. Il blocco generazione senza target (BUG3 STEP2) resta **bloccante**, non solo avviso — più severo di quanto proponesse la scheda originale, mantenuto perché già collaudato; `costruisciPrompt` mostra ora un avviso visibile (non solo console.log) quando cade nel fallback. 24 test unitari/coerenza in JSDOM (P78), tutti pass.
**FOCUS COMPONENTI COINVOLTI:** Frontend (refactor 6 punti → 1 funzione). Zero dati modificati, solo lettura/calcolo.
**SCHEDA:** Stato: ✅ Chiusa · Modello usato: Fable 5 (Alto), Thinking ON · Autonomia: L0.

---

### P61 — Validatore clinico post-generazione AI ✅ CHIUSA (commit `ed1e3e9`, 7 luglio 2026)
**L'APPROCCIO ORIGINARIO:** dopo il parsing, scorrere celle e righe testuali contro allergie / alimenti rossi / esclusi; esito a 3 livelli (blocco/avviso/nota); pannello pre-salvataggio; riuso `NOMI_CANONICI`, `trovaChiaveAlimento`, semaforo.
**LA CRITICA DEL CTO:** l'impianto è giusto ma ha due buchi. (1) **Il problema vero non sono le celle, sono le righe testuali**: "Vellutata di zucca con crostini e semi" non matcha nessuna chiave DB — se il validatore salta ciò che non riconosce, dà un falso senso di sicurezza proprio dove il rischio è massimo. (2) Validare "post-generazione" è troppo tardi e troppo poco: il piano viene modificato a mano dopo (griglia, drag&drop, Pesca ricetta) e ogni modifica può reintrodurre un allergene. Un pannello una-tantum diventa teatro della sicurezza.
**LA SOLUZIONE OTTIMIZZATA:** una funzione pura `validaPiano(piano, p) → {violazioni[], copertura}` con **tre esiti per elemento**: conforme / violazione (tipo+gravità) / **non verificabile**. Le righe testuali passano da `_ngScomponiIngredienti` (già esiste, P33) per estrarre ingredienti e validare quelli; i token non riconosciuti alimentano il contatore di copertura, mostrato sempre ("verificati 31/36 elementi — 5 non verificabili"). La funzione gira: (a) post-generazione, (b) a ogni mutazione del piano (chiamata già centralizzata in `_aggiornaPianoBox`), (c) come gate prima di `generaPDF` e del salvataggio. Badge permanente sul piano (verde/giallo/rosso), pannello dettagli on-click con "vai alla cella". Allergene = blocco PDF con override esplicito motivato (registrato nel piano).
**FOCUS COMPONENTI COINVOLTI:** Frontend only (nessun DB, nessuna AI). Punti di innesto: `chiamaGeneraPiano` (post-parse), `_aggiornaPianoBox`, `generaPDF`. Zero nuove strutture: legge `p.checkSemaforo`, regole semaforo, esclusioni esistenti.
**SCHEDA:** Stato: ✅ **CHIUSA** (commit `ed1e3e9`, 7 lug 2026) · Priorità: era Alta (CRITICA) · C: 3 | I: 5 | R: 2 · Modello: Fable 5 (Ragionamento Attivo Alto) per la funzione + golden test; Sonnet (Media) per il pannello UI · Autonomia: **L0** sul motore, L1 sulla UI.
> 🔴 **CORREZIONE DI STATO (verificato 4 ago 2026).** Questa scheda ha detto «Stato: Da fare · Priorità: Alta (CRITICA)» per **quasi un mese dopo la chiusura**: è la divergenza più grave trovata dall'audit, perché una voce marcata CRITICA e da fare invita a rifare da zero un validatore clinico che è già in produzione. Verifica fatta al commit `c9fffac`: `grep -n "function validaPiano\|function validaGateExport" index.html` → **`validaPiano(piano, p)` e `validaGateExport(paziente, piano, onProceed)` esistono entrambe** in `index.html` (14 occorrenze complessive delle due sigle); esiste `test-suite/test/s2-valida-piano.test.js`; `grep -n "ed1e3e9" CHANGELOG.md` → *«P61 — Validatore clinico post-generazione (commit ed1e3e9), modello Fable 5»*, sessione pomeridiana del **7 luglio 2026**.
> **Il file si contraddiceva da solo:** più in alto, nei findings trasversali, la riga di riconciliazione dell'8 lug 2026 («**P78, P61, P62, P77 sono chiusi**») e il Blocco A («P78 ✅ → P61 ✅ …») davano P61 già chiusa. Fra scheda e riepilogo la regola del file dice che fa fede la scheda — e la scheda era quella sbagliata. Lezione: la regola «fa fede la scheda» protegge solo se la scheda viene aggiornata **nello stesso momento** in cui il commit entra nel CHANGELOG.

### P62 — Stop all'accettazione silenziosa di piani troncati
**L'APPROCCIO ORIGINARIO:** controllare `stop_reason`, distinguere riparazione cosmetica da troncamento sostanziale in `parseJSONSicuro`, log giorni/pasti attesi vs ottenuti.
**LA CRITICA DEL CTO:** corretto ma difensivo: cura il sintomo di un contratto debole (testo libero + riparazione). E "avvisa e rigenera tutto" butta via i giorni buoni già pagati in token.
**LA SOLUZIONE OTTIMIZZATA:** (1) `stop_reason==='max_tokens'` → mai salvare in silenzio; (2) confronto strutturale atteso/ottenuto (giorni richiesti, pasti attivi per giorno); (3) **rigenerazione delta**: se mancano i giorni 6-7, si richiedono SOLO quelli (il prompt già costruisce per-giorno) e si fondono — costo minimo, UX migliore; (4) persistere `stop_reason` + `usage` nel meta del piano (osservabilità, utile a P66 per i quota). La riparazione di `parseJSONSicuro` resta solo per virgole/spazi, mai per strutture mancanti. **Nota di sequenza:** se si fa P77 nello stesso blocco, metà di questa voce evapora (lo schema garantisce la struttura) — eseguirle insieme.
**FOCUS COMPONENTI COINVOLTI:** Frontend (parser + flusso generazione). AI Layer solo per la chiamata delta (riuso `chiamaGeneraPiano` con subset giorni).
**SCHEDA:** Stato: **CHIUSA** (verificata chiusa prima del 7 lug 2026, confermata da CHANGELOG sessione serale 7 lug 2026) · Priorità: Alta · C: 2 | I: 4 | R: 2 · Modello: Sonnet (Media); Fable se accorpata a P77 · Autonomia: L1. — *Nota di chiusura: implementata insieme a P77 (stessa superficie di codice, come previsto dalla Nota di sequenza). stop_reason==='max_tokens' non salva più in silenzio; confronto strutturale atteso/ottenuto su giorni e pasti attivi; rigenerazione delta sui soli giorni mancanti con fusione nel piano esistente; stopReason+usage+esito struttura persistiti nel meta del piano. Verificato in `chiamaGeneraPiano` (index.html, blocco P62/P77 commentato in testa alla funzione). Suite test 61/61 dopo l'integrazione con P77.*

### P77 — Output strutturato per la generazione piani
**L'APPROCCIO ORIGINARIO:** tool-use/JSON schema vincolato per il piano; validazione dello schema al ricevimento; meglio dopo P66.
**LA CRITICA DEL CTO:** giusto, con tre impatti nascosti non dichiarati: (1) **la cache 90gg**: se l'hash include il prompt e il prompt cambia, tutta la cache invalida in un colpo → picco di costi una-tantum da mettere in conto (o hash-versioning per convivenza); (2) lo schema costa token di input a ogni chiamata — misurare prima/dopo; (3) i campi "liberi" (nomi ricetta, note) restano liberi anche nello schema: P61 resta necessario, P77 non lo sostituisce.
**LA SOLUZIONE OTTIMIZZATA:** schema versionato (`schemaVersion` nel meta piano), definito UNA volta e condiviso col validatore P61 (stessa forma = validazione banale); periodo di doppio parser (schema-first, fallback legacy) per una settimana di campo; `max_tokens` dimensionato dinamicamente sui giorni richiesti. **Eseguire nello stesso blocco di P62**: sono la stessa superficie, metà del lavoro si fonde.
**FOCUS COMPONENTI COINVOLTI:** AI Layer (contratto), Frontend (parser), cache (strategia hash).
**SCHEDA:** Stato: **CHIUSA** (commit `676927e`, 7 lug 2026 sessione serale) · Priorità: Media (Alta se accorpata a P62) · C: 3 | I: 4 | R: 3 (cache/costi) · Modello: Fable 5 (Alto) · Autonomia: L0 sul contratto. — *Nota di chiusura: schema tool-use versionato (`PIANO_SCHEMA_VERSION`), estrazione schema-first con fallback legacy testo+parseJSONSicuro (doppio parser mantenuto), max_tokens dimensionato dinamicamente sui giorni richiesti (`_pianoMaxTokens`). Cache 90gg confermata NON impattata: `_pianoCacheKey` non include il prompt e salva il piano già espanso — nessuna invalidazione, il rischio paventato in scheda non si è materializzato. schemaVersion e viaSchema persistiti nel meta piano. Suite invariata 61/61 dopo P77 (nessun golden test nuovo: la copertura di struttura arriva indirettamente dai 10 test P62).*

### P78 — Suite test automatica minima ✅ CHIUSA 7 luglio 2026 (commit `ba5c109`)
> **Nota 16 lug 2026:** questa scheda risultava ancora "Da fare" benché la suite fosse chiusa e in CI dal 7 luglio (63 test verdi, usata da allora come gate di ogni consegna) — stesso tipo di disallineamento roadmap/CHANGELOG dell'incidente P62/P77. Corretta in questa data; dettaglio tecnico completo nel CHANGELOG (voce 7 luglio 2026).

**L'APPROCCIO ORIGINARIO:** consolidare l'harness jsdom/Node in `npm test` con casi su funzioni critiche.
**LA CRITICA DEL CTO:** classificarla MEDIA è l'errore di priorità più costoso della roadmap (vedi F2). E "locale" non basta: il valore è il gate automatico.
**LA SOLUZIONE OTTIMIZZATA:** tre strati in mezza giornata: (S1) smoke: lo script estratto da index.html si carica in JSDOM senza ReferenceError — il test anti-febf056; (S2) unit sui puri: getValoriCREA, NOMI_CANONICI/trovaChiaveAlimento, _ngScomponiIngredienti, parseJSONSicuro, semaforo, getTargetAttivi (P55), validaPiano (P61, golden set di piani con violazioni note); (S3) render smoke jsPDF headless (un giorno-tipo → nessuna eccezione). GitHub Actions su push (2 min). Regola sociale nei Principi: bug clinico trovato = caso di test aggiunto.
**FOCUS COMPONENTI COINVOLTI:** Tooling (repo: /test, workflow). Zero runtime app.
**SCHEDA:** Stato: ✅ Chiusa (7 lug 2026, commit `ba5c109`; scheda corretta il 16 lug 2026) · Priorità: **ALTA (per prima)** · C: 2 | I: 5 | R: 1 · Modello: Sonnet (Media) · Autonomia: L1.

### P82 — Alimenti custom: gestione completa ✅ CHIUSA 12 luglio 2026
**L'APPROCCIO ORIGINARIO:** sezione con lista/modifica/duplica/elimina/log; aggiunta rapida dal generatore; verificare se l'eliminazione singola esiste già.
**LA CRITICA DEL CTO:** la roadmap ignora il problema serio: **l'identità è il NOME**. Celle, ricette e regole referenziano gli alimenti per stringa: rinominare un custom orfanizza silenziosamente ogni riferimento sparso nei piani. Un "edit" ingenuo è un generatore di bug clinici retroattivi. Il "log delle modifiche" invece è over-engineering: basta un livello di undo.
**LA SOLUZIONE OTTIMIZZATA:** (1) edit VALORI libero (kcal/P/C/G, categoria) — sicuro, i riferimenti restano validi; (2) RINOMINA = operazione dedicata che scandisce piani/ricette/regole e mostra "trovati N riferimenti — aggiorno tutti?" (o mantiene alias vecchio→nuovo in `_ALIMENTI_OVERRIDE_CATEGORIA`-style map); (3) elimina consentito solo a riferimenti zero (altrimenti "usato in…"); (4) `{updated_at, prev}` per undo singolo; (5) il ponte `g100↔g` (Scoperta #12) diventa funzione unica testata in P78; (6) quick-add dal generatore riusa il popup categoria/alimento con badge "custom" — **rimandato a sessione Sonnet/UI, non incluso in questa chiusura**.
**FOCUS COMPONENTI COINVOLTI:** Frontend + meta-record `__alimenti_custom` (già sync). Scansione riferimenti = funzione pura testabile.
**SCHEDA:** Modello: Fable 5 (Alto) per identità/rename/delete · Autonomia: L0.
**ESITO REALE E CHIUSURA:** implementata con `scanRiferimentiAlimento()` (funzione pura: cerca il nome in celle piano con match esatto, righe testuali con regex a confini di parola/accentate, ingredienti ricette, chiavi semaforo profili paziente). 🏷 Rinomina scandisce e chiede conferma col conteggio prima di applicare ovunque (piani, template, piano aperto in editor, ricette, profili) + push mirato. ✕ Eliminazione bloccata a riferimenti >0, mostra dove è usato. ✎ Modifica valori con `{prev, updated_at}` per un undo singolo. Ponte macros unificato in `_alimCustomMacros()`. Commit iniziale `8edc873` (12 lug 2026).
**BUG POST-RILASCIO E FIX (stessa sessione):** dopo il primo test reale, rinomina ed eliminazione non producevano alcun effetto e nessun messaggio. **Causa:** `pianoJSON` nel DB è salvato come **stringa** (`JSON.stringify`), ma `scanRiferimentiAlimento`/`_scanGiorniPerNome` la scandivano come se fosse già un array — `.forEach()` su una stringa lanciava un `TypeError` non gestito, interrotto silenziosamente prima di mostrare qualsiasi `alert`/`confirm`. La ✎ modifica valori funzionava perché non chiama lo scanner (da qui il sintomo "solo la matita funziona"). **Fix:** normalizzatore `_alimGiorniDaPiano()` che parsa la stringa (gestisce anche `{giorni:[...]}` e JSON corrotto → `[]`), usato dallo scanner; la rinomina ri-serializza in stringa dopo la mutazione. Commit fix `8ac585e` (12 lug 2026). Verificato con 16+9 asserzioni Node su funzioni pure estratte (regex a confini di parola, scanner multi-fonte, normalizzatore, crash riprodotto e risolto) e confermato funzionante da Fabrizio in produzione.

### P108 (fasi 0+1) — Catalogo unico alimenti + sezione "Alimenti" ✅ CHIUSA 13 luglio 2026 (fase 0 mattina, commit `f574bb5`; fase 1 sera)
**L'APPROCCIO ORIGINARIO:** nato da una conversazione con Fabrizio (12 lug 2026): sezione dedicata a sinistra per gli alimenti, ampliabile a mano/da import INRAN/da scanner barcode.
**LA CRITICA DEL CTO:** oggi un alimento vive spezzato in tre punti tenuti insieme dal NOME (`ALIMENTI`, `CREA_ALIMENTI`, `db.alimentiCustom`); un custom poteva avere le kcal senza casa nel picker a categorie; `getValoriCREA` degradava in silenzio sui generici quando il nome non matchava. Serviva anche un id stabile: due prodotti diversi con lo stesso nome a schermo (due yogurt, due letture barcode) devono poter convivere come schede distinte — problema nuovo, emerso proprio dalla richiesta scanner, che P82 (identità per nome) non copriva.
**LA SOLUZIONE OTTIMIZZATA:** fase 0 — record unico `{id, nome, categoriaSem, categoriaFunz, gDefault, per100g, tags[], barcode?, fonte, attivo}`, id deterministico per gli alimenti CREA-INRAN, risoluzione unica per id/nome, zero migrazione pesante. Fase 1 — voce di menu "Alimenti" indipendente dal paziente con lista/ricerca/filtri, form manuale (assorbe `alimentiCustom`), campo allergeni, archivia invece di elimina secco (coerente con P82).
**FOCUS COMPONENTI COINVOLTI:** Frontend (catalogo + sezione + form), struttura dati (`ALIMENTI`+`CREA_ALIMENTI`+`alimentiCustom` → record unico additivo). Zero AI, zero DB nuovo.
**SCHEDA:** Modello: fase 0 Opus/Fable Max ON (fondazione) · fase 1 Opus High ON per salvataggio dati, Sonnet Medium OFF per layout · Autonomia: L0 su risoluzione/id e salvataggio dati, L1 su layout/filtri/ricerca.
**ESITO REALE E CHIUSURA:** dettaglio tecnico completo (funzioni, firme, verifica) nel CHANGELOG — fase 0: `CATALOGO_ALIMENTI`/`_CATALOGO_BY_NOME`/`risolviAlimento`/`costruisciCatalogo`, 36 test su dati reali, zero regressioni. Fase 1: `renderAlimentiPage`, `archiviaAlimentoCustom`/`ripristinaAlimentoCustom`, campo `allergeni[]` sul record, invariante verificata che un alimento archiviato mantiene i macros nei piani/ricette esistenti (passa sempre da `risolviAlimento`, mai da `CREA_ALIMENTI` diretto). Confermato funzionante in produzione da Fabrizio. P110 (scanner barcode) resta l'unica voce ancora aperta di questo blocco, in cima alla roadmap attiva.

### P112 — Pannello alimenti unificato nel giorno gara + unificazione "Componi a mano" col Generatore AI ✅ CHIUSA 14 luglio 2026 sera (commit `2cd0230`→`5173a75`→`c421a07`)
**L'APPROCCIO ORIGINARIO:** nato da una conversazione con Fabrizio: nel giorno gara mancava un modo rapido di aggiungere alimenti (solo il popup categoria→alimento). Due proposte iniziali sul tavolo: un bottone "+ Aggiungi alimento" dedicato (comodo ma percepito lento), oppure riusare l'elenco alimenti del Compositore manuale.
**LA CRITICA/ANALISI:** verificando il codice, il Compositore manuale aveva già pannello ricerca + semaforo + trascinamento (`_ngRenderAlbero`/`_ngDrop`), ma viveva in un editor completamente separato (`_ngRenderEditorManuale`) con estetica diversa (linguette blu) da quella del Generatore AI (pillole verdi). Due copie della stessa idea, a rischio di divergere nel tempo (pattern già pagato con P94).
**LA SOLUZIONE OTTIMIZZATA (implementata, in 3 commit):** (1) pannello alimenti unificato dentro `_renderGiornoGen` — `_garaRenderPannelloAlimenti` (colonna sinistra, elenco completo con semaforo paziente + non segnati in grigio, ricerca, checkbox "Solo alimenti del paziente" default ON) e drop-zone dedicate (`_garaDragOver`/`_garaDragLeave`/`_garaDrop`) che avvolgono le celle di ogni pasto, con evidenziazione verde e testo "rilascia qui: nome (Xg proposti)" durante il trascinamento — riusa `_ngDragStart`/`_ngAggiungiAlimento` esistenti, zero duplicazione della mutazione dati; (2) **unificazione vera**, non ridipintura: "Componi a mano" ora chiama lo stesso ingresso del flusso AI (`inizializzaP2`+`renderPianoConPillTabs`) invece del suo editor dedicato — riportate nel generatore le due funzionalità che aveva solo il manuale (pill "+" per aggiungere giorni, bottone "📖 Pesca ricetta" per pasto), salvataggio unificato sul bottone reale "💾 Salva piano definitivo" con l'aggiunta del gate clinico P61 (`validaGateExport`) anche lì — prima assente sul percorso manuale; (3) fix allineamento pill giorni (partivano sopra l'intera riga, pannello alimenti incluso — ora sopra la sola card del giorno). Prima di scrivere codice: due mockup (HTML statico poi widget) mostrati e approvati da Fabrizio per validare il layout.
**FOCUS COMPONENTI COINVOLTI:** Frontend (Generatore AI + Compositore manuale, stesso percorso di rendering da questa chiusura in poi). Zero DB nuovo, zero AI.
**SCHEDA:** Stato: ✅ Chiusa · Priorità: Media (richiesta diretta, UX quotidiana) · C: 3 | I: 4 | R: 2 (tocca il modo in cui si editano i piani pazienti) · Modello: Opus (High), Thinking ON · Autonomia: L0.
**NOTA:** `_ngRenderEditorManuale`/`_ngRenderPianoDestra` e i relativi drag handler restano nel file marcati esplicitamente LEGACY/fallback (commento in testa), non più nel percorso vivo — stessa disciplina di CLAUDE.md regola 9 (rami di rendering morti, bug P94). `INDEX.md` rigenerato per intero in questa stessa sessione (673 funzioni, non solo la sezione toccata).





Le voci completate NON vivono più in questo file (REGOLA FONDAMENTALE in testa): il dettaglio tecnico di ogni modifica chiusa — commit, motivazioni, root cause — è nel **CHANGELOG.md** (STORICO SESSIONI E COMMIT, spostato dal Contesto l'8 luglio 2026). La vecchia `NutriGest_Roadmap_Modifiche.md` (Roadmap Uno, versione 5 lug 2026) resta conservata sul Desktop come archivio storico di sola consultazione: non va più aggiornata.
