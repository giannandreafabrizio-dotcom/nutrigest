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
Righe 2383-2425

- `2383` — _slugAlimento
- `2391` — _catalogoIndicizza
- `2395` — _catalogoDeindicizza
- `2402` — costruisciCatalogo
- `2425` — risolviAlimento

---

### MACROS PIANO — calcolo e badge macro reali vs target
Righe 2440-2798

- `2440` — getValoriCREA
- `2452` — getCurrentPaziente
- `2487` — getKcalWeekend
- `2542` — getMacrosRicettaComposta
- `2559` — _macrosCella
- `2585` — calcolaMacrosPiano
- `2697` — pastoMaxPerMacro
- `2726` — pastoMaxPerMacroTuttiIGiorni
- `2732` — renderBadgeMacrosReali
- `2611` — pctStr
- `2612` — color
- `2625` — row
- `2798` — renderBadgeMacrosReali_DOM

---

### ANALISI DEL SANGUE — parsing, indici clinici derivati, interpretazione
Righe 3083-3290

- `3083` — _parseAnalisiNum
- `3091` — calcolaIndice
- `3264` — interpretaAnalisi
- `3276` — _interpAnalisiHtml
- `3290` — mostraInfoRange

---

### CONCETTI EDUCATIVI — sync Supabase, migrazione
Righe 3437-3461

- `3437` — pushConcetiSupabase
- `3447` — pullConcetiSupabase
- `3461` — migraConcetti

---

### ALIMENTI — categorie funzionali/semaforo, chip UI, equivalenze porzioni
Righe 3651-4023

