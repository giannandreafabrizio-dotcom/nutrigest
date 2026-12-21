# NutriGest — INDEX.md

> **Come si riallineano i numeri di riga (26 lug 2026 · conteggio verificato il 10 ago 2026).** Questo file ha **899 voci** (l'intestazione ne dichiarava 823, e `CLAUDE.md` ne dichiarava ~673: contate una per una il 10 agosto):
> ogni riga aggiunta a `index.html` sposta tutte quelle sotto, quindi a mano non
> si mantiene. Il 26 luglio erano **719 su 730 sbagliate**, con uno scarto mediano
> di oltre 1800 righe — ed erano gia' 657 su 687 prima della sessione: il file era
> alla deriva da settimane. Non e' un problema di disciplina, e' un problema di
> metodo. Da rigenerare con questo script dopo ogni sessione che tocca il codice:
>
> ```python
> import io, re
> html = io.open('index.html', encoding='utf-8').read()
> reale = {}
> for n, l in enumerate(html.split('\n'), 1):
>     m = re.match(r'^(?:async )?function (\w+)\s*\(', l) or re.match(r'^(?:const|let|var) (\w+)\s*=', l)
>     if m and m.group(1) not in reale: reale[m.group(1)] = n
> idx = io.open('INDEX.md', encoding='utf-8').read()
> def fix(m):
>     nome = m.group(2)
>     return '- `%d` — %s%s' % (reale[nome], nome, m.group(3)) if nome in reale else m.group(0)
> io.open('INDEX.md', 'w', encoding='utf-8').write(
>     re.sub(r'^- `(\d+)` — (\w+)(.*)$', fix, idx, flags=re.M))
> ```
>
> Le 93 voci non trovate dallo script sono funzioni annidate o dichiarate non a
> inizio riga: quelle restano da controllare a mano.


Mappa funzioni → righe di `index.html`, organizzata per area funzionale.
**Numeri di riga riallineati il 26 luglio 2026** (P122 + P123 + F5/F6/F7): ricalcolate **719 voci su 730** con lo script qui sopra, insieme ai range "Righe A-B" di ogni sezione. Righe totali file: 26883.
**Ultimo rigenero automatico: 10 agosto 2026** — P130, campo `stato` in `FODMAP_PORZIONI`: 507 voci riallineate, 278 gia' esatte, 114 non verificabili (funzioni annidate). Righe totali file: 32.329. Suite 738/738 verde dopo il rigenero.

**Rigenero precedente: 5 agosto 2026** (audit al contrario: correzione `selCatAl`, rinomina `verificaRegola_70_25_10`, ricette di sistema eliminabili, rimozione `applicaPatch`; poi P148 tappa 1: `_macrosCella`, `pastoMaxPerMacro`, `pastoMaxPerMacroTuttiIGiorni`; poi P148 tappa 2: `CATALOGO_INTEGRATORI` e i cinque helper di risoluzione etichette; poi P148 tappa 3: `renderCaselleIntegratori`, `mostraInfoIntegratore`, `_infoIntegratoreHtml`; poi P148 tappa 4: le dieci funzioni del pasto automatico e del ponte Clinica→Routine) — lo script ha corretto **3371 voci** in totale nella giornata; i range "Righe A-B" di sezione NON sono stati ricalcolati in questa passata (restano quelli del 26 lug, indicativi). Righe totali file: 30946.

> **Attenzione, lezione del 5 ago 2026:** `rigenera-index.js` RIALLINEA i numeri di riga delle voci già presenti, ma **non aggiunge le funzioni nuove**. Dopo la tappa 1 di P148 la suite era verde e l'indice "allineato" pur non contenendo nessuna delle tre funzioni appena scritte — il test `s1-doc-allineata` verifica che le voci elencate siano giuste, non che siano complete. Una funzione nuova va aggiunta a mano alla sezione giusta, altrimenti la prossima sessione non la trova e rischia di riscriverla. Stessa famiglia della regola 20: un controllo automatico verde non è una verifica di ciò che il controllo non guarda.

> ⚠️ **Nota storica, da tenere presente.** L'intestazione precedente dichiarava un riallineo completo il 25 luglio, ma un controllo automatico su quel commit (`924414b`) ha trovato **657 voci sbagliate su 687**, con scarto mediano di +117 righe: la dichiarazione non corrispondeva al file. Prima ancora, la rigenerazione integrale del 14 luglio. Morale: **il riallineo va verificato, non dichiarato** — lo script sopra stampa quante voci corregge, e quel numero va guardato.

⚠️ **Nota sulla rigenerazione:** la versione precedente copriva solo la sezione COMPOSITORE MANUALE dopo P95; questa rigenerazione ricalcola TUTTI i numeri di riga da zero con uno script automatico (stesso metodo dichiarato qui sotto), così l'intero indice torna affidabile, non solo una sezione.

## Come usarlo
1. Trova l'area funzionale pertinente qui sotto (o cerca il nome funzione nella tabella).
2. Usa `view` con `view_range` sul range indicato invece di leggere tutto il file.
3. Se il nome funzione non è chiaro o non è in tabella, `grep -n "nomeFunzione" index.html` prima di editare.
4. **Rigenera questo indice a OGNI sessione che tocca `index.html`** — `cd test-suite && node rigenera-index.js`, dieci secondi. *(Riga corretta il 10 ago 2026: diceva «dopo modifiche strutturali ampie, non dopo ogni piccolo commit». Era la politica in vigore fino al 26 luglio, ed è **esattamente quella che ha prodotto 719 numeri su 730 sbagliati** — il difetto raccontato tre righe più sopra in questo stesso file. Dal 26 luglio `CLAUDE.md` prescrive l'opposto e il test `s1-doc-allineata` fallisce se l'indice è disallineato: questa riga istruiva a seguire la regola abbandonata perché rompeva il file che la contiene.)*

---

### HEAD / CSS / HTML STATICO (markup, stili, struttura pagine)
*(nessuna funzione top-level dichiarata in questo range — markup/CSS/dati statici)*

---

### CATALOGO UNICO ALIMENTI (P108 fase 0) — record {id,nome,categoriaSem,gDefault,per100g,fonte}, risoluzione id/nome
Righe 2382-2424

- `2382` — _slugAlimento
- `2390` — _catalogoIndicizza
- `2394` — _catalogoDeindicizza
- `2401` — costruisciCatalogo
- `2424` — risolviAlimento

---

### MACROS PIANO — calcolo e badge macro reali vs target
Righe 2439-2797

- `2439` — getValoriCREA
- `2451` — getCurrentPaziente
- `2486` — getKcalWeekend
- `2541` — getMacrosRicettaComposta
- `2558` — _macrosCella
- `2584` — calcolaMacrosPiano
- `2696` — pastoMaxPerMacro
- `2725` — pastoMaxPerMacroTuttiIGiorni
- `2731` — renderBadgeMacrosReali
- `2611` — pctStr
- `2612` — color
- `2625` — row
- `2797` — renderBadgeMacrosReali_DOM

---

### ANALISI DEL SANGUE — parsing, indici clinici derivati, interpretazione
Righe 3082-3289

- `3082` — _parseAnalisiNum
- `3090` — calcolaIndice
- `3263` — interpretaAnalisi
- `3275` — _interpAnalisiHtml
- `3289` — mostraInfoRange

---

### CONCETTI EDUCATIVI — sync Supabase, migrazione
Righe 3436-3460

- `3436` — pushConcetiSupabase
- `3446` — pullConcetiSupabase
- `3460` — migraConcetti

---

### ALIMENTI — categorie funzionali/semaforo, chip UI, equivalenze porzioni
Righe 3650-4022

- `3650` — getCategoriaSemaforo
- `3667` — _getCategorieGruppo
- `3681` — calcolaGrammaturaEquivalente
- `3733` — _gruppoEquiv  (P121: gruppo di equivalenza + criterio per categoria funzionale)
- `3739` — _porzioneStandard  (P121: porzione `g` di database dell'alimento)
- `3754` — suggerisciGrEquivalente  (P121: firma a 3 argomenti, il gruppo si deduce dai due alimenti)
- `3780` — _etichettaCriterio  (P121: ≈carbo / ≈prot / ≈grassi / fissa / porzione)
- `3800` — _promptAlternativeGrassi  (P121: riga del prompt AI generata dal motore)
- `3816` — ricalcolaAlternative  (P121: MOTORE UNICO, unico punto che scrive la grammatura di un'alternativa)
- `3835` — ricalcolaAlternativePiano  (P121: applica il motore a tutte le celle di un piano)
- `3884` — arrotondaGrammatura  (P121: sostituisce arrotondaPorzioneDiscreta — pezzi interi senza tetto / 5g)
- `3894` — getCategoriaFunzionale
- `3934` — catArr
- `3950` — _tagComuniTrova
- `3954` — getTagComuniChip
- `3957` — setTagComuniChip
- `3965` — setCatChips
- `3978` — getStagioniChip
- `3981` — setStagioniChip
- `3988` — getProfiloChip
- `3991` — setProfiloChip
- `4000` — wireChipGroup
- `4011` — wireAttrChipGroups
- `4022` — wireRadioChipGroup

---

### CONFIG / STORAGE LOCALE — cfg, localStorage db, util data/valuta
Righe 4050-4832

- `4050` — getCfg
- `4051` — saveCfgL
- `4052` — getUrl
- `4214` — saveLocal
- `4231` — loadLocal
- `4243` — uid
- `4261` — ymdLoc  (P141)
- `4266` — today
- `4274` — addDays
- `4282` — fData
- `4283` — fEur
- `4285` — getLastSyncText
- `4295` — getSyncColor
- `4302` — aggiornaStatoSync
- `4329` — setSyncStatus
- `4786` — _registraTombstone
- `4794` — _tombstoneAttivi
- `4806` — _fondiTombstones
- `4820` — _mergeTombstonesRemoti *(dal 24/7 legge il meta da `collections`, P74 1d)*
- `4832` — _applicaTombstones
- `4692` — _pazFetchMeta *(P74 1d — solo `collections`)*
- `4713` — _collectionsUpsert *(P74 — scrittura primaria dei 4 meta-record dal cutover 1d)*
- `4736` — _collectionsFetch *(P74 1d — lettura unica dei meta-record)*
- `4759` — _analisiSangueUpsert *(P74 fase 2 — scrittura ombra analisi del sangue, 24/7)*

---

### SYNC SUPABASE — push/pull ricette/pazienti, tombstones, conflitti (P69)
Righe 4856-5376

- `4856` — supaHeaders
- `4870` — pushRicetteSupabase
- `4942` — pullRicetteSupabase
- `4966` — delRicetteSupabase
- `4979` — delPazienteSupabase
- `4996` — pushToSheets
- `5105` — pullFromSheets
- `5190` — syncNow
- `5210` — sincronizzaTutto
- `4360` — stpSet
- `4365` — stpMsg
- `5346` — testConnSupabase
- `5376` — _p68LogSaveAnonimo

---

### SYNC SUPABASE — save paziente, piani/cache piano, entrate, eventi
Righe 5390-5995

- `5390` — save
- `5408` — _pushRigaPerId
- `5442` — _flushDirtyIds
- `5525` — _p69LoadBaseline
- `5528` — _p69StoreBaseline
- `5531` — _p69SetBaseline
- `5535` — _p69DropBaseline
- `5539` — _p69SetBaselineFromRows
- `5559` — _p69NomePaz
- `5564` — _p69InList
- `5572` — _p69RilevaConflitti
- `5608` — _p69DialogoConflitti
- `4738` — chiudi
- `5642` — _p69RisolviRicarica
- `5674` — _p69EsportaLocali
- `5687` — _p69RisolviSovrascrivi
- `5740` — pushPianoSupabase
- `5765` — pullPianiSupabase
- `5794` — delPianoSupabase
- `5811` — delPianiPazienteSupabase
- `5824` — pushCachePianoSupabase
- `5842` — caricaCachePianoSupabase
- `5864` — pushEntrateSupabase
- `5889` — pullEntrateSupabase
- `5903` — delEntrataSupabase
- `5912` — pushEntrataSupabase
- `5924` — pushEventoSupabase
- `5938` — pushEventiSupabase
- `5963` — pullEventiSupabase
- `5983` — delEventoSupabase
- `5995` — _pianoCacheKey

---

### UI GENERALE — config AI key, notifiche, navigazione (goTo/tab/modali)
Righe 6026-6137

- `6026` — _salvaPianoCache
- `6031` — _caricaPianoCache
- `6037` — salvaCfg
- `6038` — testConn
- `6045` — testaAntKey
- `6056` — initAntCard
- `6059` — esporta
- `6060` — importa
- `6065` — goTo
- `6081` — closeM
- `6089` — ngChiudiModale
- `6098` — ngChiudiPopupCoppia
- `6102` — ngAggiungiX
- `6113` — ngUpgradeModali
- `6133` — mTab
- `6134` — aggiornaEta
- `6135` — toggleOrarioNote
- `6136` — pdTab
- `6137` — notif

---

### PAZIENTI — registro: lista/card/kanban, apertura, editing, salvataggio, routine
Righe 6145-9626

- `6145` — getPazView
- `6146` — setPazView
- `6155` — _pazStatoPiano
- `6163` — _pazUrgenzaControllo
- `6178` — _pazBadgePrenotato  (P142)
- `6185` — pazSegnaArrivato  (P142)
- `6191` — _pazStatoTagHtml
- `6208` — _pazAggiornaFiltroRegimi
- `6216` — renderPaz
- `6274` — _renderPazCard
- `6299` — _renderPazLista
- `6326` — _renderPazKanban
- `6364` — openNuovoPaz
- `6391` — editPaz
- `6475` — REGOLE_SEMAFORO_ALIMENTI *(15 condizioni cliniche → grigi/celesti; globale dal 26/7 per essere verificabile dal test)*
- `6922` — _SEM_COLORI_LEGACY / `6105` _SEM_COLORI_AUTO *(F9 — unico vocabolario dei colori automatici)*
- `6927` — NOMI_CONDIZIONE_SEMAFORO *(etichette delle 15 condizioni, usate anche dal riquadro della scheda)*
- `6949` — _semaforoCondizioniAttive *(le condizioni spuntate su un paziente)*
- `6960` — _semaforoMigraPaziente *(F9 — toglie i colori legacy e ricalcola; idempotente)*
- `6971` — _semaforoMigraTutti *(passata su tutti i pazienti in memoria, con conteggio)*
- `7126` — applicaRegoloSemaforo *(dal 26/7 pulisce TUTTI e sei i colori automatici, non solo i suoi due)*
- `7230` — trovaChiaveAlimento *(match esatto sul nome: se non trova, la regola è ignorata in silenzio — vedi test s2-regole-nomi-alimenti)*
- `7254` — _pazNumOPrec *(F7 — campo assente = valore precedente, non azzeramento)*
- `7266` — _pazPreservaCampi *(F5 — l'anagrafica non cancella i campi che il form non gestisce)*
- `7272` — salvaPaz
- `7422` — openPaz
- `9010` — catalogoIntegratoriAttivi *(P148 — voci proponibili, esclude quelle ritirate)*
- `9014` — integratorePerChiave *(P148)*
- `9050` — _normEtichettaIntegr *(P148)*
- `9058` — chiaveIntegratore *(P148 — etichetta storica → chiave stabile, regola 21)*
- `9076` — migraEtichetteIntegratori *(P148 — {chiavi, liberi}: le sconosciute si conservano)*
- `9145` — integratoriDaSuggerireInRoutine *(P148 — ponte Clinica→Routine: suggerimento, mai aggiunta automatica)*
- `9161` — _suggerimentiDaClinicaHTML *(P148)*
- `9177` — renderPdRoutine
- `6723` — cardHTML
- `9346` — updateRoutineCampo
- `9354` — suggerisciPastoEQuando
- `9402` — pianoPiuRecenteDelPaziente *(P148 — piano più recente del paziente, già espanso)*
- `9415` — _macroRegolaRoutine *(P148 — 'g' o 'c' secondo la regolaOrario del catalogo)*
- `9423` — routineAmmetteAuto *(P148)*
- `9428` — routineSlotDelGiorno *(P148 — pasto di una voce IN UN GIORNO; la scelta manuale vince sempre)*
- `9439` — routineSlotPerGiornoNome *(P148 — stessa cosa per nome del giorno: è la forma usata dal PDF)*
- `9451` — routineAssegnazionePerGiorni *(P148 — [{giorno, slot}] per la scheda Routine)*
- `9464` — pesoAttualePaziente *(P148 — dall'InBody più recente, regola 10; mai congelato)*
- `9473` — doseIntegratoreRisolta *(P148 — dose per peso dei BCAA; senza referto non inventa numeri)*
- `9485` — filtroLibreria
- `9494` — renderLibreriaGrid
- `9515` — aggiungiDaLibreriaIdx
- `9544` — openModalRoutine
- `9551` — salvaRoutineVoce
- `9576` — salvaRoutine
- `9583` — mostraRoutinePopup
- `9611` — removeRoutineVoce
- `9626` — _renderAggiustamentiSection

---

### 📈 PERCORSO — timeline di periodizzazione (P115 Tappe 1-5 COMPLETE, 24 lug 2026)
Righe 6021-6621 (numeri ESATTI al 24/7 notte, dopo la Tappa 5). ⚠️ Questo blocco (~600 righe) fa slittare tutti i numeri delle sezioni SUCCESSIVE a riga ~6020 rispetto all'ultima rigenerazione completa: per quelle sezioni fare grep di conferma. Rigenerazione completa alla prossima modifica strutturale.

- `7468` — _PERCORSO_TIPI (const: tipi fase, colori, pct default)
- `7475` — _percorsoGet *(normalizza p.percorso, scarta fasi invalide)*
- `7499` — _percorsoIntervalli *(fasi consecutive → date concrete dal/al)*
- `7513` — _percorsoFaseAt *(fase attiva a una data; dal incluso, al escluso)*
- `7522` — _percorsoKcalFase *(pct → kcal indicative via calcolaTDEE)*
- `7545` — _percorsoProiezione *(Tappa 2 — proiezione ibrida teorica/calibrata, cono, obiettivo a intervallo)*
- `7603` — _percorsoDataBreve *(ISO → "12 set")*
- `7620` — _percorsoSerieEnergia *(Tappa 3 — serie introito/TDEE stimato/TDEE osservato per la corsia energia)*
- `7659` — _percorsoSerieMassaMagra *(Tappa 4 — solo InBody: punti {data,m,pg})*
- `7678` — _percorsoConsuntivo *(Tappa 5 — legge p.consuntivo scritto da P50: aderenza, extra kcal, ritardo=extra÷7700, settimane perse; oggi sempre ok:false)*
- `7720` — _PERCORSO_LAYERS_DEFAULT / _percorsoLayersState / _percorsoLayersGet *(Tappa 4 — stato interruttori, SOLO sessione, mai su p)*
- `7725` — percorsoLayerToggle *(Tappa 4 — inverte un solo strato)*
- `7731` — percorsoVistaPreset *(Tappa 4 — preset "tecnica"/"paziente")*
- `7747` — _percorsoPaz *(e a seguire i mutatori percorsoInit/SetInizio/AddFase/UpdFase/DelFase/MoveFase)*
- `7803` — _PERCORSO_MODELLI / _PERCORSO_GEN *(P122 T3 — 4 modelli + regole dei cicli)*
- `7821` — _percorsoGeneraFasi *(P122 T3 — pura: dal traguardo alle fasi, ritmo = quello della proiezione)*
- `7901` — _percorsoModelloSelectHtml
- `7910` — percorsoGeneraDaModello *(propone; conferma prima di sostituire fasi esistenti)*
- `7933` — _percorsoShiftGiorni *(pura: ancora = ultima pesata)*
- `7943` — percorsoRiallinea *(⏩ trasla il piano, riprende dal giorno-fase dell'interruzione)*
- `7970` — _TRG_TIPI / `6744` _TRG_COMPORTAMENTI *(P122 T4 — tipi di traguardo e libreria comportamenti)*
- `7992` — _traguardiGet · `6761` _traguardoValoreAttuale *(valore corrente dai dati esistenti, null se manca)*
- `8031` — _traguardoVerso *(auto: dedotto dalla partenza)* · `6803` _traguardoValuta · `6824` _traguardiValuta
- `8072` — traguardoAdd · `6852` traguardoUpd · `6867` traguardoDel · `6873` traguardoSegna
- `8130` — _COND_TIPI · `6897` _percorsoCondizione *(pura: la fase finisce per soglia — SOLO suggerimento)*
- `8146` — percorsoSetCondizione · `6927` percorsoChiudiFase *(esito fotografato, riapribile)*
- `8180` — _traguardiHtml *(blocco 🏁 in fondo alla scheda Percorso)*
- `8278` — _percorsoVistaPaz / `7049` _percorsoVistaPazAttiva *(P122 T5 — modalità di sessione)*
- `8285` — _percorsoVittorie *(pura: vittorie dall'inizio del percorso + flag ricomposizione)*
- `8323` — _percorsoNascondiPeso *(in fase di massa il peso non si mostra al paziente)*
- `8334` — _traguardoFaseCorrente *(traguardo della fase IN CORSO, non quello lontano)*
- `8362` — _traguardoTestoPaziente *(righe in italiano semplice, riusate dal messaggio WhatsApp)*
- `8395` — _vistaPazienteHtml *(i tre riquadri che guarda il paziente)*
- `8475` — _percorsoChartSvg *(due corsie: peso + massa magra + cono proiezione sopra, striscia aderenza in mezzo (solo con dati P50), energia (kcal) sotto — tutto gated dagli interruttori)*
- `8664` — renderPdPercorso *(scheda: badge fase, riga proiezione/obiettivo, riga Piano vs Realtà (solo con dati), toolbar interruttori, grafico, editor)*

*(Tappa 2 tocca anche `calcolaMacros`: box obiettivo con intervallo al posto della data secca.)*

---

### PAZIENTI — aggiustamenti terapia, note cliniche, semaforo alimentare (auto+legacy)
Righe 9711-9882

- `9711` — salvaAggiustamento
- `9744` — eliminaAggiustamento
- `9753` — renderPdNote
- `9788` — salvaNotaClinica
- `9803` — deleteNota
- `9812` — saveNote
- `9832` — resetSemaforoAuto *(F9 — pulsante 🔄 Ricalcola: pulisce gli automatici e rifà col sistema valido; il motore LEGACY non esiste più)*
- `9882` — costruisciContestoPaziente

---

### AI/FX — contesto paziente per prompt, ragionamento clinico automatico (avviaFX)
Righe 10123-10321

- `10123` — avviaFX
- `10151` — avviaAnalisi
- `10168` — _renderFlussoPanel
- `10212` — _riepEsc
- `10216` — _riepNum
- `10222` — _riepDelta
- `10230` — _riepDataSig
- `10248` — _riepParseFX
- `8087` — clean
- `10262` — _riepAggiornaFX
- `10288` — _riepToggleDomandaDefault
- `10300` — _riepAddDomanda
- `10313` — _riepRemoveDomanda
- `10321` — renderPdRiepilogo

---

### AI/FX — riepilogo paziente, ragionamento esteso, timeline, anamnesi
Righe 10533-10776

- `8218` — dCol
- `8336` — card
- `10533` — renderPdRagionamento
- `10621` — inviaMessaggioRag
- `10639` — concludiERiassumi
- `10653` — salvaRagionamento
- `10674` — apriGeneratoreDaRag
- `10682` — nuovaSessioneRag
- `10688` — cancellaSavedRag
- `10698` — renderPazTimeline
- `10735` — renderPdAnamnesi
- `10776` — renderPdAlimenti

---

### ANALISI DEL SANGUE — UI scheda paziente, diff import PDF, calcoli pannello, gruppi clinici
Righe 12746-13881

- `12746` — _anNorm *(P125 — testo confrontabile: minuscole, niente accenti)*
- `12752` — _anCorrisponde *(P125 — ricerca per parole-prefisso: "vit d" trova "Vitamina D")*
- `12758` — filtraAnalisi *(P125 — filtro dal vivo delle 119 voci)*
- `12792` — pulisciRicercaAnalisi
- `12798` — renderPdAnalisi
- `12854` — toggleAnalisiSection
- `13003` — loadAnalisiSanguePDF
- `12890` — _impPdfConfigurata
- `12891` — _impPdfLib
- `12901` — _impPdfApri
- `12914` — _impPdfPagina *(P124b — una pagina del PDF → immagine, con la rotazione RILEVATA, non quella dichiarata dal file)*
- `12935` — _impRuotaImmagine
- `12960` — _impRilevaRotazione *(P124b — chiamata piccola: di quanti gradi va girata la pagina)*
- `12979` — _impPromptPagina *(P124b — prompt di UNA pagina, con l'impronta della riga: valore+unità+riferimento)*
- `13178` — _impNormalizzaNumero *(P124 — numero all'italiana → punto decimale, conversione fatta dall'app e non dall'AI)*
- `13189` — _impNumeri
- `13197` — _impSembraIntervallo
- `13205` — _impUgualeAlRange
- `13214` — _impLimitiStd
- `13235` — _impFuoriScala
- `13244` — _impCorrezioneVirgola
- `13256` — _impTestoLimiti
- `13277` — _impRifPlausibile *(P124b — un "riferimento" che è un'unità di misura = riga disallineata)*
- `13290` — _impUnitaCanonica
- `13312` — _impStessaGrandezza *(P124b — stesso tipo di misura a meno del prefisso: nanomoli/micromoli/millimoli)*
- `13329` — _impUnitaCompatibili
- `13340` — _impControllaValore *(P124 — i controlli anti-errore su un valore estratto)*
- `13404` — mostraDiffAnalisi *(P124 — colonna Estratto modificabile + righe sospette deselezionate)*
- `13594` — _calcoloIncluso
- `13600` — toggleCalcoloIncluso
- `13622` — _renderCalcoliPannello
- `13663` — toggleGlossario
- `13668` — updateAnalisi
- `13727` — salvaAnalisi
- `13740` — applicaGruppoClinico
- `13769` — renderBoxGruppiCliniciSuggeriti
- `13801` — suggerisciGruppiClinici
- `13881` — renderMemoriaInbody

---
### RICHIESTA ANALISI DEL SANGUE — foglio per il medico curante (P116)
Righe 8602-9176 — catalogo voci, regole di preselezione, modale checklist, PDF, invio.

- `10906` — _richVal
- `10913` — _richBmi
- `10918` — _richPat
- `10924` — _richNum
- `10969` — _richPreselezione
- `10985` — richLeggiIntestazione
- `10989` — richSalvaIntestazione
- `10998` — apriRichiestaAnalisi
- `11018` — _richModaleHtml
- `11094` — _richEsc
- `11096` — _richMotivoCambia
- `11102` — _richToggleSez
- `11108` — _richAggiornaConteggi
- `11116` — _richMotivoCorrente
- `11126` — _richSelezione
- `11141` — _richTxt
- `11147` — _richCostruisciPDF
- `8969` — nuovaPagina
- `8970` — spazio
- `11243` — _richNomeFile
- `11248` — _richPrepara
- `11261` — _richRegistra
- `11266` — _richStato
- `11268` — richScaricaPDF
- `11318` — _richUpload
- `11320` — _richWaUrl
- `11327` — _richTestoWa
- `11341` — richInviaWhatsApp
- `11381` — richCopiaLink
- `11402` — _richStoricoHtml

---
### REFERTI DEL SANGUE DATATI — storico nel tempo (P118 tappa 1)
Righe 9194-9387 — migrazione, ordinamento, quadro attuale derivato, barra di selezione.

- `12523` — _refertoNuovoId
- `12526` — _refertoOggi
- `12530` — _refertoDataIt
- `12536` — _refertoConteggio
- `12550` — _refertiMigra
- `12577` — _refertiOrdinati
- `12588` — _refertoPiuRecente
- `12593` — _refertoInVista
- `12611` — _refertiApplica
- `12624` — _refertoCrea
- `12643` — refertoCambiaVista
- `12649` — refertoCambiaData
- `12661` — refertoNuovo
- `12669` — refertoDuplica
- `12678` — refertoElimina
- `12693` — _refertiBarraHtml

---

### RANGE DI RIFERIMENTO — tabella 119 voci + lettura dal referto (P118 tappa 2)
Righe 9367+ — RANGE_STD, formattazione intervalli, riga sotto ogni valore.

- `12136` — _rangeNum
- `12142` — _rangeTestoDa
- `12161` — _rangeCoppia
- `12171` — _rangeHtml

---
### ANDAMENTO NEL TEMPO — tracciato, variazione, grafico grande (P118 tappa 3)
Righe 9441-9745 — serie storica, regola del colore, sparkline, pannello in fondo.

- `12213` — _andLimiti
- `12234` — _andParseRangeLab
- `12247` — _andDistanza
- `12254` — _andValutazione
- `12267` — _andSerie
- `12281` — _andNum
- `12285` — _andDataBreve
- `12290` — _andMeseAnno
- `12298` — _andDominio
- `12312` — _andColore
- `12325` — _andSparkHtml
- `12351` — _andRigaHtml
- `12373` — _andEsamiSeguibili
- `12381` — andScegliEsame
- `12387` — _andPannelloHtml
- `12440` — _andGraficoGrande
- `12491` — _andPasso

---


### COMPOSIZIONE CORPOREA — memoria InBody, pesi intermedi, silhouette segmentale
Righe 13931-15798

- `13931` — _ibFmtBreve
- `14393` — _renderPesiIntermediSection
- `14508` — aggiungiPesoIntermedio
- `14524` — eliminaPesoIntermedio
- `14534` — _ibSilhouetteSegmentale
- `10686` — pct
- `10692` — colMagra
- `10698` — colGrassa
- `10706` — colTroncoGrassa
- `15798` — renderPdInbody

---

### COMPOSIZIONE CORPOREA — render scheda InBody paziente
Righe 16106-16106

- `16106` — renderPdMacros

---

### MOTORE TDEE — render scheda macros, calcolo MET/NEAT/TEF, ciclizzazione, storico TDEE
Righe 16508-19708

- `16508` — aggiornaLabelMacros
- `16526` — calcolaMacros
- `16667` — applicaSchema
- `16702` — _TRAGUARDO_SOGLIE *(P122 — soglie grasso essenziale per sesso)*
- `16708` — _traguardoSoglie *(null se il sesso manca: nessun ripiego)*
- `16730` — _misuraDaReferto *(P127 — UN referto letto con le regole del traguardo: usata anche dalla verifica al controllo)*
- `16763` — _traguardoMisura *(InBody piu' recente · %grasso SEMPRE derivata dalla magra · rileva referti incoerenti)*
- `16774` — _traguardoModoDaCategoria *(dimagrimento vs ricomposizione, dalla categoria della Tappa 2)*
- `16792` — calcolaTraguardoComposizione *(due scenari, fascia, avvisi · dal 26/7 modo dimagrimento|ricomposizione)*
- `16905` — _traguardoGet *(normalizza p.obiettivoPercorso)*
- `16919` — _traguardoScrivi *(UNICO punto di scrittura: clinico + storico + specchio pesoTarget)*
- `16975` — _OB_CATEGORIE *(P122 T2 — categorie dell'obiettivo del paziente)*
- `16989` — _obiettivoPazienteDaForm *(P122 T2 — form → obiettivoPercorso.paziente, no-op senza markup)*
- `17021` — _traguardoConfrontoAspettativa *(pura · dal 26/7 riconosce le direzioni opposte guardando il peso attuale)*
- `17054` — _traguardoVocePazienteHtml *(riga "La voce del paziente" nel pannello 🎯)*
- `17096` — _STRADE_DEFAULT *(P123 — le tre velocità standard: −10/−15/−20%)*
- `17104` — _traguardoGrassoDaTogliere *(pura: i kg di grasso, quasi indipendenti dal muscolo previsto)*
- `17115` — _stradaCalcola *(kcal, ritmo sul grasso, settimane, data, guardrail)*
- `17142` — _stradaAllaScadenza *(dove sarà alla data che conta per il paziente)*
- `17157` — _stradeVerso *(le strade complete + percentuale libera)*
- `17204` — _VC_TOLLERANZA_PCT / _VC_GIORNI_MIN / _VC_GIORNI_MIN_RITARO / _VC_COPERTURA_MIN_PCT / _VC_MAGRA_PRUDENZA_GG *(P127 — soglie cliniche della verifica)*
- `17214` — _mediaSlotPrescritta *(media pesata sui giorni di un campo dello storico target; la usa anche _kcalMediaPrescrittaOss)*
- `17234` — _vcDeficitSlot *(deficit di uno slot: campo offset o kcal−tdee per gli slot vecchi)*
- `17242` — _vcTratto *(P127 — cosa è cambiato fra due referti, previsto vs reale, TDEE misurato)*
- `17296` — _vcTraguardoSalvato *(traguardo ricostruito dal salvato, per la scheda Percorso)*
- `17306` — _verificaControllo *(P127 — motore puro: tratto recente, quadro dall'inizio, residuo al ritmo reale)*
- `17344` — _verificaControlloHtml *(blocco 🔎, unica fonte per pannello 🎯 e scheda Percorso; azioni solo dove c'è il campo kcal)*
- `17436` — _vcRitara *(scrive le kcal ritarate nel campo regime: propone, non salva)*
- `17454` — _stradeHtml *(blocco 🛣, nascosto in chetogenica)* · `13350` _stradaPctExtra
- `17585` — _stradaUsa *(imposta il regime e propone di riscrivere le fasi)*
- `17609` — _traguardoPanelHtml *(guscio statico: selettore modo + campo pertinente + avviso referto incoerente)*
- `17671` — _traguardoAnteprima *(ridisegna solo #trg-out: niente perdita di focus)*
- `17809` — _traguardoAllineaManuale *(registra come revisione il traguardo scritto a mano)*
- `17824` — _traguardoUsa *(applica lo scenario scelto, salva, ridisegna)*
- `17849` — _renderRifPesoBox
- `17904` — _usaRifPeso
- `17908` — _aggiornaRifPesoTarget
- `17911` — _aggiornaRegimeSlider
- `18572` — _presetRegime
- `18576` — _initRegimeSliderDaPaziente
- `16633` — ricalcolaLAF
- `18754` — renderStoricoTDEE
- `18796` — attivaSlotTDEE
- `18813` — eliminaSlotTDEE
- `18826` — _toggleCiclizzazione
- `18832` — _aggiornaAnteprimaCiclizzazione
- `18850` — salvaCalcoloMacros
- `19165` — _metAllenamento
- `19404` — _neatFrazione
- `19523` — _larnLafStileVita
- `19540` — _regimeOffset
- `19550` — _componiRegimeText
- `19583` — _mifflinBMR *(P114 passo 7 — MB teorico Mifflin-St Jeor)*
- `19595` — _crossCheckMifflin *(P114 passo 7 — confronto MB InBody vs Mifflin, bandierina >15%)*
- `19602` — calcolaTDEE *(dal 24/7 restituisce anche `crossCheck`, P114 passo 7)*
- `19708` — renderPianoPage

---

### GENERATORE PIANI — validatore clinico (regola 75/20/5, validaPiano, override, gate export)
Righe 19726-20193

- `19726` — renderTargetBadge
- `17819` — verificaRegola_75_20_5
- `17856` — renderBadge75_20_5
- `19871` — _validaNorm
- `19874` — _validaMatchTermine
- `19882` — _validaCostruisciListe
- `13276` — addA
- `13277` — addR
- `13278` — addE
- `19933` — _validaTesto
- `19954` — validaPiano
- `20028` — _validaFirmaBlocchi
- `20035` — renderBadgeValidatore
- `20081` — _validaVaiAlGiorno
- `20098` — apriPannelloValidatore
- `13472` — esc
- `20155` — _validaEseguiOverride
- `20178` — validaGateExport
- `20193` — renderRiepilogoSettimana

---

### GENERATORE PIANI — riepilogo settimana, rendering piano con tab, template
Righe 20326-20972

- `13570` — abbr
- `13575` — isSab
- `13577` — buildVistaA
- `13581` — righeCategoria
- `13633` — buildVistaB
- `13639` — barColor
- `13644` — barW
- `13652` — barRow
- `13673` — getTabContent
- `13677` — tabBtn
- `20326` — pianoPazSelezionato
- `20473` — renderPianoConPillTabs
- `13846` — _renderGiornoGen
- `13890` — _dc
- `13891` — _dd
- `13898` — rowG
- `20725` — renderPanelMacrosGiorno
- `20868` — pmgCambiaGrammi
- `20895` — riapriPiano
- `20933` — _montaPianoCorrente
- `20972` — pushTemplateSupabase

---

### TEMPLATE PIANI — CRUD template, conflitti alimenti esclusi/allergie
Righe 20983-21458

- `20983` — pullTemplateSupabase
- `20994` — delTemplateSupabase
- `21004` — _promptTemplateNome
- `21029` — _creaTemplateDaJSON
- `21052` — salvaComeTemplate
- `21063` — salvaComeTemplateDaPiano
- `21072` — _normNomeAlim
- `21073` — _escRegAlim
- `21074` — _raccogliAlimentiDaPiano
- `21085` — _alimentiEsclusiPaziente
- `21097` — _trovaConflittiTemplate
- `21115` — _mostraAvvisoConflitti
- `21139` — applicaTemplate
- `21157` — apriPickerTemplate
- `21185` — _pickPaziente
- `21209` — applicaTemplatePick
- `21213` — rinominaTemplate
- `21224` — eliminaTemplate
- `21234` — renderLibreriaTemplate
- `21263` — renderStoricoPiani
- `21322` — eliminaPiano
- `21338` — _getActiveMacrosTarget
- `21362` — getTargetAttivi
- `21399` — calcolaTargetsCiclizzazione
- `21425` — _setupPianoTargets
- `21449` — getStagioneCorrente
- `21458` — costruisciPrompt

---

### GENERATORE PIANI — costruzione prompt AI (costruisciPrompt)
Righe 21929-21929

- `14882` — _ricSlots
- `14958` — _ricPescaBilanciata *(P119 — pescata bilanciata dell'ispirazione, annidata in costruisciPrompt)*
- `21929` — toggleRegolePiano

---

### REGOLE PIANO / MODELLI ROTAZIONE — editor modelli custom, frequenze pasti
Righe 21938-22400

- `21938` — aggiornaUIcolazione
- `21948` — salvaRegolePiano
- `22009` — _isModelloSistema
- `22012` — _isModelloSistemaModificato
- `22024` — caricaModelliCustomLocal
- `22038` — salvaModelliCustomLocal
- `22059` — _migraRecordCustom
- `22077` — _syncAliasLegacy
- `22086` — caricaAlimentiCustom
- `22110` — pushAlimentiCustomSupabase
- `22120` — pullAlimentiCustomSupabase
- `22134` — pushModelliSupabase
- `22152` — pullModelliSupabase
- `22177` — _calcolaFreqDaModello
- `22196` — aggiornaUImodello
- `22285` — popolaDropdownModelli
- `22313` — cambiaModelloRotazione
- `22319` — ripristinaModelloOriginale
- `22342` — eliminaModelloCustom
- `22360` — mostraAnteprimaModello
- `22370` — apriEditorModello
- `22400` — _renderGrigliaModello

---

### MODELLI ROTAZIONE — editor griglia visuale, salvataggio; AI CALL — auth token, aiCall generico
> Nota: dopo P66c + pulizia (18 lug 2026) i numeri di riga di quest'area e successive si sono spostati; usare grep per conferma.
Righe 22669-22907

- `15738` — rerender
- `22669` — _salvaModelloDaEditor
- `22711` — caricaRegolePiano
- `22741` — _aiPronto  (P66c: sostituisce getAnthropicKey — chiave AI solo server-side)
- `22776` — _aiLogUsage
- `22798` — _aiProxyUrl
- `22804` — _aiTokenPerProxy
- `22833` — aiCall
- `16144` — fetchConTimeout
- `16160` — unTentativo
- `22907` — _normalizzaPianoNuovo

---

### GENERATORE PIANI — normalizzazione/espansione piano AI, stile frutta
Righe 22986-23126

- `16216` — _risolviCollisioniCelle
- `22986` — espandiPiano
- `16287` — al2
- `16288` — espPasto
- `23046` — getFruttaStile
- `23053` — _fruttaGetPasto
- `23063` — _fruttaContaRigheRicetta
- `23067` — _fruttaIndiceBasePasto
- `23087` — getFruttaMarker
- `23100` — fruttaMarkerHtml
- `23108` — _fruttaCheckboxHtml
- `23117` — toggleFrutta
- `23126` — _appendToggleFruttaStile

---

### COMPOSITORE MANUALE — griglia celle, drag&drop, swap/alt alimenti, editor ricetta inline
Righe 23162-24436

- `23162` — _renderCelleGriglia
- `23242` — _renderRicetteTestuali
- `23281` — scambiaRicette
- `16586` — _ricDragTrovaRigaSotto
- `16592` — _ricDragPulisciEvidenza
- `16595` — _onPointerMove
- `16611` — _onPointerUp
- `23352` — _renderCelleHtml
- `23360` — toggleCellaMenu
- `23379` — closeAllCellaMenus
- `23387` — _trovaPasto
- `23395` — cellaSposta
- `23449` — cellaCancella
- `23470` — apriEditGrammatura
- `16789` — salva
- `23518` — cellaSwap
- `23538` — cellaRimuoviAlt
- `23552` — cellaAggiungiAlt
- `23655` — _mostraPopupAggiungiAlt
- `16968` — renderLista
- `23740` — apriEditRicetta
- `23749` — aggiungiRicetta
- `23765` — rimuoviRicetta
- `23774` — _mostraPopupEditRicetta
- `17112` — renderListaRicette
- `17141` — renderRicettario
- `17144` — renderParziali
- `17148` — salvaRicetta
- `23936` — ngAggiungiSpuntinoVuoto
- `23952` — apriAggiungiCella
- `17254` — risolviCompatibili
- `24048` — _apriPopupRicettaComposta
- `17376` — aggiornaMacros
- `24140` — _mostraPopupSceltaCategoriaAlimento
- `17499` — vaiAlleCategorie
- `24281` — _aggiornaPianoBox
- `17594` — _renderGiornoAttivo
- `24436` — parseJSONSicuro

---

### GENERATORE PIANI — parsing risposta AI, schema tool-use, chiamata generazione (chiamaGeneraPiano)
Righe 24484-24876

- `24484` — _attesoStrutturaPiano
- `24504` — _confrontaStrutturaPiano
- `24534` — _costruisciPromptDelta
- `24561` — _pianoToolSchema
- `24636` — _pianoMaxTokens
- `24645` — _estraiPianoDaRisposta
- `24667` — chiamaGeneraPiano
- `24834` — mostraLoadingSteps
- `18123` — render
- `24876` — apriAIWhatsApp

---

### MESSAGGISTICA AI — WhatsApp assistito, varianti, storico messaggi
Righe 24943-25520

- `24943` — generaMessaggioAI
- `25048` — copiaMessaggioAI
- `25058` — salvaInStorico
- `25070` — salvaVarianteAI
- `25085` — renderVariantiSalvate
- `25104` — usaVariante
- `25122` — eliminaVariante
- `25133` — renderStoricoMsg
- `25149` — apriWhatsApp
- `25520` — generaPiano

---

### COMPOSITORE MANUALE — editor manuale piano completo (creazione, drag&drop, ricerca alimenti)
Righe 25698-27195

- `25698` — _ngColoreSemaforoNome
- `25706` — apriSceltaModalitaPiano
- `25741` — _ngChiudiModalita
- `25744` — _ngCostruisciGiornoVuoto
- `25777` — _ngCostruisciGiornoSpeciale
- `25788` — _ngIndiceInizioSpeciali
- `25799` — _ngModalitaNomeGiorno
- `25805` — _ngImpostaModalitaNomeGiorno
- `25808` — _ngLettera
- `25815` — _ngEtichettaGiorno
- `25835` — _ngEtichettaGiornoBreve
- `25849` — _ngToggleGiornoSpeciale
- `25873` — _ngRenderPannelloSpeciale
- `25941` — _generaGiornoSpecialeAI
- `26041` — _ngGiornoHaContenuto
- `26053` — _ngCreaPianoManuale
- `26076` — _ngScrollTabGiorni
- `26086` — _ngAbilitaDragScroll
- `26123` — _ngCambiaNumeroGiorni
- `26155` — _ngRenderEditorManuale — LEGACY (14 lug sera): non più nel percorso vivo, Componi a mano ora usa _renderGiornoGen
- `26169` — _ngRenderAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaRenderPannelloAlimenti nel percorso vivo
- `26210` — _ngToggleCat
- `26219` — _ngFiltraAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaFiltro nel percorso vivo
- `26243` — _ngRenderPianoDestra — LEGACY (14 lug sera): fallback, Componi a mano ora renderizza via _renderGiornoGen
- `26399` — _ngSalvaPianoManuale
- `26425` — _ngParseIngrediente
- `26449` — _ngScomponiIngredienti
- `26461` — _ricCalcolaMacroDaIngredienti
- `26479` — _ricRicalcolaMacroLive
- `26486` — _ricAggiornaInfoMacro
- `26500` — _ricRicalcolaMacroLiveNow
- `26524` — _ngTrovaCategoriaAlimento
- `26557` — _ngPescaRicetta
- `26600` — _ngScomponiRicettaNelPasto
- `26637` — _ngDragStart
- `26648` — _ngDragStartCella
- `26659` — _ngDragOver — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragOver
- `26666` — _ngDragLeave — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragLeave
- `26671` — _ngDrop — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDrop
- `26690` — _ngAggiungiAlimento
- `26715` — _ngRimuoviAlimento
- `26729` — _ngDopoModifica
- `26747` — _garaRenderPannelloAlimenti (14 lug sera: pannello alimenti unificato — ricerca, semaforo, filtro solo-paziente)
- `26800` — _garaFiltro (14 lug sera: filtro combinato ricerca + solo-paziente per il pannello unificato)
- `26829` — _garaDragOver (14 lug sera: drop-zone pasto generatore — evidenzia + mostra grammi proposti)
- `26846` — _garaDragLeave (14 lug sera: drop-zone pasto generatore — reset evidenza)
- `26854` — _garaDrop (14 lug sera: drop-zone pasto generatore — inserisce alimento via _ngAggiungiAlimento)
- `26926` — gramTestoCasalingo
- `26952` — _appendToggleNutrizionali
- `26995` — _appendTogglePromemoria
- `27024` — _appendBtnConcetti
- `20293` — _refreshBtnConcetti
- `27170` — cpFromEmoji
- `27176` — getEmojiCp
- `27195` — generaPDF

---

### LISTA DELLA SPESA (P84) — motore, vista a riquadri, PDF diretto, condivisione
Righe ~15057-15410. NB: l'aggiunta di P84 ha spostato IN GIÙ di ~280 righe tutte le sezioni successive (EXPORT, ecc.): i numeri sotto qui sono aggiornati, quelli delle sezioni seguenti no — fare grep di conferma.

- `25170` — _SPESA_CAT_ORDINE / _SPESA_CAT_LABEL / _SPESA_CAT_GENERICHE / _SPESA_CAT_COLORE (config categorie: ordine, etichette, quali sono "generiche", colori riquadri)
- `25192` — _spesaTagliaFrutta (taglia frutta: 50=piccoli, 100=medi, 150=interi — valori fissi)
- `25197` — _spesaNorm · `15087` — _spesaEsc · `15091` — _spesaEsclusa (esclude sale e olio) · `15098` — _spesaFormattaQta · `15105` — _spesaQtaVoce
- `25223` — costruisciListaSpesa (MOTORE PURO: piano → lista aggregata per categoria; solo principali, no alternative; esclude sabato cena libera; frutta/verdura/frutta secca come voci a porzioni raggruppate per grammatura)
- `25311` — _spesaTestoWhatsApp
- `25327` — _spesaHtml (vista a riquadri colorati, due colonne bilanciate LPT + ordine canonico)
- `25372` — mostraListaSpesa (overlay + pulsanti Scarica PDF / Condividi PDF)
- `25395` — stampaListaSpesa (LEGACY window.print, non più collegata) · `15292` — copiaListaSpesa (LEGACY clipboard, non più collegata)
- `25423` — _spesaHexRgb · `15315` — _spesaCostruisciPDF (disegna il PDF con jsPDF, due colonne)
- `25483` — scaricaListaSpesaPDF (download diretto, un click)
- `25491` — whatsappListaSpesa (LEGACY wa.me testo, non più collegata)
- `25503` — condividiListaSpesaPDF (navigator.share col PDF allegato; fallback download su desktop)

Pulsante d'ingresso: `🛒 Lista della spesa` in renderPianoConPillTabs (ramo attivo _renderGiornoGen), sotto ai pulsanti del piano.

---

### EXPORT — generazione PDF piano (generaPDF)
Righe 28347-28347

- `20460` — fetchEmojiB64
- `20478` — _generaPDFSync
- `20563` — loadEmojiSync
- `20569` — drawEmoji
- `20580` — safe
- `20591` — setFont
- `20597` — measure
- `20603` — gramText
- `20612` — pastoOf
- `20621` — macroDelPasto
- `20666` — kcalDelPasto
- `20670` — macroDelGiorno
- `20688` — kcalDelGiorno
- `20691` — formatValori
- `20701` — drawCopertina
- `20834` — measurePasto
- `20884` — groupCelleByOrdine
- `20894` — cellHeight
- `20903` — drawDayHeader
- `20918` — drawPasto
- `20958` — stripEmojiPDF
- `21091` — drawCella
- `21428` — collectCp
- `21434` — getEmojiCpStandalone
- `28347` — openInbody

---

### COMPOSIZIONE CORPOREA — salvataggio InBody, ascolta progresso vocale
Righe 28361-28573

- `28361` — salvaInbody
- `28431` — delInbody
- `28438` — ascoltaProgresso
- `21688` — d
- `21689` — fD
- `28573` — buildSemBadges

---

### ALIMENTI CUSTOM + P108 FASE 1 (sezione "Alimenti") — editor, badge semaforo per condizione, CRUD custom, archivia/ripristina
Righe 28601-29388

- `28601` — buildSemLegenda
- `28615` — renderAlEditor
- `28712` — _alimNomeRegex
- `28720` — _alimGiorniDaPiano
- `28728` — _scanGiorniPerNome
- `28743` — scanRiferimentiAlimento
- `28772` — _alimRefsRighe
- `28778` — rinominaAlimentoCustom
- `21991` — _renameInGiorni
- `22010` — _renameInPianoRecord
- `28866` — modificaAlimentoCustom
- `28886` — ripristinaValoriPrecedentiAlimento
- `28898` — _resetAlimModal
- `28910` — apriNuovoAlimentoCustom
- `28916` — salvaAlimentoCustom
- `28986` — eliminaAlimentoCustom
- `29294` — _alimFonteBadge
- `29299` — renderAlimentiPage
- `22217` — E
- `29370` — archiviaAlimentoCustom
- `29388` — ripristinaAlimentoCustom

---

### SCANNER BARCODE — P110 (Open Food Facts) — camera nativa/ZXing, fetch OFF, precompilazione form, dedup
Righe 29415-30051

- `29415` — _bcSetStatus
- `29417` — apriScannerBarcode
- `29425` — chiudiScannerBarcode
- `29430` — _bcStopCamera
- `29438` — _bcModaleAperto
- `29440` — _bcAvviaCamera
- `29451` — _bcAvviaNativo
- `29471` — _bcAvviaZXing
- `29480` — _bcZXStart
- `29491` — _bcErroreCamera
- `29499` — cercaBarcodeManuale
- `29505` — _barcodeTrovato
- `29676` — cercaBarcodeOFF
- `29705` — _bcProdottoNonTrovato
- `29720` — _bcPrecompilaForm
- `22477` — num
- `29765` — togAl
- `29818` — selCatAl
- `25402` — selTuttiAl
- `29883` — _appIdAnag  (P140 T1)
- `29893` — _appSyncPaz  (P140 T1)
- `29937` — _appSpecchioInverso  (P140 T2)
- `29963` — _appRitiraSpecchio  (P140 T2)
- `29994` — _appAncoraTappe  (P140 T2)
- `30013` — _appTappe  (P140 T2)
- `30034` — _appMigraPaziente  (P140 T1)
- `30044` — _appMigraTutti  (P140 T1)
- `30051` — getEventi

---

### CALENDARIO APPUNTAMENTI — viste mese/settimana/giorno, eventi, disponibilità
Righe 30067-30536

- `30067` — setCalView
- `30077` — calPrev
- `30078` — calNext
- `30079` — calToday
- `30081` — renderCal
- `30095` — renderCalMonth
- `30122` — renderCalWeek
- `30155` — renderCalDay
- `30206` — selGiorno
- `30220` — setDisp
- `30225` — openAddEvento
- `30238` — openAddEventoPaz
- `30244` — toggleEntrataCheck
- `30249` — salvaEvento
- `30291` — _evTestoPromemoria  (P140 T1)
- `30297` — openEvDetail
- `30352` — delEvento
- `30374` — copyMsg
- `30386` — aggDateCal
- `27020` — syncInizio
- `27021` — syncControllo
- `30399` — aggiornaPrev
- `30424` — apriEventoDaScheda  (P140 T2)
- `30438` — _appAggiornaOreScheda  (P140 T2)
- `30455` — renderRic
- `30482` — openNuovaRic
- `30483` — editRic
- `30493` — salvaRic
- `30518` — delRic
- `30536` — renderEntrate

---

### RICETTARIO — CRUD ricette
Righe 30622-30682

- `30622` — aggiungiEntrataPerPaziente
- `30639` — openNuovaEntrata
- `30653` — salvaEntrata
- `30674` — delEntrata
- `30682` — startVoiceRicetta

---

### RICETTARIO — input vocale, suggerimento AI ricetta; CONCETTI EDUCATIVI — modale allegati
Righe 30712-31427

- `30712` — aiSuggerisciRicetta
- `30757` — renderConcettiModal
- `30776` — apriConcettiModal
- `30803` — salvaConcettiAllegati
- `30827` — _ibNormalizzaData *(P120 — data del test dal referto → YYYY-MM-DD o null)*
- `30865` — _ibOrdinaPerData *(P120 — invariante: p.inbody sempre ordinato per data)*
- `31008` — loadInbodyPDF
- `31129` — _vitdLabel
- `31133` — getIntegratori
- `31137` — getIntegraWant
- `31150` — _chiaviSpuntate *(P148 — risolve le etichette salvate in chiavi, regola 21)*
- `31158` — setIntegratori
- `31175` — setIntegraWant
- `31203` — _infoIntegratoreHtml *(P148 — contenuto del pannello ⓘ)*
- `31231` — mostraInfoIntegratore *(P148 — apre/chiude il pannello sotto la griglia)*
- `31243` — renderCaselleIntegratori *(P148 — genera le caselle dal catalogo; va chiamata PRIMA di setIntegratori, altrimenti le spunte non trovano gli elementi)*
- `31304` — getPatologieChip
- `31305` — getAllergieChip
- `31306` — setPatologieChip
- `31307` — setAllergieChip
- `31308` — getPatologie
- `31309` — getAllergie
- `31310` — setPatologieFromStr
- `31317` — setAllergieFromStr
- `31330` — getSdvChip
- `31331` — getCspChip
- `31332` — setSdvChip
- `31333` — setCspChip
- `31334` — setSdvFromStr
- `31335` — setCspFromStr
- `31339` — getBudget
- `31340` — setBudget
- `31345` — renderCalAnno
- `31376` — comprimeImmagine
- `31398` — uploadImmagineConcetto
- `31417` — rimuoviImmagineConcetto
- `31427` — renderConcettiPage

---

### CONCETTI EDUCATIVI — pagina gestione, riscrittura AI, upload immagini
Righe 31493-31577

- `31493` — entraSelConcetti
- `31494` — annullaSelConcetti
- `31495` — toggleConcettoSel
- `31500` — eliminaConcettiSelezionati
- `31519` — confermaEliminaConcetti
- `31534` — aiRiscriviConcetto
- `31548` — editConcetto
- `31566` — salvaConcetto
- `31577` — openNuovoConcetto
- `27519` — getAgendaPersonale

---

### DASHBOARD — agenda personale, todo, promemoria
Righe 31614-31614

- `27520` — saveAgendaPersonale
- `27521` — getAgendaTodo
- `27522` — saveAgendaTodo
- `27524` — pulisciAgendaVecchia
- `27528` — navigaAgenda
- `27537` — toggleFormAgenda
- `27538` — toggleFormTodo
- `27540` — salvaAgendaItem
- `27554` — salvaTodoItem
- `27566` — toggleAgendaFatto
- `27574` — toggleTodoFatto
- `27587` — _catCol
- `27589` — renderAgendaDx
- `31614` — renderDashboard

---

### DASHBOARD — home, scadenze/alert controlli in ritardo
Righe 31726-32057

- `31726` — renderScadenzeAlert
- `31992` — _scadGestiti  (P144)
- `32002` — _scadPota  (P144)
- `32017` — _scadMigraDaLocalStorage  (P144)
- `32040` — segnaGestito
- `32057` — archiviaPaz

---

### PAZIENTI — archiviazione/ripristino/eliminazione
Righe 32066-32141

- `32066` — ripristinaPaz
- `32074` — eliminaPaz
- `32119` — getDove
- `32123` — setDove
- `32141` — salvaCredenzialiPersistenti

---

### AUTENTICAZIONE — login/signup/recovery, refresh token, sessione Supabase
Righe 32146-32624

- `32146` — getCredenzialiPersistenti
- `32159` — cancellaCredenzialiPersistenti
- `32171` — rinnovaSessioneConRefreshToken
- `32203` — getSessioneSalvata
- `32222` — salvaSessione
- `32232` — cancellaSessione
- `32236` — eseguiLogin
- `32283` — eseguiLogout
- `32305` — mostraApp
- `32310` — verificaSessioneEAvvia
- `32343` — assicuraTokenValido
- `32372` — _garantiscoSessionePerSync
- `32384` — avviaRinnovoTokenPeriodico
- `32388` — fermaRinnovoTokenPeriodico
- `32397` — _authReset
- `32402` — _authMostra
- `32405` — mostraLogin
- `32406` — mostraRegistrazione
- `32407` — mostraRecupero
- `32408` — mostraNuovaPassword
- `32411` — eseguiRegistrazione
- `32449` — eseguiRecuperoPassword
- `32478` — eseguiNuovaPassword
- `32512` — _parseHashParams
- `32519` — _pulisciHash
- `32523` — gestisciRitornoAuth
- `32624` — renderPianoBox

---

### GENERATORE PIANI — rendering box piano, pannello scelta ricette, patch piano
Righe 32696-32797

- `32696` — apriPannelloRicette
- `32725` — chiudiPannelloRicette
- `32733` — applicaRicettaPasto
- `32769` — inizializzaP2
- `32781` — deepClone
- `30143` — applicaPatch
- `32797` — _aggiornaLabelSalvaPiano
- `24992` — getHint
- `24997` — validaInput
- `25022` — attacca
- `25029` — attaccaTutti
- `25037` — wireCatChips

---
