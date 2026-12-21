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
Righe 4050-4831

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
- `4785` — _registraTombstone
- `4793` — _tombstoneAttivi
- `4805` — _fondiTombstones
- `4819` — _mergeTombstonesRemoti *(dal 24/7 legge il meta da `collections`, P74 1d)*
- `4831` — _applicaTombstones
- `4692` — _pazFetchMeta *(P74 1d — solo `collections`)*
- `4713` — _collectionsUpsert *(P74 — scrittura primaria dei 4 meta-record dal cutover 1d)*
- `4735` — _collectionsFetch *(P74 1d — lettura unica dei meta-record)*
- `4758` — _analisiSangueUpsert *(P74 fase 2 — scrittura ombra analisi del sangue, 24/7)*

---

### SYNC SUPABASE — push/pull ricette/pazienti, tombstones, conflitti (P69)
Righe 4855-5367

- `4855` — supaHeaders
- `4869` — pushRicetteSupabase
- `4940` — pullRicetteSupabase
- `4964` — delRicetteSupabase
- `4976` — delPazienteSupabase
- `4992` — pushToSheets
- `5097` — pullFromSheets
- `5182` — syncNow
- `5201` — sincronizzaTutto
- `4360` — stpSet
- `4365` — stpMsg
- `5337` — testConnSupabase
- `5367` — _p68LogSaveAnonimo

---

### SYNC SUPABASE — save paziente, piani/cache piano, entrate, eventi
Righe 5381-5907

- `5381` — save
- `5399` — _pushRigaPerId
- `5433` — _flushDirtyIds
- `5516` — _p69LoadBaseline
- `5519` — _p69StoreBaseline
- `5522` — _p69SetBaseline
- `5526` — _p69DropBaseline
- `5530` — _p69SetBaselineFromRows
- `5536` — _p69NomePaz
- `5541` — _p69InList
- `5549` — _p69RilevaConflitti
- `5585` — _p69DialogoConflitti
- `4738` — chiudi
- `5619` — _p69RisolviRicarica
- `5651` — _p69EsportaLocali
- `5664` — _p69RisolviSovrascrivi
- `5677` — pushPianoSupabase
- `5699` — pullPianiSupabase
- `5715` — delPianoSupabase
- `5731` — delPianiPazienteSupabase
- `5743` — pushCachePianoSupabase
- `5760` — caricaCachePianoSupabase
- `5782` — pushEntrateSupabase
- `5806` — pullEntrateSupabase
- `5820` — delEntrataSupabase
- `5828` — pushEntrataSupabase
- `5839` — pushEventoSupabase
- `5852` — pushEventiSupabase
- `5876` — pullEventiSupabase
- `5896` — delEventoSupabase
- `5907` — _pianoCacheKey

---

### UI GENERALE — config AI key, notifiche, navigazione (goTo/tab/modali)
Righe 5938-6049

- `5938` — _salvaPianoCache
- `5943` — _caricaPianoCache
- `5949` — salvaCfg
- `5950` — testConn
- `5957` — testaAntKey
- `5968` — initAntCard
- `5971` — esporta
- `5972` — importa
- `5977` — goTo
- `5993` — closeM
- `6001` — ngChiudiModale
- `6010` — ngChiudiPopupCoppia
- `6014` — ngAggiungiX
- `6025` — ngUpgradeModali
- `6045` — mTab
- `6046` — aggiornaEta
- `6047` — toggleOrarioNote
- `6048` — pdTab
- `6049` — notif

---

### PAZIENTI — registro: lista/card/kanban, apertura, editing, salvataggio, routine
Righe 6057-9538