- `3651` — getCategoriaSemaforo
- `3668` — _getCategorieGruppo
- `3682` — calcolaGrammaturaEquivalente
- `3734` — _gruppoEquiv  (P121: gruppo di equivalenza + criterio per categoria funzionale)
- `3740` — _porzioneStandard  (P121: porzione `g` di database dell'alimento)
- `3755` — suggerisciGrEquivalente  (P121: firma a 3 argomenti, il gruppo si deduce dai due alimenti)
- `3781` — _etichettaCriterio  (P121: ≈carbo / ≈prot / ≈grassi / fissa / porzione)
- `3801` — _promptAlternativeGrassi  (P121: riga del prompt AI generata dal motore)
- `3817` — ricalcolaAlternative  (P121: MOTORE UNICO, unico punto che scrive la grammatura di un'alternativa)
- `3836` — ricalcolaAlternativePiano  (P121: applica il motore a tutte le celle di un piano)
- `3885` — arrotondaGrammatura  (P121: sostituisce arrotondaPorzioneDiscreta — pezzi interi senza tetto / 5g)
- `3895` — getCategoriaFunzionale
- `3935` — catArr
- `3951` — _tagComuniTrova
- `3955` — getTagComuniChip
- `3958` — setTagComuniChip
- `3966` — setCatChips
- `3979` — getStagioniChip
- `3982` — setStagioniChip
- `3989` — getProfiloChip
- `3992` — setProfiloChip
- `4001` — wireChipGroup
- `4012` — wireAttrChipGroups
- `4023` — wireRadioChipGroup

---

### CONFIG / STORAGE LOCALE — cfg, localStorage db, util data/valuta
Righe 4051-4834

- `4051` — getCfg
- `4052` — saveCfgL
- `4053` — getUrl
- `4216` — saveLocal
- `4233` — loadLocal
- `4245` — uid
- `4263` — ymdLoc  (P141)
- `4268` — today
- `4276` — addDays
- `4284` — fData
- `4285` — fEur
- `4287` — getLastSyncText
- `4297` — getSyncColor
- `4304` — aggiornaStatoSync
- `4331` — setSyncStatus
- `4788` — _registraTombstone
- `4796` — _tombstoneAttivi
- `4808` — _fondiTombstones
- `4822` — _mergeTombstonesRemoti *(dal 24/7 legge il meta da `collections`, P74 1d)*
- `4834` — _applicaTombstones
- `4694` — _pazFetchMeta *(P74 1d — solo `collections`)*
- `4715` — _collectionsUpsert *(P74 — scrittura primaria dei 4 meta-record dal cutover 1d)*
- `4738` — _collectionsFetch *(P74 1d — lettura unica dei meta-record)*
- `4761` — _analisiSangueUpsert *(P74 fase 2 — scrittura ombra analisi del sangue, 24/7)*

---

### SYNC SUPABASE — push/pull ricette/pazienti, tombstones, conflitti (P69)
Righe 4858-5378

- `4858` — supaHeaders
- `4872` — pushRicetteSupabase
- `4944` — pullRicetteSupabase
- `4968` — delRicetteSupabase
- `4981` — delPazienteSupabase
- `4998` — pushToSheets
- `5107` — pullFromSheets
- `5192` — syncNow
- `5212` — sincronizzaTutto
- `4360` — stpSet
- `4365` — stpMsg
- `5348` — testConnSupabase
- `5378` — _p68LogSaveAnonimo

---

### SYNC SUPABASE — save paziente, piani/cache piano, entrate, eventi
Righe 5392-6102

- `5392` — save
- `5410` — _pushRigaPerId
- `5444` — _flushDirtyIds
- `5527` — _p69LoadBaseline
- `5530` — _p69StoreBaseline
- `5533` — _p69SetBaseline
- `5537` — _p69DropBaseline
- `5541` — _p69SetBaselineFromRows
- `5561` — _p69NomePaz
- `5566` — _p69InList
- `5574` — _p69RilevaConflitti
- `5610` — _p69DialogoConflitti
- `4738` — chiudi
- `5751` — _p69RisolviRicarica
- `5783` — _p69EsportaLocali
- `5794` — _p69RisolviSovrascrivi
- `5847` — pushPianoSupabase
- `5872` — pullPianiSupabase
- `5901` — delPianoSupabase
- `5918` — delPianiPazienteSupabase
- `5931` — pushCachePianoSupabase
- `5949` — caricaCachePianoSupabase
- `5971` — pushEntrateSupabase
- `5996` — pullEntrateSupabase
- `6010` — delEntrataSupabase
- `6019` — pushEntrataSupabase
- `6031` — pushEventoSupabase
- `6045` — pushEventiSupabase
- `6070` — pullEventiSupabase
- `6090` — delEventoSupabase
- `6102` — _pianoCacheKey

---

### UI GENERALE — config AI key, notifiche, navigazione (goTo/tab/modali)
Righe 6133-6244

- `6133` — _salvaPianoCache
- `6138` — _caricaPianoCache
- `6144` — salvaCfg
- `6145` — testConn
- `6152` — testaAntKey
- `6163` — initAntCard
- `6166` — esporta
- `6167` — importa
- `6172` — goTo
- `6188` — closeM
- `6196` — ngChiudiModale
- `6205` — ngChiudiPopupCoppia
- `6209` — ngAggiungiX
- `6220` — ngUpgradeModali
- `6240` — mTab
- `6241` — aggiornaEta
- `6242` — toggleOrarioNote
- `6243` — pdTab
- `6244` — notif

---

### PAZIENTI — registro: lista/card/kanban, apertura, editing, salvataggio, routine
Righe 6252-9733

- `6252` — getPazView
- `6253` — setPazView
- `6262` — _pazStatoPiano
- `6270` — _pazUrgenzaControllo
- `6285` — _pazBadgePrenotato  (P142)
- `6292` — pazSegnaArrivato  (P142)
- `6298` — _pazStatoTagHtml
- `6315` — _pazAggiornaFiltroRegimi
- `6323` — renderPaz
- `6381` — _renderPazCard
- `6406` — _renderPazLista
- `6433` — _renderPazKanban
- `6471` — openNuovoPaz
- `6498` — editPaz
- `6582` — REGOLE_SEMAFORO_ALIMENTI *(15 condizioni cliniche → grigi/celesti; globale dal 26/7 per essere verificabile dal test)*
- `7029` — _SEM_COLORI_LEGACY / `6105` _SEM_COLORI_AUTO *(F9 — unico vocabolario dei colori automatici)*
- `7034` — NOMI_CONDIZIONE_SEMAFORO *(etichette delle 15 condizioni, usate anche dal riquadro della scheda)*
- `7056` — _semaforoCondizioniAttive *(le condizioni spuntate su un paziente)*
- `7067` — _semaforoMigraPaziente *(F9 — toglie i colori legacy e ricalcola; idempotente)*
- `7078` — _semaforoMigraTutti *(passata su tutti i pazienti in memoria, con conteggio)*
- `7233` — applicaRegoloSemaforo *(dal 26/7 pulisce TUTTI e sei i colori automatici, non solo i suoi due)*
- `7337` — trovaChiaveAlimento *(match esatto sul nome: se non trova, la regola è ignorata in silenzio — vedi test s2-regole-nomi-alimenti)*
- `7361` — _pazNumOPrec *(F7 — campo assente = valore precedente, non azzeramento)*
- `7373` — _pazPreservaCampi *(F5 — l'anagrafica non cancella i campi che il form non gestisce)*
- `7379` — salvaPaz
- `7529` — openPaz
- `9117` — catalogoIntegratoriAttivi *(P148 — voci proponibili, esclude quelle ritirate)*
- `9121` — integratorePerChiave *(P148)*
- `9157` — _normEtichettaIntegr *(P148)*
- `9165` — chiaveIntegratore *(P148 — etichetta storica → chiave stabile, regola 21)*
- `9183` — migraEtichetteIntegratori *(P148 — {chiavi, liberi}: le sconosciute si conservano)*
- `9252` — integratoriDaSuggerireInRoutine *(P148 — ponte Clinica→Routine: suggerimento, mai aggiunta automatica)*
- `9268` — _suggerimentiDaClinicaHTML *(P148)*
- `9284` — renderPdRoutine
- `6723` — cardHTML
- `9453` — updateRoutineCampo
- `9461` — suggerisciPastoEQuando
- `9509` — pianoPiuRecenteDelPaziente *(P148 — piano più recente del paziente, già espanso)*
- `9522` — _macroRegolaRoutine *(P148 — 'g' o 'c' secondo la regolaOrario del catalogo)*
- `9530` — routineAmmetteAuto *(P148)*
- `9535` — routineSlotDelGiorno *(P148 — pasto di una voce IN UN GIORNO; la scelta manuale vince sempre)*
- `9546` — routineSlotPerGiornoNome *(P148 — stessa cosa per nome del giorno: è la forma usata dal PDF)*
- `9558` — routineAssegnazionePerGiorni *(P148 — [{giorno, slot}] per la scheda Routine)*
- `9571` — pesoAttualePaziente *(P148 — dall'InBody più recente, regola 10; mai congelato)*
- `9580` — doseIntegratoreRisolta *(P148 — dose per peso dei BCAA; senza referto non inventa numeri)*
- `9592` — filtroLibreria
- `9601` — renderLibreriaGrid
- `9622` — aggiungiDaLibreriaIdx
- `9651` — openModalRoutine
- `9658` — salvaRoutineVoce
- `9683` — salvaRoutine
- `9690` — mostraRoutinePopup
- `9718` — removeRoutineVoce
- `9733` — _renderAggiustamentiSection

---

### 📈 PERCORSO — timeline di periodizzazione (P115 Tappe 1-5 COMPLETE, 24 lug 2026)
Righe 6021-6621 (numeri ESATTI al 24/7 notte, dopo la Tappa 5). ⚠️ Questo blocco (~600 righe) fa slittare tutti i numeri delle sezioni SUCCESSIVE a riga ~6020 rispetto all'ultima rigenerazione completa: per quelle sezioni fare grep di conferma. Rigenerazione completa alla prossima modifica strutturale.

- `7575` — _PERCORSO_TIPI (const: tipi fase, colori, pct default)
- `7582` — _percorsoGet *(normalizza p.percorso, scarta fasi invalide)*
- `7606` — _percorsoIntervalli *(fasi consecutive → date concrete dal/al)*
- `7620` — _percorsoFaseAt *(fase attiva a una data; dal incluso, al escluso)*
- `7629` — _percorsoKcalFase *(pct → kcal indicative via calcolaTDEE)*
- `7652` — _percorsoProiezione *(Tappa 2 — proiezione ibrida teorica/calibrata, cono, obiettivo a intervallo)*
- `7710` — _percorsoDataBreve *(ISO → "12 set")*
- `7727` — _percorsoSerieEnergia *(Tappa 3 — serie introito/TDEE stimato/TDEE osservato per la corsia energia)*
- `7766` — _percorsoSerieMassaMagra *(Tappa 4 — solo InBody: punti {data,m,pg})*
- `7785` — _percorsoConsuntivo *(Tappa 5 — legge p.consuntivo scritto da P50: aderenza, extra kcal, ritardo=extra÷7700, settimane perse; oggi sempre ok:false)*
- `7827` — _PERCORSO_LAYERS_DEFAULT / _percorsoLayersState / _percorsoLayersGet *(Tappa 4 — stato interruttori, SOLO sessione, mai su p)*
- `7832` — percorsoLayerToggle *(Tappa 4 — inverte un solo strato)*
- `7838` — percorsoVistaPreset *(Tappa 4 — preset "tecnica"/"paziente")*
- `7854` — _percorsoPaz *(e a seguire i mutatori percorsoInit/SetInizio/AddFase/UpdFase/DelFase/MoveFase)*
- `7910` — _PERCORSO_MODELLI / _PERCORSO_GEN *(P122 T3 — 4 modelli + regole dei cicli)*
- `7928` — _percorsoGeneraFasi *(P122 T3 — pura: dal traguardo alle fasi, ritmo = quello della proiezione)*
- `8008` — _percorsoModelloSelectHtml
- `8017` — percorsoGeneraDaModello *(propone; conferma prima di sostituire fasi esistenti)*
- `8040` — _percorsoShiftGiorni *(pura: ancora = ultima pesata)*
- `8050` — percorsoRiallinea *(⏩ trasla il piano, riprende dal giorno-fase dell'interruzione)*
- `8077` — _TRG_TIPI / `6744` _TRG_COMPORTAMENTI *(P122 T4 — tipi di traguardo e libreria comportamenti)*
- `8099` — _traguardiGet · `6761` _traguardoValoreAttuale *(valore corrente dai dati esistenti, null se manca)*
- `8138` — _traguardoVerso *(auto: dedotto dalla partenza)* · `6803` _traguardoValuta · `6824` _traguardiValuta
- `8179` — traguardoAdd · `6852` traguardoUpd · `6867` traguardoDel · `6873` traguardoSegna
- `8237` — _COND_TIPI · `6897` _percorsoCondizione *(pura: la fase finisce per soglia — SOLO suggerimento)*
- `8253` — percorsoSetCondizione · `6927` percorsoChiudiFase *(esito fotografato, riapribile)*
- `8287` — _traguardiHtml *(blocco 🏁 in fondo alla scheda Percorso)*
- `8385` — _percorsoVistaPaz / `7049` _percorsoVistaPazAttiva *(P122 T5 — modalità di sessione)*
- `8392` — _percorsoVittorie *(pura: vittorie dall'inizio del percorso + flag ricomposizione)*
- `8430` — _percorsoNascondiPeso *(in fase di massa il peso non si mostra al paziente)*
- `8441` — _traguardoFaseCorrente *(traguardo della fase IN CORSO, non quello lontano)*
- `8469` — _traguardoTestoPaziente *(righe in italiano semplice, riusate dal messaggio WhatsApp)*
- `8502` — _vistaPazienteHtml *(i tre riquadri che guarda il paziente)*
- `8582` — _percorsoChartSvg *(due corsie: peso + massa magra + cono proiezione sopra, striscia aderenza in mezzo (solo con dati P50), energia (kcal) sotto — tutto gated dagli interruttori)*
- `8771` — renderPdPercorso *(scheda: badge fase, riga proiezione/obiettivo, riga Piano vs Realtà (solo con dati), toolbar interruttori, grafico, editor)*

*(Tappa 2 tocca anche `calcolaMacros`: box obiettivo con intervallo al posto della data secca.)*

---

### PAZIENTI — aggiustamenti terapia, note cliniche, semaforo alimentare (auto+legacy)
Righe 9818-9989

- `9818` — salvaAggiustamento
- `9851` — eliminaAggiustamento
- `9860` — renderPdNote
- `9895` — salvaNotaClinica
- `9910` — deleteNota
- `9919` — saveNote
- `9939` — resetSemaforoAuto *(F9 — pulsante 🔄 Ricalcola: pulisce gli automatici e rifà col sistema valido; il motore LEGACY non esiste più)*
- `9989` — costruisciContestoPaziente

---

### AI/FX — contesto paziente per prompt, ragionamento clinico automatico (avviaFX)
Righe 10230-10428

- `10230` — avviaFX
- `10258` — avviaAnalisi
- `10275` — _renderFlussoPanel
- `10319` — _riepEsc
- `10323` — _riepNum
- `10329` — _riepDelta
- `10337` — _riepDataSig
- `10355` — _riepParseFX
- `8087` — clean
- `10369` — _riepAggiornaFX
- `10395` — _riepToggleDomandaDefault
- `10407` — _riepAddDomanda
- `10420` — _riepRemoveDomanda
- `10428` — renderPdRiepilogo

---

### AI/FX — riepilogo paziente, ragionamento esteso, timeline, anamnesi
Righe 10640-10883

- `8218` — dCol
- `8336` — card
- `10640` — renderPdRagionamento
- `10728` — inviaMessaggioRag
- `10746` — concludiERiassumi
- `10760` — salvaRagionamento
- `10781` — apriGeneratoreDaRag
- `10789` — nuovaSessioneRag
- `10795` — cancellaSavedRag
- `10805` — renderPazTimeline
- `10842` — renderPdAnamnesi
- `10883` — renderPdAlimenti

---

### ANALISI DEL SANGUE — UI scheda paziente, diff import PDF, calcoli pannello, gruppi clinici
Righe 12853-13988

- `12853` — _anNorm *(P125 — testo confrontabile: minuscole, niente accenti)*
- `12859` — _anCorrisponde *(P125 — ricerca per parole-prefisso: "vit d" trova "Vitamina D")*
- `12865` — filtraAnalisi *(P125 — filtro dal vivo delle 119 voci)*
- `12899` — pulisciRicercaAnalisi
- `12905` — renderPdAnalisi
- `12961` — toggleAnalisiSection
- `13110` — loadAnalisiSanguePDF
- `12997` — _impPdfConfigurata
- `12998` — _impPdfLib
- `13008` — _impPdfApri
- `13021` — _impPdfPagina *(P124b — una pagina del PDF → immagine, con la rotazione RILEVATA, non quella dichiarata dal file)*
- `13042` — _impRuotaImmagine
- `13067` — _impRilevaRotazione *(P124b — chiamata piccola: di quanti gradi va girata la pagina)*
- `13086` — _impPromptPagina *(P124b — prompt di UNA pagina, con l'impronta della riga: valore+unità+riferimento)*
- `13285` — _impNormalizzaNumero *(P124 — numero all'italiana → punto decimale, conversione fatta dall'app e non dall'AI)*
- `13296` — _impNumeri
- `13304` — _impSembraIntervallo
- `13312` — _impUgualeAlRange
- `13321` — _impLimitiStd
- `13342` — _impFuoriScala
- `13351` — _impCorrezioneVirgola
- `13363` — _impTestoLimiti
- `13384` — _impRifPlausibile *(P124b — un "riferimento" che è un'unità di misura = riga disallineata)*
- `13397` — _impUnitaCanonica
- `13419` — _impStessaGrandezza *(P124b — stesso tipo di misura a meno del prefisso: nanomoli/micromoli/millimoli)*
- `13436` — _impUnitaCompatibili
- `13447` — _impControllaValore *(P124 — i controlli anti-errore su un valore estratto)*
- `13511` — mostraDiffAnalisi *(P124 — colonna Estratto modificabile + righe sospette deselezionate)*
- `13701` — _calcoloIncluso
- `13707` — toggleCalcoloIncluso
- `13729` — _renderCalcoliPannello
- `13770` — toggleGlossario
- `13775` — updateAnalisi
- `13834` — salvaAnalisi
- `13847` — applicaGruppoClinico
- `13876` — renderBoxGruppiCliniciSuggeriti
- `13908` — suggerisciGruppiClinici
- `13988` — renderMemoriaInbody

---
### RICHIESTA ANALISI DEL SANGUE — foglio per il medico curante (P116)
Righe 8602-9176 — catalogo voci, regole di preselezione, modale checklist, PDF, invio.

- `11013` — _richVal
- `11020` — _richBmi
- `11025` — _richPat
- `11031` — _richNum
- `11076` — _richPreselezione
- `11092` — richLeggiIntestazione
- `11096` — richSalvaIntestazione
- `11105` — apriRichiestaAnalisi
- `11125` — _richModaleHtml
- `11201` — _richEsc
- `11203` — _richMotivoCambia
- `11209` — _richToggleSez
- `11215` — _richAggiornaConteggi
- `11223` — _richMotivoCorrente
- `11233` — _richSelezione
- `11248` — _richTxt
- `11254` — _richCostruisciPDF
- `8969` — nuovaPagina
- `8970` — spazio
- `11350` — _richNomeFile
- `11355` — _richPrepara
- `11368` — _richRegistra
- `11373` — _richStato
- `11375` — richScaricaPDF
- `11425` — _richUpload
- `11427` — _richWaUrl
- `11434` — _richTestoWa
- `11448` — richInviaWhatsApp
- `11488` — richCopiaLink
- `11509` — _richStoricoHtml

---
### REFERTI DEL SANGUE DATATI — storico nel tempo (P118 tappa 1)
Righe 9194-9387 — migrazione, ordinamento, quadro attuale derivato, barra di selezione.

- `12630` — _refertoNuovoId
- `12633` — _refertoOggi
- `12637` — _refertoDataIt
- `12643` — _refertoConteggio
- `12657` — _refertiMigra
- `12684` — _refertiOrdinati
- `12695` — _refertoPiuRecente
- `12700` — _refertoInVista
- `12718` — _refertiApplica
- `12731` — _refertoCrea
- `12750` — refertoCambiaVista
- `12756` — refertoCambiaData
- `12768` — refertoNuovo
- `12776` — refertoDuplica
- `12785` — refertoElimina
- `12800` — _refertiBarraHtml

---

### RANGE DI RIFERIMENTO — tabella 119 voci + lettura dal referto (P118 tappa 2)
Righe 9367+ — RANGE_STD, formattazione intervalli, riga sotto ogni valore.

- `12243` — _rangeNum
- `12249` — _rangeTestoDa
- `12268` — _rangeCoppia
- `12278` — _rangeHtml

---
### ANDAMENTO NEL TEMPO — tracciato, variazione, grafico grande (P118 tappa 3)
Righe 9441-9745 — serie storica, regola del colore, sparkline, pannello in fondo.

- `12320` — _andLimiti
- `12341` — _andParseRangeLab
- `12354` — _andDistanza
- `12361` — _andValutazione
- `12374` — _andSerie
- `12388` — _andNum
- `12392` — _andDataBreve
- `12397` — _andMeseAnno
- `12405` — _andDominio
- `12419` — _andColore
- `12432` — _andSparkHtml
- `12458` — _andRigaHtml
- `12480` — _andEsamiSeguibili
- `12488` — andScegliEsame
- `12494` — _andPannelloHtml
- `12547` — _andGraficoGrande
- `12598` — _andPasso

---


### COMPOSIZIONE CORPOREA — memoria InBody, pesi intermedi, silhouette segmentale
Righe 14038-15905

- `14038` — _ibFmtBreve
- `14500` — _renderPesiIntermediSection
- `14615` — aggiungiPesoIntermedio
- `14631` — eliminaPesoIntermedio
- `14641` — _ibSilhouetteSegmentale
- `10686` — pct
- `10692` — colMagra
- `10698` — colGrassa
- `10706` — colTroncoGrassa
- `15905` — renderPdInbody

---

### COMPOSIZIONE CORPOREA — render scheda InBody paziente
Righe 16213-16213

- `16213` — renderPdMacros

---

### MOTORE TDEE — render scheda macros, calcolo MET/NEAT/TEF, ciclizzazione, storico TDEE
Righe 16615-19815

- `16615` — aggiornaLabelMacros
- `16633` — calcolaMacros
- `16774` — applicaSchema
- `16809` — _TRAGUARDO_SOGLIE *(P122 — soglie grasso essenziale per sesso)*
- `16815` — _traguardoSoglie *(null se il sesso manca: nessun ripiego)*
- `16837` — _misuraDaReferto *(P127 — UN referto letto con le regole del traguardo: usata anche dalla verifica al controllo)*
- `16870` — _traguardoMisura *(InBody piu' recente · %grasso SEMPRE derivata dalla magra · rileva referti incoerenti)*
- `16881` — _traguardoModoDaCategoria *(dimagrimento vs ricomposizione, dalla categoria della Tappa 2)*
- `16899` — calcolaTraguardoComposizione *(due scenari, fascia, avvisi · dal 26/7 modo dimagrimento|ricomposizione)*
- `17012` — _traguardoGet *(normalizza p.obiettivoPercorso)*
- `17026` — _traguardoScrivi *(UNICO punto di scrittura: clinico + storico + specchio pesoTarget)*
- `17082` — _OB_CATEGORIE *(P122 T2 — categorie dell'obiettivo del paziente)*
- `17096` — _obiettivoPazienteDaForm *(P122 T2 — form → obiettivoPercorso.paziente, no-op senza markup)*
- `17128` — _traguardoConfrontoAspettativa *(pura · dal 26/7 riconosce le direzioni opposte guardando il peso attuale)*
- `17161` — _traguardoVocePazienteHtml *(riga "La voce del paziente" nel pannello 🎯)*
- `17203` — _STRADE_DEFAULT *(P123 — le tre velocità standard: −10/−15/−20%)*
- `17211` — _traguardoGrassoDaTogliere *(pura: i kg di grasso, quasi indipendenti dal muscolo previsto)*
- `17222` — _stradaCalcola *(kcal, ritmo sul grasso, settimane, data, guardrail)*
- `17249` — _stradaAllaScadenza *(dove sarà alla data che conta per il paziente)*
- `17264` — _stradeVerso *(le strade complete + percentuale libera)*
- `17311` — _VC_TOLLERANZA_PCT / _VC_GIORNI_MIN / _VC_GIORNI_MIN_RITARO / _VC_COPERTURA_MIN_PCT / _VC_MAGRA_PRUDENZA_GG *(P127 — soglie cliniche della verifica)*
- `17321` — _mediaSlotPrescritta *(media pesata sui giorni di un campo dello storico target; la usa anche _kcalMediaPrescrittaOss)*
- `17341` — _vcDeficitSlot *(deficit di uno slot: campo offset o kcal−tdee per gli slot vecchi)*
- `17349` — _vcTratto *(P127 — cosa è cambiato fra due referti, previsto vs reale, TDEE misurato)*
- `17403` — _vcTraguardoSalvato *(traguardo ricostruito dal salvato, per la scheda Percorso)*
- `17413` — _verificaControllo *(P127 — motore puro: tratto recente, quadro dall'inizio, residuo al ritmo reale)*
- `17451` — _verificaControlloHtml *(blocco 🔎, unica fonte per pannello 🎯 e scheda Percorso; azioni solo dove c'è il campo kcal)*
- `17543` — _vcRitara *(scrive le kcal ritarate nel campo regime: propone, non salva)*
- `17561` — _stradeHtml *(blocco 🛣, nascosto in chetogenica)* · `13350` _stradaPctExtra
- `17692` — _stradaUsa *(imposta il regime e propone di riscrivere le fasi)*
- `17716` — _traguardoPanelHtml *(guscio statico: selettore modo + campo pertinente + avviso referto incoerente)*
- `17778` — _traguardoAnteprima *(ridisegna solo #trg-out: niente perdita di focus)*
- `17916` — _traguardoAllineaManuale *(registra come revisione il traguardo scritto a mano)*
- `17931` — _traguardoUsa *(applica lo scenario scelto, salva, ridisegna)*
- `17956` — _renderRifPesoBox
- `18011` — _usaRifPeso
- `18015` — _aggiornaRifPesoTarget
- `18018` — _aggiornaRegimeSlider
- `18679` — _presetRegime
- `18683` — _initRegimeSliderDaPaziente
- `16633` — ricalcolaLAF
- `18861` — renderStoricoTDEE
- `18903` — attivaSlotTDEE
- `18920` — eliminaSlotTDEE
- `18933` — _toggleCiclizzazione
- `18939` — _aggiornaAnteprimaCiclizzazione
- `18957` — salvaCalcoloMacros
- `19272` — _metAllenamento
- `19511` — _neatFrazione
- `19630` — _larnLafStileVita
- `19647` — _regimeOffset
- `19657` — _componiRegimeText
- `19690` — _mifflinBMR *(P114 passo 7 — MB teorico Mifflin-St Jeor)*
- `19702` — _crossCheckMifflin *(P114 passo 7 — confronto MB InBody vs Mifflin, bandierina >15%)*
- `19709` — calcolaTDEE *(dal 24/7 restituisce anche `crossCheck`, P114 passo 7)*
- `19815` — renderPianoPage

---

### GENERATORE PIANI — validatore clinico (regola 75/20/5, validaPiano, override, gate export)
Righe 19833-20300

- `19833` — renderTargetBadge
- `17819` — verificaRegola_75_20_5
- `17856` — renderBadge75_20_5
- `19978` — _validaNorm
- `19981` — _validaMatchTermine
- `19989` — _validaCostruisciListe
- `13276` — addA
- `13277` — addR
- `13278` — addE
- `20040` — _validaTesto
- `20061` — validaPiano
- `20135` — _validaFirmaBlocchi
- `20142` — renderBadgeValidatore
- `20188` — _validaVaiAlGiorno
- `20205` — apriPannelloValidatore
- `13472` — esc
- `20262` — _validaEseguiOverride
- `20285` — validaGateExport
- `20300` — renderRiepilogoSettimana

---

### GENERATORE PIANI — riepilogo settimana, rendering piano con tab, template
Righe 20433-21079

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
- `20433` — pianoPazSelezionato
- `20580` — renderPianoConPillTabs
- `13846` — _renderGiornoGen
- `13890` — _dc
- `13891` — _dd
- `13898` — rowG
- `20832` — renderPanelMacrosGiorno
- `20975` — pmgCambiaGrammi
- `21002` — riapriPiano
- `21040` — _montaPianoCorrente
- `21079` — pushTemplateSupabase

---

### TEMPLATE PIANI — CRUD template, conflitti alimenti esclusi/allergie
Righe 21090-21565

- `21090` — pullTemplateSupabase
- `21101` — delTemplateSupabase
- `21111` — _promptTemplateNome
- `21136` — _creaTemplateDaJSON
- `21159` — salvaComeTemplate
- `21170` — salvaComeTemplateDaPiano
- `21179` — _normNomeAlim
- `21180` — _escRegAlim
- `21181` — _raccogliAlimentiDaPiano
- `21192` — _alimentiEsclusiPaziente
- `21204` — _trovaConflittiTemplate
- `21222` — _mostraAvvisoConflitti
- `21246` — applicaTemplate
- `21264` — apriPickerTemplate
- `21292` — _pickPaziente
- `21316` — applicaTemplatePick
- `21320` — rinominaTemplate
- `21331` — eliminaTemplate
- `21341` — renderLibreriaTemplate
- `21370` — renderStoricoPiani
- `21429` — eliminaPiano
- `21445` — _getActiveMacrosTarget
- `21469` — getTargetAttivi
- `21506` — calcolaTargetsCiclizzazione
- `21532` — _setupPianoTargets
- `21556` — getStagioneCorrente
- `21565` — costruisciPrompt

---

### GENERATORE PIANI — costruzione prompt AI (costruisciPrompt)
Righe 22036-22036

- `14882` — _ricSlots
- `14958` — _ricPescaBilanciata *(P119 — pescata bilanciata dell'ispirazione, annidata in costruisciPrompt)*
- `22036` — toggleRegolePiano

---

### REGOLE PIANO / MODELLI ROTAZIONE — editor modelli custom, frequenze pasti
Righe 22045-22507

- `22045` — aggiornaUIcolazione
- `22055` — salvaRegolePiano
- `22116` — _isModelloSistema
- `22119` — _isModelloSistemaModificato
- `22131` — caricaModelliCustomLocal
- `22145` — salvaModelliCustomLocal
- `22166` — _migraRecordCustom
- `22184` — _syncAliasLegacy
- `22193` — caricaAlimentiCustom
- `22217` — pushAlimentiCustomSupabase
- `22227` — pullAlimentiCustomSupabase
- `22241` — pushModelliSupabase
- `22259` — pullModelliSupabase
- `22284` — _calcolaFreqDaModello
- `22303` — aggiornaUImodello
- `22392` — popolaDropdownModelli
- `22420` — cambiaModelloRotazione
- `22426` — ripristinaModelloOriginale
- `22449` — eliminaModelloCustom
- `22467` — mostraAnteprimaModello
- `22477` — apriEditorModello
- `22507` — _renderGrigliaModello

---

### MODELLI ROTAZIONE — editor griglia visuale, salvataggio; AI CALL — auth token, aiCall generico
> Nota: dopo P66c + pulizia (18 lug 2026) i numeri di riga di quest'area e successive si sono spostati; usare grep per conferma.
Righe 22776-23014

- `15738` — rerender
- `22776` — _salvaModelloDaEditor
- `22818` — caricaRegolePiano
- `22848` — _aiPronto  (P66c: sostituisce getAnthropicKey — chiave AI solo server-side)
- `22883` — _aiLogUsage
- `22905` — _aiProxyUrl
- `22911` — _aiTokenPerProxy
- `22940` — aiCall
- `16144` — fetchConTimeout
- `16160` — unTentativo
- `23014` — _normalizzaPianoNuovo

---

### GENERATORE PIANI — normalizzazione/espansione piano AI, stile frutta
Righe 23093-23233

- `16216` — _risolviCollisioniCelle
- `23093` — espandiPiano
- `16287` — al2
- `16288` — espPasto
- `23153` — getFruttaStile
- `23160` — _fruttaGetPasto
- `23170` — _fruttaContaRigheRicetta
- `23174` — _fruttaIndiceBasePasto
- `23194` — getFruttaMarker
- `23207` — fruttaMarkerHtml
- `23215` — _fruttaCheckboxHtml
- `23224` — toggleFrutta
- `23233` — _appendToggleFruttaStile

---

### COMPOSITORE MANUALE — griglia celle, drag&drop, swap/alt alimenti, editor ricetta inline
Righe 23269-24543

- `23269` — _renderCelleGriglia
- `23349` — _renderRicetteTestuali
- `23388` — scambiaRicette
- `16586` — _ricDragTrovaRigaSotto
- `16592` — _ricDragPulisciEvidenza
- `16595` — _onPointerMove
- `16611` — _onPointerUp
- `23459` — _renderCelleHtml
- `23467` — toggleCellaMenu
- `23486` — closeAllCellaMenus
- `23494` — _trovaPasto
- `23502` — cellaSposta
- `23556` — cellaCancella
- `23577` — apriEditGrammatura
- `16789` — salva
- `23625` — cellaSwap
- `23645` — cellaRimuoviAlt
- `23659` — cellaAggiungiAlt
- `23762` — _mostraPopupAggiungiAlt
- `16968` — renderLista
- `23847` — apriEditRicetta
- `23856` — aggiungiRicetta
- `23872` — rimuoviRicetta
- `23881` — _mostraPopupEditRicetta
- `17112` — renderListaRicette
- `17141` — renderRicettario
- `17144` — renderParziali
- `17148` — salvaRicetta
- `24043` — ngAggiungiSpuntinoVuoto
- `24059` — apriAggiungiCella
- `17254` — risolviCompatibili
- `24155` — _apriPopupRicettaComposta
- `17376` — aggiornaMacros
- `24247` — _mostraPopupSceltaCategoriaAlimento
- `17499` — vaiAlleCategorie
- `24388` — _aggiornaPianoBox
- `17594` — _renderGiornoAttivo
- `24543` — parseJSONSicuro

---

### GENERATORE PIANI — parsing risposta AI, schema tool-use, chiamata generazione (chiamaGeneraPiano)
Righe 24591-24983

- `24591` — _attesoStrutturaPiano
- `24611` — _confrontaStrutturaPiano
- `24641` — _costruisciPromptDelta
- `24668` — _pianoToolSchema
- `24743` — _pianoMaxTokens
- `24752` — _estraiPianoDaRisposta
- `24774` — chiamaGeneraPiano
- `24941` — mostraLoadingSteps
- `18123` — render
- `24983` — apriAIWhatsApp

---

### MESSAGGISTICA AI — WhatsApp assistito, varianti, storico messaggi
Righe 25050-25627

- `25050` — generaMessaggioAI
- `25155` — copiaMessaggioAI
- `25165` — salvaInStorico
- `25177` — salvaVarianteAI
- `25192` — renderVariantiSalvate
- `25211` — usaVariante
- `25229` — eliminaVariante
- `25240` — renderStoricoMsg
- `25256` — apriWhatsApp
- `25627` — generaPiano

---

### COMPOSITORE MANUALE — editor manuale piano completo (creazione, drag&drop, ricerca alimenti)
Righe 25805-27302

- `25805` — _ngColoreSemaforoNome
- `25813` — apriSceltaModalitaPiano
- `25848` — _ngChiudiModalita
- `25851` — _ngCostruisciGiornoVuoto
- `25884` — _ngCostruisciGiornoSpeciale
- `25895` — _ngIndiceInizioSpeciali
- `25906` — _ngModalitaNomeGiorno
- `25912` — _ngImpostaModalitaNomeGiorno
- `25915` — _ngLettera
- `25922` — _ngEtichettaGiorno
- `25942` — _ngEtichettaGiornoBreve
- `25956` — _ngToggleGiornoSpeciale
- `25980` — _ngRenderPannelloSpeciale
- `26048` — _generaGiornoSpecialeAI
- `26148` — _ngGiornoHaContenuto
- `26160` — _ngCreaPianoManuale
- `26183` — _ngScrollTabGiorni
- `26193` — _ngAbilitaDragScroll
- `26230` — _ngCambiaNumeroGiorni
- `26262` — _ngRenderEditorManuale — LEGACY (14 lug sera): non più nel percorso vivo, Componi a mano ora usa _renderGiornoGen
- `26276` — _ngRenderAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaRenderPannelloAlimenti nel percorso vivo
- `26317` — _ngToggleCat
- `26326` — _ngFiltraAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaFiltro nel percorso vivo
- `26350` — _ngRenderPianoDestra — LEGACY (14 lug sera): fallback, Componi a mano ora renderizza via _renderGiornoGen
- `26506` — _ngSalvaPianoManuale
- `26532` — _ngParseIngrediente
- `26556` — _ngScomponiIngredienti
- `26568` — _ricCalcolaMacroDaIngredienti
- `26586` — _ricRicalcolaMacroLive
- `26593` — _ricAggiornaInfoMacro
- `26607` — _ricRicalcolaMacroLiveNow
- `26631` — _ngTrovaCategoriaAlimento
- `26664` — _ngPescaRicetta
- `26707` — _ngScomponiRicettaNelPasto
- `26744` — _ngDragStart
- `26755` — _ngDragStartCella
- `26766` — _ngDragOver — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragOver
- `26773` — _ngDragLeave — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragLeave
- `26778` — _ngDrop — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDrop
- `26797` — _ngAggiungiAlimento
- `26822` — _ngRimuoviAlimento
- `26836` — _ngDopoModifica
- `26854` — _garaRenderPannelloAlimenti (14 lug sera: pannello alimenti unificato — ricerca, semaforo, filtro solo-paziente)
- `26907` — _garaFiltro (14 lug sera: filtro combinato ricerca + solo-paziente per il pannello unificato)
- `26936` — _garaDragOver (14 lug sera: drop-zone pasto generatore — evidenzia + mostra grammi proposti)
- `26953` — _garaDragLeave (14 lug sera: drop-zone pasto generatore — reset evidenza)
- `26961` — _garaDrop (14 lug sera: drop-zone pasto generatore — inserisce alimento via _ngAggiungiAlimento)
- `27033` — gramTestoCasalingo
- `27059` — _appendToggleNutrizionali
- `27102` — _appendTogglePromemoria
- `27131` — _appendBtnConcetti
- `20293` — _refreshBtnConcetti
- `27277` — cpFromEmoji
- `27283` — getEmojiCp
- `27302` — generaPDF

---

### LISTA DELLA SPESA (P84) — motore, vista a riquadri, PDF diretto, condivisione
Righe ~15057-15410. NB: l'aggiunta di P84 ha spostato IN GIÙ di ~280 righe tutte le sezioni successive (EXPORT, ecc.): i numeri sotto qui sono aggiornati, quelli delle sezioni seguenti no — fare grep di conferma.

- `25277` — _SPESA_CAT_ORDINE / _SPESA_CAT_LABEL / _SPESA_CAT_GENERICHE / _SPESA_CAT_COLORE (config categorie: ordine, etichette, quali sono "generiche", colori riquadri)
- `25299` — _spesaTagliaFrutta (taglia frutta: 50=piccoli, 100=medi, 150=interi — valori fissi)
- `25304` — _spesaNorm · `15087` — _spesaEsc · `15091` — _spesaEsclusa (esclude sale e olio) · `15098` — _spesaFormattaQta · `15105` — _spesaQtaVoce
- `25330` — costruisciListaSpesa (MOTORE PURO: piano → lista aggregata per categoria; solo principali, no alternative; esclude sabato cena libera; frutta/verdura/frutta secca come voci a porzioni raggruppate per grammatura)
- `25418` — _spesaTestoWhatsApp
- `25434` — _spesaHtml (vista a riquadri colorati, due colonne bilanciate LPT + ordine canonico)
- `25479` — mostraListaSpesa (overlay + pulsanti Scarica PDF / Condividi PDF)
- `25502` — stampaListaSpesa (LEGACY window.print, non più collegata) · `15292` — copiaListaSpesa (LEGACY clipboard, non più collegata)
- `25530` — _spesaHexRgb · `15315` — _spesaCostruisciPDF (disegna il PDF con jsPDF, due colonne)
- `25590` — scaricaListaSpesaPDF (download diretto, un click)
- `25598` — whatsappListaSpesa (LEGACY wa.me testo, non più collegata)
- `25610` — condividiListaSpesaPDF (navigator.share col PDF allegato; fallback download su desktop)

Pulsante d'ingresso: `🛒 Lista della spesa` in renderPianoConPillTabs (ramo attivo _renderGiornoGen), sotto ai pulsanti del piano.

---

### EXPORT — generazione PDF piano (generaPDF)
Righe 28454-28454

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
- `28454` — openInbody

---

### COMPOSIZIONE CORPOREA — salvataggio InBody, ascolta progresso vocale
Righe 28468-28680

- `28468` — salvaInbody
- `28538` — delInbody
- `28545` — ascoltaProgresso
- `21688` — d
- `21689` — fD
- `28680` — buildSemBadges

---

### ALIMENTI CUSTOM + P108 FASE 1 (sezione "Alimenti") — editor, badge semaforo per condizione, CRUD custom, archivia/ripristina
Righe 28708-29495

- `28708` — buildSemLegenda
- `28722` — renderAlEditor
- `28819` — _alimNomeRegex
- `28827` — _alimGiorniDaPiano
- `28835` — _scanGiorniPerNome
- `28850` — scanRiferimentiAlimento
- `28879` — _alimRefsRighe
- `28885` — rinominaAlimentoCustom
- `21991` — _renameInGiorni
- `22010` — _renameInPianoRecord
- `28973` — modificaAlimentoCustom
- `28993` — ripristinaValoriPrecedentiAlimento
- `29005` — _resetAlimModal
- `29017` — apriNuovoAlimentoCustom
- `29023` — salvaAlimentoCustom
- `29093` — eliminaAlimentoCustom
- `29401` — _alimFonteBadge
- `29406` — renderAlimentiPage
- `22217` — E
- `29477` — archiviaAlimentoCustom
- `29495` — ripristinaAlimentoCustom

---

### SCANNER BARCODE — P110 (Open Food Facts) — camera nativa/ZXing, fetch OFF, precompilazione form, dedup
Righe 29522-30158

- `29522` — _bcSetStatus
- `29524` — apriScannerBarcode
- `29532` — chiudiScannerBarcode
- `29537` — _bcStopCamera
- `29545` — _bcModaleAperto
- `29547` — _bcAvviaCamera
- `29558` — _bcAvviaNativo
- `29578` — _bcAvviaZXing
- `29587` — _bcZXStart
- `29598` — _bcErroreCamera
- `29606` — cercaBarcodeManuale
- `29612` — _barcodeTrovato
- `29783` — cercaBarcodeOFF
- `29812` — _bcProdottoNonTrovato
- `29827` — _bcPrecompilaForm
- `22477` — num
- `29872` — togAl
- `29925` — selCatAl
- `25402` — selTuttiAl
- `29990` — _appIdAnag  (P140 T1)
- `30000` — _appSyncPaz  (P140 T1)
- `30044` — _appSpecchioInverso  (P140 T2)
- `30070` — _appRitiraSpecchio  (P140 T2)
- `30101` — _appAncoraTappe  (P140 T2)
- `30120` — _appTappe  (P140 T2)
- `30141` — _appMigraPaziente  (P140 T1)
- `30151` — _appMigraTutti  (P140 T1)
- `30158` — getEventi

---

### CALENDARIO APPUNTAMENTI — viste mese/settimana/giorno, eventi, disponibilità
Righe 30174-30643

- `30174` — setCalView
- `30184` — calPrev
- `30185` — calNext
- `30186` — calToday
- `30188` — renderCal
- `30202` — renderCalMonth
- `30229` — renderCalWeek
- `30262` — renderCalDay
- `30313` — selGiorno
- `30327` — setDisp
- `30332` — openAddEvento
- `30345` — openAddEventoPaz
- `30351` — toggleEntrataCheck
- `30356` — salvaEvento
- `30398` — _evTestoPromemoria  (P140 T1)
- `30404` — openEvDetail
- `30459` — delEvento
- `30481` — copyMsg
- `30493` — aggDateCal
- `27020` — syncInizio
- `27021` — syncControllo
- `30506` — aggiornaPrev
- `30531` — apriEventoDaScheda  (P140 T2)
- `30545` — _appAggiornaOreScheda  (P140 T2)
- `30562` — renderRic
- `30589` — openNuovaRic
- `30590` — editRic
- `30600` — salvaRic
- `30625` — delRic
- `30643` — renderEntrate

---

### RICETTARIO — CRUD ricette
Righe 30729-30789

- `30729` — aggiungiEntrataPerPaziente
- `30746` — openNuovaEntrata
- `30760` — salvaEntrata
- `30781` — delEntrata
- `30789` — startVoiceRicetta

---

### RICETTARIO — input vocale, suggerimento AI ricetta; CONCETTI EDUCATIVI — modale allegati
Righe 30819-31534

- `30819` — aiSuggerisciRicetta
- `30864` — renderConcettiModal
- `30883` — apriConcettiModal
- `30910` — salvaConcettiAllegati
- `30934` — _ibNormalizzaData *(P120 — data del test dal referto → YYYY-MM-DD o null)*
- `30972` — _ibOrdinaPerData *(P120 — invariante: p.inbody sempre ordinato per data)*
- `31115` — loadInbodyPDF
- `31236` — _vitdLabel
- `31240` — getIntegratori
- `31244` — getIntegraWant
- `31257` — _chiaviSpuntate *(P148 — risolve le etichette salvate in chiavi, regola 21)*
- `31265` — setIntegratori
- `31282` — setIntegraWant
- `31310` — _infoIntegratoreHtml *(P148 — contenuto del pannello ⓘ)*
- `31338` — mostraInfoIntegratore *(P148 — apre/chiude il pannello sotto la griglia)*
- `31350` — renderCaselleIntegratori *(P148 — genera le caselle dal catalogo; va chiamata PRIMA di setIntegratori, altrimenti le spunte non trovano gli elementi)*
- `31411` — getPatologieChip
- `31412` — getAllergieChip
- `31413` — setPatologieChip
- `31414` — setAllergieChip
- `31415` — getPatologie
- `31416` — getAllergie
- `31417` — setPatologieFromStr
- `31424` — setAllergieFromStr
- `31437` — getSdvChip
- `31438` — getCspChip
- `31439` — setSdvChip
- `31440` — setCspChip
- `31441` — setSdvFromStr
- `31442` — setCspFromStr
- `31446` — getBudget
- `31447` — setBudget
- `31452` — renderCalAnno
- `31483` — comprimeImmagine
- `31505` — uploadImmagineConcetto
- `31524` — rimuoviImmagineConcetto
- `31534` — renderConcettiPage

---

### CONCETTI EDUCATIVI — pagina gestione, riscrittura AI, upload immagini
Righe 31600-31684

- `31600` — entraSelConcetti
- `31601` — annullaSelConcetti
- `31602` — toggleConcettoSel
- `31607` — eliminaConcettiSelezionati
- `31626` — confermaEliminaConcetti
- `31641` — aiRiscriviConcetto
- `31655` — editConcetto
- `31673` — salvaConcetto
- `31684` — openNuovoConcetto
- `27519` — getAgendaPersonale

---

### DASHBOARD — agenda personale, todo, promemoria
Righe 31721-31721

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
- `31721` — renderDashboard

---

### DASHBOARD — home, scadenze/alert controlli in ritardo
Righe 31833-32164

- `31833` — renderScadenzeAlert
- `32099` — _scadGestiti  (P144)
- `32109` — _scadPota  (P144)
- `32124` — _scadMigraDaLocalStorage  (P144)
- `32147` — segnaGestito
- `32164` — archiviaPaz

---

### PAZIENTI — archiviazione/ripristino/eliminazione
Righe 32173-32248

- `32173` — ripristinaPaz
- `32181` — eliminaPaz
- `32226` — getDove
- `32230` — setDove
- `32248` — salvaCredenzialiPersistenti

---

### AUTENTICAZIONE — login/signup/recovery, refresh token, sessione Supabase
Righe 32253-32731

- `32253` — getCredenzialiPersistenti
- `32266` — cancellaCredenzialiPersistenti
- `32278` — rinnovaSessioneConRefreshToken
- `32310` — getSessioneSalvata
- `32329` — salvaSessione
- `32339` — cancellaSessione
- `32343` — eseguiLogin
- `32390` — eseguiLogout
- `32412` — mostraApp
- `32417` — verificaSessioneEAvvia
- `32450` — assicuraTokenValido
- `32479` — _garantiscoSessionePerSync
- `32491` — avviaRinnovoTokenPeriodico
- `32495` — fermaRinnovoTokenPeriodico
- `32504` — _authReset
- `32509` — _authMostra
- `32512` — mostraLogin
- `32513` — mostraRegistrazione
- `32514` — mostraRecupero
- `32515` — mostraNuovaPassword
- `32518` — eseguiRegistrazione
- `32556` — eseguiRecuperoPassword
- `32585` — eseguiNuovaPassword
- `32619` — _parseHashParams
- `32626` — _pulisciHash
- `32630` — gestisciRitornoAuth
- `32731` — renderPianoBox

---

### GENERATORE PIANI — rendering box piano, pannello scelta ricette, patch piano
Righe 32803-32904

- `32803` — apriPannelloRicette
- `32832` — chiudiPannelloRicette
- `32840` — applicaRicettaPasto
- `32876` — inizializzaP2
- `32888` — deepClone
- `30143` — applicaPatch
- `32904` — _aggiornaLabelSalvaPiano
- `24992` — getHint
- `24997` — validaInput
- `25022` — attacca
- `25029` — attaccaTutti
- `25037` — wireCatChips

---