- `6057` — getPazView
- `6058` — setPazView
- `6067` — _pazStatoPiano
- `6075` — _pazUrgenzaControllo
- `6090` — _pazBadgePrenotato  (P142)
- `6097` — pazSegnaArrivato  (P142)
- `6103` — _pazStatoTagHtml
- `6120` — _pazAggiornaFiltroRegimi
- `6128` — renderPaz
- `6186` — _renderPazCard
- `6211` — _renderPazLista
- `6238` — _renderPazKanban
- `6276` — openNuovoPaz
- `6303` — editPaz
- `6387` — REGOLE_SEMAFORO_ALIMENTI *(15 condizioni cliniche → grigi/celesti; globale dal 26/7 per essere verificabile dal test)*
- `6834` — _SEM_COLORI_LEGACY / `6105` _SEM_COLORI_AUTO *(F9 — unico vocabolario dei colori automatici)*
- `6839` — NOMI_CONDIZIONE_SEMAFORO *(etichette delle 15 condizioni, usate anche dal riquadro della scheda)*
- `6861` — _semaforoCondizioniAttive *(le condizioni spuntate su un paziente)*
- `6872` — _semaforoMigraPaziente *(F9 — toglie i colori legacy e ricalcola; idempotente)*
- `6883` — _semaforoMigraTutti *(passata su tutti i pazienti in memoria, con conteggio)*
- `7038` — applicaRegoloSemaforo *(dal 26/7 pulisce TUTTI e sei i colori automatici, non solo i suoi due)*
- `7142` — trovaChiaveAlimento *(match esatto sul nome: se non trova, la regola è ignorata in silenzio — vedi test s2-regole-nomi-alimenti)*
- `7166` — _pazNumOPrec *(F7 — campo assente = valore precedente, non azzeramento)*
- `7178` — _pazPreservaCampi *(F5 — l'anagrafica non cancella i campi che il form non gestisce)*
- `7184` — salvaPaz
- `7334` — openPaz
- `8922` — catalogoIntegratoriAttivi *(P148 — voci proponibili, esclude quelle ritirate)*
- `8926` — integratorePerChiave *(P148)*
- `8962` — _normEtichettaIntegr *(P148)*
- `8970` — chiaveIntegratore *(P148 — etichetta storica → chiave stabile, regola 21)*
- `8988` — migraEtichetteIntegratori *(P148 — {chiavi, liberi}: le sconosciute si conservano)*
- `9057` — integratoriDaSuggerireInRoutine *(P148 — ponte Clinica→Routine: suggerimento, mai aggiunta automatica)*
- `9073` — _suggerimentiDaClinicaHTML *(P148)*
- `9089` — renderPdRoutine
- `6723` — cardHTML
- `9258` — updateRoutineCampo
- `9266` — suggerisciPastoEQuando
- `9314` — pianoPiuRecenteDelPaziente *(P148 — piano più recente del paziente, già espanso)*
- `9327` — _macroRegolaRoutine *(P148 — 'g' o 'c' secondo la regolaOrario del catalogo)*
- `9335` — routineAmmetteAuto *(P148)*
- `9340` — routineSlotDelGiorno *(P148 — pasto di una voce IN UN GIORNO; la scelta manuale vince sempre)*
- `9351` — routineSlotPerGiornoNome *(P148 — stessa cosa per nome del giorno: è la forma usata dal PDF)*
- `9363` — routineAssegnazionePerGiorni *(P148 — [{giorno, slot}] per la scheda Routine)*
- `9376` — pesoAttualePaziente *(P148 — dall'InBody più recente, regola 10; mai congelato)*
- `9385` — doseIntegratoreRisolta *(P148 — dose per peso dei BCAA; senza referto non inventa numeri)*
- `9397` — filtroLibreria
- `9406` — renderLibreriaGrid
- `9427` — aggiungiDaLibreriaIdx
- `9456` — openModalRoutine
- `9463` — salvaRoutineVoce
- `9488` — salvaRoutine
- `9495` — mostraRoutinePopup
- `9523` — removeRoutineVoce
- `9538` — _renderAggiustamentiSection

---

### 📈 PERCORSO — timeline di periodizzazione (P115 Tappe 1-5 COMPLETE, 24 lug 2026)
Righe 6021-6621 (numeri ESATTI al 24/7 notte, dopo la Tappa 5). ⚠️ Questo blocco (~600 righe) fa slittare tutti i numeri delle sezioni SUCCESSIVE a riga ~6020 rispetto all'ultima rigenerazione completa: per quelle sezioni fare grep di conferma. Rigenerazione completa alla prossima modifica strutturale.

- `7380` — _PERCORSO_TIPI (const: tipi fase, colori, pct default)
- `7387` — _percorsoGet *(normalizza p.percorso, scarta fasi invalide)*
- `7411` — _percorsoIntervalli *(fasi consecutive → date concrete dal/al)*
- `7425` — _percorsoFaseAt *(fase attiva a una data; dal incluso, al escluso)*
- `7434` — _percorsoKcalFase *(pct → kcal indicative via calcolaTDEE)*
- `7457` — _percorsoProiezione *(Tappa 2 — proiezione ibrida teorica/calibrata, cono, obiettivo a intervallo)*
- `7515` — _percorsoDataBreve *(ISO → "12 set")*
- `7532` — _percorsoSerieEnergia *(Tappa 3 — serie introito/TDEE stimato/TDEE osservato per la corsia energia)*
- `7571` — _percorsoSerieMassaMagra *(Tappa 4 — solo InBody: punti {data,m,pg})*
- `7590` — _percorsoConsuntivo *(Tappa 5 — legge p.consuntivo scritto da P50: aderenza, extra kcal, ritardo=extra÷7700, settimane perse; oggi sempre ok:false)*
- `7632` — _PERCORSO_LAYERS_DEFAULT / _percorsoLayersState / _percorsoLayersGet *(Tappa 4 — stato interruttori, SOLO sessione, mai su p)*
- `7637` — percorsoLayerToggle *(Tappa 4 — inverte un solo strato)*
- `7643` — percorsoVistaPreset *(Tappa 4 — preset "tecnica"/"paziente")*
- `7659` — _percorsoPaz *(e a seguire i mutatori percorsoInit/SetInizio/AddFase/UpdFase/DelFase/MoveFase)*
- `7715` — _PERCORSO_MODELLI / _PERCORSO_GEN *(P122 T3 — 4 modelli + regole dei cicli)*
- `7733` — _percorsoGeneraFasi *(P122 T3 — pura: dal traguardo alle fasi, ritmo = quello della proiezione)*
- `7813` — _percorsoModelloSelectHtml
- `7822` — percorsoGeneraDaModello *(propone; conferma prima di sostituire fasi esistenti)*
- `7845` — _percorsoShiftGiorni *(pura: ancora = ultima pesata)*
- `7855` — percorsoRiallinea *(⏩ trasla il piano, riprende dal giorno-fase dell'interruzione)*
- `7882` — _TRG_TIPI / `6744` _TRG_COMPORTAMENTI *(P122 T4 — tipi di traguardo e libreria comportamenti)*
- `7904` — _traguardiGet · `6761` _traguardoValoreAttuale *(valore corrente dai dati esistenti, null se manca)*
- `7943` — _traguardoVerso *(auto: dedotto dalla partenza)* · `6803` _traguardoValuta · `6824` _traguardiValuta
- `7984` — traguardoAdd · `6852` traguardoUpd · `6867` traguardoDel · `6873` traguardoSegna
- `8042` — _COND_TIPI · `6897` _percorsoCondizione *(pura: la fase finisce per soglia — SOLO suggerimento)*
- `8058` — percorsoSetCondizione · `6927` percorsoChiudiFase *(esito fotografato, riapribile)*
- `8092` — _traguardiHtml *(blocco 🏁 in fondo alla scheda Percorso)*
- `8190` — _percorsoVistaPaz / `7049` _percorsoVistaPazAttiva *(P122 T5 — modalità di sessione)*
- `8197` — _percorsoVittorie *(pura: vittorie dall'inizio del percorso + flag ricomposizione)*
- `8235` — _percorsoNascondiPeso *(in fase di massa il peso non si mostra al paziente)*
- `8246` — _traguardoFaseCorrente *(traguardo della fase IN CORSO, non quello lontano)*
- `8274` — _traguardoTestoPaziente *(righe in italiano semplice, riusate dal messaggio WhatsApp)*
- `8307` — _vistaPazienteHtml *(i tre riquadri che guarda il paziente)*
- `8387` — _percorsoChartSvg *(due corsie: peso + massa magra + cono proiezione sopra, striscia aderenza in mezzo (solo con dati P50), energia (kcal) sotto — tutto gated dagli interruttori)*
- `8576` — renderPdPercorso *(scheda: badge fase, riga proiezione/obiettivo, riga Piano vs Realtà (solo con dati), toolbar interruttori, grafico, editor)*

*(Tappa 2 tocca anche `calcolaMacros`: box obiettivo con intervallo al posto della data secca.)*

---

### PAZIENTI — aggiustamenti terapia, note cliniche, semaforo alimentare (auto+legacy)
Righe 9623-9794

- `9623` — salvaAggiustamento
- `9656` — eliminaAggiustamento
- `9665` — renderPdNote
- `9700` — salvaNotaClinica
- `9715` — deleteNota
- `9724` — saveNote
- `9744` — resetSemaforoAuto *(F9 — pulsante 🔄 Ricalcola: pulisce gli automatici e rifà col sistema valido; il motore LEGACY non esiste più)*
- `9794` — costruisciContestoPaziente

---

### AI/FX — contesto paziente per prompt, ragionamento clinico automatico (avviaFX)
Righe 10035-10233

- `10035` — avviaFX
- `10063` — avviaAnalisi
- `10080` — _renderFlussoPanel
- `10124` — _riepEsc
- `10128` — _riepNum
- `10134` — _riepDelta
- `10142` — _riepDataSig
- `10160` — _riepParseFX
- `8087` — clean
- `10174` — _riepAggiornaFX
- `10200` — _riepToggleDomandaDefault
- `10212` — _riepAddDomanda
- `10225` — _riepRemoveDomanda
- `10233` — renderPdRiepilogo

---

### AI/FX — riepilogo paziente, ragionamento esteso, timeline, anamnesi
Righe 10445-10688

- `8218` — dCol
- `8336` — card
- `10445` — renderPdRagionamento
- `10533` — inviaMessaggioRag
- `10551` — concludiERiassumi
- `10565` — salvaRagionamento
- `10586` — apriGeneratoreDaRag
- `10594` — nuovaSessioneRag
- `10600` — cancellaSavedRag
- `10610` — renderPazTimeline
- `10647` — renderPdAnamnesi
- `10688` — renderPdAlimenti

---

### ANALISI DEL SANGUE — UI scheda paziente, diff import PDF, calcoli pannello, gruppi clinici
Righe 12657-13792

- `12657` — _anNorm *(P125 — testo confrontabile: minuscole, niente accenti)*
- `12663` — _anCorrisponde *(P125 — ricerca per parole-prefisso: "vit d" trova "Vitamina D")*
- `12669` — filtraAnalisi *(P125 — filtro dal vivo delle 119 voci)*
- `12703` — pulisciRicercaAnalisi
- `12709` — renderPdAnalisi
- `12765` — toggleAnalisiSection
- `12914` — loadAnalisiSanguePDF
- `12801` — _impPdfConfigurata
- `12802` — _impPdfLib
- `12812` — _impPdfApri
- `12825` — _impPdfPagina *(P124b — una pagina del PDF → immagine, con la rotazione RILEVATA, non quella dichiarata dal file)*
- `12846` — _impRuotaImmagine
- `12871` — _impRilevaRotazione *(P124b — chiamata piccola: di quanti gradi va girata la pagina)*
- `12890` — _impPromptPagina *(P124b — prompt di UNA pagina, con l'impronta della riga: valore+unità+riferimento)*
- `13089` — _impNormalizzaNumero *(P124 — numero all'italiana → punto decimale, conversione fatta dall'app e non dall'AI)*
- `13100` — _impNumeri
- `13108` — _impSembraIntervallo
- `13116` — _impUgualeAlRange
- `13125` — _impLimitiStd
- `13146` — _impFuoriScala
- `13155` — _impCorrezioneVirgola
- `13167` — _impTestoLimiti
- `13188` — _impRifPlausibile *(P124b — un "riferimento" che è un'unità di misura = riga disallineata)*
- `13201` — _impUnitaCanonica
- `13223` — _impStessaGrandezza *(P124b — stesso tipo di misura a meno del prefisso: nanomoli/micromoli/millimoli)*
- `13240` — _impUnitaCompatibili
- `13251` — _impControllaValore *(P124 — i controlli anti-errore su un valore estratto)*
- `13315` — mostraDiffAnalisi *(P124 — colonna Estratto modificabile + righe sospette deselezionate)*
- `13505` — _calcoloIncluso
- `13511` — toggleCalcoloIncluso
- `13533` — _renderCalcoliPannello
- `13574` — toggleGlossario
- `13579` — updateAnalisi
- `13638` — salvaAnalisi
- `13651` — applicaGruppoClinico
- `13680` — renderBoxGruppiCliniciSuggeriti
- `13712` — suggerisciGruppiClinici
- `13792` — renderMemoriaInbody

---
### RICHIESTA ANALISI DEL SANGUE — foglio per il medico curante (P116)
Righe 8602-9176 — catalogo voci, regole di preselezione, modale checklist, PDF, invio.

- `10818` — _richVal
- `10825` — _richBmi
- `10830` — _richPat
- `10836` — _richNum
- `10881` — _richPreselezione
- `10897` — richLeggiIntestazione
- `10901` — richSalvaIntestazione
- `10910` — apriRichiestaAnalisi
- `10930` — _richModaleHtml
- `11006` — _richEsc
- `11008` — _richMotivoCambia
- `11014` — _richToggleSez
- `11020` — _richAggiornaConteggi
- `11028` — _richMotivoCorrente
- `11038` — _richSelezione
- `11053` — _richTxt
- `11059` — _richCostruisciPDF
- `8969` — nuovaPagina
- `8970` — spazio
- `11155` — _richNomeFile
- `11160` — _richPrepara
- `11173` — _richRegistra
- `11178` — _richStato
- `11180` — richScaricaPDF
- `11229` — _richUpload
- `11231` — _richWaUrl
- `11238` — _richTestoWa
- `11252` — richInviaWhatsApp
- `11292` — richCopiaLink
- `11313` — _richStoricoHtml

---
### REFERTI DEL SANGUE DATATI — storico nel tempo (P118 tappa 1)
Righe 9194-9387 — migrazione, ordinamento, quadro attuale derivato, barra di selezione.

- `12434` — _refertoNuovoId
- `12437` — _refertoOggi
- `12441` — _refertoDataIt
- `12447` — _refertoConteggio
- `12461` — _refertiMigra
- `12488` — _refertiOrdinati
- `12499` — _refertoPiuRecente
- `12504` — _refertoInVista
- `12522` — _refertiApplica
- `12535` — _refertoCrea
- `12554` — refertoCambiaVista
- `12560` — refertoCambiaData
- `12572` — refertoNuovo
- `12580` — refertoDuplica
- `12589` — refertoElimina
- `12604` — _refertiBarraHtml

---

### RANGE DI RIFERIMENTO — tabella 119 voci + lettura dal referto (P118 tappa 2)
Righe 9367+ — RANGE_STD, formattazione intervalli, riga sotto ogni valore.

- `12047` — _rangeNum
- `12053` — _rangeTestoDa
- `12072` — _rangeCoppia
- `12082` — _rangeHtml

---
### ANDAMENTO NEL TEMPO — tracciato, variazione, grafico grande (P118 tappa 3)
Righe 9441-9745 — serie storica, regola del colore, sparkline, pannello in fondo.

- `12124` — _andLimiti
- `12145` — _andParseRangeLab
- `12158` — _andDistanza
- `12165` — _andValutazione
- `12178` — _andSerie
- `12192` — _andNum
- `12196` — _andDataBreve
- `12201` — _andMeseAnno
- `12209` — _andDominio
- `12223` — _andColore
- `12236` — _andSparkHtml
- `12262` — _andRigaHtml
- `12284` — _andEsamiSeguibili
- `12292` — andScegliEsame
- `12298` — _andPannelloHtml
- `12351` — _andGraficoGrande
- `12402` — _andPasso

---


### COMPOSIZIONE CORPOREA — memoria InBody, pesi intermedi, silhouette segmentale
Righe 13842-15709

- `13842` — _ibFmtBreve
- `14304` — _renderPesiIntermediSection
- `14419` — aggiungiPesoIntermedio
- `14435` — eliminaPesoIntermedio
- `14445` — _ibSilhouetteSegmentale
- `10686` — pct
- `10692` — colMagra
- `10698` — colGrassa
- `10706` — colTroncoGrassa
- `15709` — renderPdInbody

---

### COMPOSIZIONE CORPOREA — render scheda InBody paziente
Righe 16017-16017

- `16017` — renderPdMacros

---

### MOTORE TDEE — render scheda macros, calcolo MET/NEAT/TEF, ciclizzazione, storico TDEE
Righe 16419-19619

- `16419` — aggiornaLabelMacros
- `16437` — calcolaMacros
- `16578` — applicaSchema
- `16613` — _TRAGUARDO_SOGLIE *(P122 — soglie grasso essenziale per sesso)*
- `16619` — _traguardoSoglie *(null se il sesso manca: nessun ripiego)*
- `16641` — _misuraDaReferto *(P127 — UN referto letto con le regole del traguardo: usata anche dalla verifica al controllo)*
- `16674` — _traguardoMisura *(InBody piu' recente · %grasso SEMPRE derivata dalla magra · rileva referti incoerenti)*
- `16685` — _traguardoModoDaCategoria *(dimagrimento vs ricomposizione, dalla categoria della Tappa 2)*
- `16703` — calcolaTraguardoComposizione *(due scenari, fascia, avvisi · dal 26/7 modo dimagrimento|ricomposizione)*
- `16816` — _traguardoGet *(normalizza p.obiettivoPercorso)*
- `16830` — _traguardoScrivi *(UNICO punto di scrittura: clinico + storico + specchio pesoTarget)*
- `16886` — _OB_CATEGORIE *(P122 T2 — categorie dell'obiettivo del paziente)*
- `16900` — _obiettivoPazienteDaForm *(P122 T2 — form → obiettivoPercorso.paziente, no-op senza markup)*
- `16932` — _traguardoConfrontoAspettativa *(pura · dal 26/7 riconosce le direzioni opposte guardando il peso attuale)*
- `16965` — _traguardoVocePazienteHtml *(riga "La voce del paziente" nel pannello 🎯)*
- `17007` — _STRADE_DEFAULT *(P123 — le tre velocità standard: −10/−15/−20%)*
- `17015` — _traguardoGrassoDaTogliere *(pura: i kg di grasso, quasi indipendenti dal muscolo previsto)*
- `17026` — _stradaCalcola *(kcal, ritmo sul grasso, settimane, data, guardrail)*
- `17053` — _stradaAllaScadenza *(dove sarà alla data che conta per il paziente)*
- `17068` — _stradeVerso *(le strade complete + percentuale libera)*
- `17115` — _VC_TOLLERANZA_PCT / _VC_GIORNI_MIN / _VC_GIORNI_MIN_RITARO / _VC_COPERTURA_MIN_PCT / _VC_MAGRA_PRUDENZA_GG *(P127 — soglie cliniche della verifica)*
- `17125` — _mediaSlotPrescritta *(media pesata sui giorni di un campo dello storico target; la usa anche _kcalMediaPrescrittaOss)*
- `17145` — _vcDeficitSlot *(deficit di uno slot: campo offset o kcal−tdee per gli slot vecchi)*
- `17153` — _vcTratto *(P127 — cosa è cambiato fra due referti, previsto vs reale, TDEE misurato)*
- `17207` — _vcTraguardoSalvato *(traguardo ricostruito dal salvato, per la scheda Percorso)*
- `17217` — _verificaControllo *(P127 — motore puro: tratto recente, quadro dall'inizio, residuo al ritmo reale)*
- `17255` — _verificaControlloHtml *(blocco 🔎, unica fonte per pannello 🎯 e scheda Percorso; azioni solo dove c'è il campo kcal)*
- `17347` — _vcRitara *(scrive le kcal ritarate nel campo regime: propone, non salva)*
- `17365` — _stradeHtml *(blocco 🛣, nascosto in chetogenica)* · `13350` _stradaPctExtra
- `17496` — _stradaUsa *(imposta il regime e propone di riscrivere le fasi)*
- `17520` — _traguardoPanelHtml *(guscio statico: selettore modo + campo pertinente + avviso referto incoerente)*
- `17582` — _traguardoAnteprima *(ridisegna solo #trg-out: niente perdita di focus)*
- `17720` — _traguardoAllineaManuale *(registra come revisione il traguardo scritto a mano)*
- `17735` — _traguardoUsa *(applica lo scenario scelto, salva, ridisegna)*
- `17760` — _renderRifPesoBox
- `17815` — _usaRifPeso
- `17819` — _aggiornaRifPesoTarget
- `17822` — _aggiornaRegimeSlider
- `18483` — _presetRegime
- `18487` — _initRegimeSliderDaPaziente
- `16633` — ricalcolaLAF
- `18665` — renderStoricoTDEE
- `18707` — attivaSlotTDEE
- `18724` — eliminaSlotTDEE
- `18737` — _toggleCiclizzazione
- `18743` — _aggiornaAnteprimaCiclizzazione
- `18761` — salvaCalcoloMacros
- `19076` — _metAllenamento
- `19315` — _neatFrazione
- `19434` — _larnLafStileVita
- `19451` — _regimeOffset
- `19461` — _componiRegimeText
- `19494` — _mifflinBMR *(P114 passo 7 — MB teorico Mifflin-St Jeor)*
- `19506` — _crossCheckMifflin *(P114 passo 7 — confronto MB InBody vs Mifflin, bandierina >15%)*
- `19513` — calcolaTDEE *(dal 24/7 restituisce anche `crossCheck`, P114 passo 7)*
- `19619` — renderPianoPage

---

### GENERATORE PIANI — validatore clinico (regola 75/20/5, validaPiano, override, gate export)
Righe 19637-20104

- `19637` — renderTargetBadge
- `17819` — verificaRegola_75_20_5
- `17856` — renderBadge75_20_5
- `19782` — _validaNorm
- `19785` — _validaMatchTermine
- `19793` — _validaCostruisciListe
- `13276` — addA
- `13277` — addR
- `13278` — addE
- `19844` — _validaTesto
- `19865` — validaPiano
- `19939` — _validaFirmaBlocchi
- `19946` — renderBadgeValidatore
- `19992` — _validaVaiAlGiorno
- `20009` — apriPannelloValidatore
- `13472` — esc
- `20066` — _validaEseguiOverride
- `20089` — validaGateExport
- `20104` — renderRiepilogoSettimana

---

### GENERATORE PIANI — riepilogo settimana, rendering piano con tab, template
Righe 20237-20883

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
- `20237` — pianoPazSelezionato
- `20384` — renderPianoConPillTabs
- `13846` — _renderGiornoGen
- `13890` — _dc
- `13891` — _dd
- `13898` — rowG
- `20636` — renderPanelMacrosGiorno
- `20779` — pmgCambiaGrammi
- `20806` — riapriPiano
- `20844` — _montaPianoCorrente
- `20883` — pushTemplateSupabase

---

### TEMPLATE PIANI — CRUD template, conflitti alimenti esclusi/allergie
Righe 20893-21367

- `20893` — pullTemplateSupabase
- `20904` — delTemplateSupabase
- `20913` — _promptTemplateNome
- `20938` — _creaTemplateDaJSON
- `20961` — salvaComeTemplate
- `20972` — salvaComeTemplateDaPiano
- `20981` — _normNomeAlim
- `20982` — _escRegAlim
- `20983` — _raccogliAlimentiDaPiano
- `20994` — _alimentiEsclusiPaziente
- `21006` — _trovaConflittiTemplate
- `21024` — _mostraAvvisoConflitti
- `21048` — applicaTemplate
- `21066` — apriPickerTemplate
- `21094` — _pickPaziente
- `21118` — applicaTemplatePick
- `21122` — rinominaTemplate
- `21133` — eliminaTemplate
- `21143` — renderLibreriaTemplate
- `21172` — renderStoricoPiani
- `21231` — eliminaPiano
- `21247` — _getActiveMacrosTarget
- `21271` — getTargetAttivi
- `21308` — calcolaTargetsCiclizzazione
- `21334` — _setupPianoTargets
- `21358` — getStagioneCorrente
- `21367` — costruisciPrompt

---

### GENERATORE PIANI — costruzione prompt AI (costruisciPrompt)
Righe 21838-21838

- `14882` — _ricSlots
- `14958` — _ricPescaBilanciata *(P119 — pescata bilanciata dell'ispirazione, annidata in costruisciPrompt)*
- `21838` — toggleRegolePiano

---

### REGOLE PIANO / MODELLI ROTAZIONE — editor modelli custom, frequenze pasti
Righe 21847-22309

- `21847` — aggiornaUIcolazione
- `21857` — salvaRegolePiano
- `21918` — _isModelloSistema
- `21921` — _isModelloSistemaModificato
- `21933` — caricaModelliCustomLocal
- `21947` — salvaModelliCustomLocal
- `21968` — _migraRecordCustom
- `21986` — _syncAliasLegacy
- `21995` — caricaAlimentiCustom
- `22019` — pushAlimentiCustomSupabase
- `22029` — pullAlimentiCustomSupabase
- `22043` — pushModelliSupabase
- `22061` — pullModelliSupabase
- `22086` — _calcolaFreqDaModello
- `22105` — aggiornaUImodello
- `22194` — popolaDropdownModelli
- `22222` — cambiaModelloRotazione
- `22228` — ripristinaModelloOriginale
- `22251` — eliminaModelloCustom
- `22269` — mostraAnteprimaModello
- `22279` — apriEditorModello
- `22309` — _renderGrigliaModello

---

### MODELLI ROTAZIONE — editor griglia visuale, salvataggio; AI CALL — auth token, aiCall generico
> Nota: dopo P66c + pulizia (18 lug 2026) i numeri di riga di quest'area e successive si sono spostati; usare grep per conferma.
Righe 22578-22816

- `15738` — rerender
- `22578` — _salvaModelloDaEditor
- `22620` — caricaRegolePiano
- `22650` — _aiPronto  (P66c: sostituisce getAnthropicKey — chiave AI solo server-side)
- `22685` — _aiLogUsage
- `22707` — _aiProxyUrl
- `22713` — _aiTokenPerProxy
- `22742` — aiCall
- `16144` — fetchConTimeout
- `16160` — unTentativo
- `22816` — _normalizzaPianoNuovo

---

### GENERATORE PIANI — normalizzazione/espansione piano AI, stile frutta
Righe 22895-23035

- `16216` — _risolviCollisioniCelle
- `22895` — espandiPiano
- `16287` — al2
- `16288` — espPasto
- `22955` — getFruttaStile
- `22962` — _fruttaGetPasto
- `22972` — _fruttaContaRigheRicetta
- `22976` — _fruttaIndiceBasePasto
- `22996` — getFruttaMarker
- `23009` — fruttaMarkerHtml
- `23017` — _fruttaCheckboxHtml
- `23026` — toggleFrutta
- `23035` — _appendToggleFruttaStile

---

### COMPOSITORE MANUALE — griglia celle, drag&drop, swap/alt alimenti, editor ricetta inline
Righe 23071-24345

- `23071` — _renderCelleGriglia
- `23151` — _renderRicetteTestuali
- `23190` — scambiaRicette
- `16586` — _ricDragTrovaRigaSotto
- `16592` — _ricDragPulisciEvidenza
- `16595` — _onPointerMove
- `16611` — _onPointerUp
- `23261` — _renderCelleHtml
- `23269` — toggleCellaMenu
- `23288` — closeAllCellaMenus
- `23296` — _trovaPasto
- `23304` — cellaSposta
- `23358` — cellaCancella
- `23379` — apriEditGrammatura
- `16789` — salva
- `23427` — cellaSwap
- `23447` — cellaRimuoviAlt
- `23461` — cellaAggiungiAlt
- `23564` — _mostraPopupAggiungiAlt
- `16968` — renderLista
- `23649` — apriEditRicetta
- `23658` — aggiungiRicetta
- `23674` — rimuoviRicetta
- `23683` — _mostraPopupEditRicetta
- `17112` — renderListaRicette
- `17141` — renderRicettario
- `17144` — renderParziali
- `17148` — salvaRicetta
- `23845` — ngAggiungiSpuntinoVuoto
- `23861` — apriAggiungiCella
- `17254` — risolviCompatibili
- `23957` — _apriPopupRicettaComposta
- `17376` — aggiornaMacros
- `24049` — _mostraPopupSceltaCategoriaAlimento
- `17499` — vaiAlleCategorie
- `24190` — _aggiornaPianoBox
- `17594` — _renderGiornoAttivo
- `24345` — parseJSONSicuro

---

### GENERATORE PIANI — parsing risposta AI, schema tool-use, chiamata generazione (chiamaGeneraPiano)
Righe 24393-24785

- `24393` — _attesoStrutturaPiano
- `24413` — _confrontaStrutturaPiano
- `24443` — _costruisciPromptDelta
- `24470` — _pianoToolSchema
- `24545` — _pianoMaxTokens
- `24554` — _estraiPianoDaRisposta
- `24576` — chiamaGeneraPiano
- `24743` — mostraLoadingSteps
- `18123` — render
- `24785` — apriAIWhatsApp

---

### MESSAGGISTICA AI — WhatsApp assistito, varianti, storico messaggi
Righe 24852-25429

- `24852` — generaMessaggioAI
- `24957` — copiaMessaggioAI
- `24967` — salvaInStorico
- `24979` — salvaVarianteAI
- `24994` — renderVariantiSalvate
- `25013` — usaVariante
- `25031` — eliminaVariante
- `25042` — renderStoricoMsg
- `25058` — apriWhatsApp
- `25429` — generaPiano

---

### COMPOSITORE MANUALE — editor manuale piano completo (creazione, drag&drop, ricerca alimenti)
Righe 25607-27104

- `25607` — _ngColoreSemaforoNome
- `25615` — apriSceltaModalitaPiano
- `25650` — _ngChiudiModalita
- `25653` — _ngCostruisciGiornoVuoto
- `25686` — _ngCostruisciGiornoSpeciale
- `25697` — _ngIndiceInizioSpeciali
- `25708` — _ngModalitaNomeGiorno
- `25714` — _ngImpostaModalitaNomeGiorno
- `25717` — _ngLettera
- `25724` — _ngEtichettaGiorno
- `25744` — _ngEtichettaGiornoBreve
- `25758` — _ngToggleGiornoSpeciale
- `25782` — _ngRenderPannelloSpeciale
- `25850` — _generaGiornoSpecialeAI
- `25950` — _ngGiornoHaContenuto
- `25962` — _ngCreaPianoManuale
- `25985` — _ngScrollTabGiorni
- `25995` — _ngAbilitaDragScroll
- `26032` — _ngCambiaNumeroGiorni
- `26064` — _ngRenderEditorManuale — LEGACY (14 lug sera): non più nel percorso vivo, Componi a mano ora usa _renderGiornoGen
- `26078` — _ngRenderAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaRenderPannelloAlimenti nel percorso vivo
- `26119` — _ngToggleCat
- `26128` — _ngFiltraAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaFiltro nel percorso vivo
- `26152` — _ngRenderPianoDestra — LEGACY (14 lug sera): fallback, Componi a mano ora renderizza via _renderGiornoGen
- `26308` — _ngSalvaPianoManuale
- `26334` — _ngParseIngrediente
- `26358` — _ngScomponiIngredienti
- `26370` — _ricCalcolaMacroDaIngredienti
- `26388` — _ricRicalcolaMacroLive
- `26395` — _ricAggiornaInfoMacro
- `26409` — _ricRicalcolaMacroLiveNow
- `26433` — _ngTrovaCategoriaAlimento
- `26466` — _ngPescaRicetta
- `26509` — _ngScomponiRicettaNelPasto
- `26546` — _ngDragStart
- `26557` — _ngDragStartCella
- `26568` — _ngDragOver — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragOver
- `26575` — _ngDragLeave — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragLeave
- `26580` — _ngDrop — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDrop
- `26599` — _ngAggiungiAlimento
- `26624` — _ngRimuoviAlimento
- `26638` — _ngDopoModifica
- `26656` — _garaRenderPannelloAlimenti (14 lug sera: pannello alimenti unificato — ricerca, semaforo, filtro solo-paziente)
- `26709` — _garaFiltro (14 lug sera: filtro combinato ricerca + solo-paziente per il pannello unificato)
- `26738` — _garaDragOver (14 lug sera: drop-zone pasto generatore — evidenzia + mostra grammi proposti)
- `26755` — _garaDragLeave (14 lug sera: drop-zone pasto generatore — reset evidenza)
- `26763` — _garaDrop (14 lug sera: drop-zone pasto generatore — inserisce alimento via _ngAggiungiAlimento)
- `26835` — gramTestoCasalingo
- `26861` — _appendToggleNutrizionali
- `26904` — _appendTogglePromemoria
- `26933` — _appendBtnConcetti
- `20293` — _refreshBtnConcetti
- `27079` — cpFromEmoji
- `27085` — getEmojiCp
- `27104` — generaPDF

---

### LISTA DELLA SPESA (P84) — motore, vista a riquadri, PDF diretto, condivisione
Righe ~15057-15410. NB: l'aggiunta di P84 ha spostato IN GIÙ di ~280 righe tutte le sezioni successive (EXPORT, ecc.): i numeri sotto qui sono aggiornati, quelli delle sezioni seguenti no — fare grep di conferma.

- `25079` — _SPESA_CAT_ORDINE / _SPESA_CAT_LABEL / _SPESA_CAT_GENERICHE / _SPESA_CAT_COLORE (config categorie: ordine, etichette, quali sono "generiche", colori riquadri)
- `25101` — _spesaTagliaFrutta (taglia frutta: 50=piccoli, 100=medi, 150=interi — valori fissi)
- `25106` — _spesaNorm · `15087` — _spesaEsc · `15091` — _spesaEsclusa (esclude sale e olio) · `15098` — _spesaFormattaQta · `15105` — _spesaQtaVoce
- `25132` — costruisciListaSpesa (MOTORE PURO: piano → lista aggregata per categoria; solo principali, no alternative; esclude sabato cena libera; frutta/verdura/frutta secca come voci a porzioni raggruppate per grammatura)
- `25220` — _spesaTestoWhatsApp
- `25236` — _spesaHtml (vista a riquadri colorati, due colonne bilanciate LPT + ordine canonico)
- `25281` — mostraListaSpesa (overlay + pulsanti Scarica PDF / Condividi PDF)
- `25304` — stampaListaSpesa (LEGACY window.print, non più collegata) · `15292` — copiaListaSpesa (LEGACY clipboard, non più collegata)
- `25332` — _spesaHexRgb · `15315` — _spesaCostruisciPDF (disegna il PDF con jsPDF, due colonne)
- `25392` — scaricaListaSpesaPDF (download diretto, un click)
- `25400` — whatsappListaSpesa (LEGACY wa.me testo, non più collegata)
- `25412` — condividiListaSpesaPDF (navigator.share col PDF allegato; fallback download su desktop)

Pulsante d'ingresso: `🛒 Lista della spesa` in renderPianoConPillTabs (ramo attivo _renderGiornoGen), sotto ai pulsanti del piano.

---

### EXPORT — generazione PDF piano (generaPDF)
Righe 28256-28256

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
- `28256` — openInbody

---

### COMPOSIZIONE CORPOREA — salvataggio InBody, ascolta progresso vocale
Righe 28270-28482

- `28270` — salvaInbody
- `28340` — delInbody
- `28347` — ascoltaProgresso
- `21688` — d
- `21689` — fD
- `28482` — buildSemBadges

---

### ALIMENTI CUSTOM + P108 FASE 1 (sezione "Alimenti") — editor, badge semaforo per condizione, CRUD custom, archivia/ripristina
Righe 28510-29297

- `28510` — buildSemLegenda
- `28524` — renderAlEditor
- `28621` — _alimNomeRegex
- `28629` — _alimGiorniDaPiano
- `28637` — _scanGiorniPerNome
- `28652` — scanRiferimentiAlimento
- `28681` — _alimRefsRighe
- `28687` — rinominaAlimentoCustom
- `21991` — _renameInGiorni
- `22010` — _renameInPianoRecord
- `28775` — modificaAlimentoCustom
- `28795` — ripristinaValoriPrecedentiAlimento
- `28807` — _resetAlimModal
- `28819` — apriNuovoAlimentoCustom
- `28825` — salvaAlimentoCustom
- `28895` — eliminaAlimentoCustom
- `29203` — _alimFonteBadge
- `29208` — renderAlimentiPage
- `22217` — E
- `29279` — archiviaAlimentoCustom
- `29297` — ripristinaAlimentoCustom

---

### SCANNER BARCODE — P110 (Open Food Facts) — camera nativa/ZXing, fetch OFF, precompilazione form, dedup
Righe 29324-29960

- `29324` — _bcSetStatus
- `29326` — apriScannerBarcode
- `29334` — chiudiScannerBarcode
- `29339` — _bcStopCamera
- `29347` — _bcModaleAperto
- `29349` — _bcAvviaCamera
- `29360` — _bcAvviaNativo
- `29380` — _bcAvviaZXing
- `29389` — _bcZXStart
- `29400` — _bcErroreCamera
- `29408` — cercaBarcodeManuale
- `29414` — _barcodeTrovato
- `29585` — cercaBarcodeOFF
- `29614` — _bcProdottoNonTrovato
- `29629` — _bcPrecompilaForm
- `22477` — num
- `29674` — togAl
- `29727` — selCatAl
- `25402` — selTuttiAl
- `29792` — _appIdAnag  (P140 T1)
- `29802` — _appSyncPaz  (P140 T1)
- `29846` — _appSpecchioInverso  (P140 T2)
- `29872` — _appRitiraSpecchio  (P140 T2)
- `29903` — _appAncoraTappe  (P140 T2)
- `29922` — _appTappe  (P140 T2)
- `29943` — _appMigraPaziente  (P140 T1)
- `29953` — _appMigraTutti  (P140 T1)
- `29960` — getEventi

---

### CALENDARIO APPUNTAMENTI — viste mese/settimana/giorno, eventi, disponibilità
Righe 29976-30445

- `29976` — setCalView
- `29986` — calPrev
- `29987` — calNext
- `29988` — calToday
- `29990` — renderCal
- `30004` — renderCalMonth
- `30031` — renderCalWeek
- `30064` — renderCalDay
- `30115` — selGiorno
- `30129` — setDisp
- `30134` — openAddEvento
- `30147` — openAddEventoPaz
- `30153` — toggleEntrataCheck
- `30158` — salvaEvento
- `30200` — _evTestoPromemoria  (P140 T1)
- `30206` — openEvDetail
- `30261` — delEvento
- `30283` — copyMsg
- `30295` — aggDateCal
- `27020` — syncInizio
- `27021` — syncControllo
- `30308` — aggiornaPrev
- `30333` — apriEventoDaScheda  (P140 T2)
- `30347` — _appAggiornaOreScheda  (P140 T2)
- `30364` — renderRic
- `30391` — openNuovaRic
- `30392` — editRic
- `30402` — salvaRic
- `30427` — delRic
- `30445` — renderEntrate

---

### RICETTARIO — CRUD ricette
Righe 30531-30591

- `30531` — aggiungiEntrataPerPaziente
- `30548` — openNuovaEntrata
- `30562` — salvaEntrata
- `30583` — delEntrata
- `30591` — startVoiceRicetta

---

### RICETTARIO — input vocale, suggerimento AI ricetta; CONCETTI EDUCATIVI — modale allegati
Righe 30621-31336

- `30621` — aiSuggerisciRicetta
- `30666` — renderConcettiModal
- `30685` — apriConcettiModal
- `30712` — salvaConcettiAllegati
- `30736` — _ibNormalizzaData *(P120 — data del test dal referto → YYYY-MM-DD o null)*
- `30774` — _ibOrdinaPerData *(P120 — invariante: p.inbody sempre ordinato per data)*
- `30917` — loadInbodyPDF
- `31038` — _vitdLabel
- `31042` — getIntegratori
- `31046` — getIntegraWant
- `31059` — _chiaviSpuntate *(P148 — risolve le etichette salvate in chiavi, regola 21)*
- `31067` — setIntegratori
- `31084` — setIntegraWant
- `31112` — _infoIntegratoreHtml *(P148 — contenuto del pannello ⓘ)*
- `31140` — mostraInfoIntegratore *(P148 — apre/chiude il pannello sotto la griglia)*
- `31152` — renderCaselleIntegratori *(P148 — genera le caselle dal catalogo; va chiamata PRIMA di setIntegratori, altrimenti le spunte non trovano gli elementi)*
- `31213` — getPatologieChip
- `31214` — getAllergieChip
- `31215` — setPatologieChip
- `31216` — setAllergieChip
- `31217` — getPatologie
- `31218` — getAllergie
- `31219` — setPatologieFromStr
- `31226` — setAllergieFromStr
- `31239` — getSdvChip
- `31240` — getCspChip
- `31241` — setSdvChip
- `31242` — setCspChip
- `31243` — setSdvFromStr
- `31244` — setCspFromStr
- `31248` — getBudget
- `31249` — setBudget
- `31254` — renderCalAnno
- `31285` — comprimeImmagine
- `31307` — uploadImmagineConcetto
- `31326` — rimuoviImmagineConcetto
- `31336` — renderConcettiPage

---

### CONCETTI EDUCATIVI — pagina gestione, riscrittura AI, upload immagini
Righe 31402-31486

- `31402` — entraSelConcetti
- `31403` — annullaSelConcetti
- `31404` — toggleConcettoSel
- `31409` — eliminaConcettiSelezionati
- `31428` — confermaEliminaConcetti
- `31443` — aiRiscriviConcetto
- `31457` — editConcetto
- `31475` — salvaConcetto
- `31486` — openNuovoConcetto
- `27519` — getAgendaPersonale

---

### DASHBOARD — agenda personale, todo, promemoria
Righe 31523-31523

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
- `31523` — renderDashboard

---

### DASHBOARD — home, scadenze/alert controlli in ritardo
Righe 31635-31960

- `31635` — renderScadenzeAlert
- `31895` — _scadGestiti  (P144)
- `31905` — _scadPota  (P144)
- `31920` — _scadMigraDaLocalStorage  (P144)
- `31943` — segnaGestito
- `31960` — archiviaPaz

---

### PAZIENTI — archiviazione/ripristino/eliminazione
Righe 31969-32044

- `31969` — ripristinaPaz
- `31977` — eliminaPaz
- `32022` — getDove
- `32026` — setDove
- `32044` — salvaCredenzialiPersistenti

---

### AUTENTICAZIONE — login/signup/recovery, refresh token, sessione Supabase
Righe 32049-32500

- `32049` — getCredenzialiPersistenti
- `32062` — cancellaCredenzialiPersistenti
- `32067` — rinnovaSessioneConRefreshToken
- `32084` — getSessioneSalvata
- `32103` — salvaSessione
- `32113` — cancellaSessione
- `32117` — eseguiLogin
- `32164` — eseguiLogout
- `32186` — mostraApp
- `32191` — verificaSessioneEAvvia
- `32219` — assicuraTokenValido
- `32248` — _garantiscoSessionePerSync
- `32260` — avviaRinnovoTokenPeriodico
- `32264` — fermaRinnovoTokenPeriodico
- `32273` — _authReset
- `32278` — _authMostra
- `32281` — mostraLogin
- `32282` — mostraRegistrazione
- `32283` — mostraRecupero
- `32284` — mostraNuovaPassword
- `32287` — eseguiRegistrazione
- `32325` — eseguiRecuperoPassword
- `32354` — eseguiNuovaPassword
- `32388` — _parseHashParams
- `32395` — _pulisciHash
- `32399` — gestisciRitornoAuth
- `32500` — renderPianoBox

---

### GENERATORE PIANI — rendering box piano, pannello scelta ricette, patch piano
Righe 32572-32673

- `32572` — apriPannelloRicette
- `32601` — chiudiPannelloRicette
- `32609` — applicaRicettaPasto
- `32645` — inizializzaP2
- `32657` — deepClone
- `30143` — applicaPatch
- `32673` — _aggiornaLabelSalvaPiano
- `24992` — getHint
- `24997` — validaInput
- `25022` — attacca
- `25029` — attaccaTutti
- `25037` — wireCatChips

---
