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
Righe 5390-5981

- `5390` — save
- `5408` — _pushRigaPerId
- `5442` — _flushDirtyIds
- `5525` — _p69LoadBaseline
- `5528` — _p69StoreBaseline
- `5531` — _p69SetBaseline
- `5535` — _p69DropBaseline
- `5539` — _p69SetBaselineFromRows
- `5545` — _p69NomePaz
- `5550` — _p69InList
- `5558` — _p69RilevaConflitti
- `5594` — _p69DialogoConflitti
- `4738` — chiudi
- `5628` — _p69RisolviRicarica
- `5660` — _p69EsportaLocali
- `5673` — _p69RisolviSovrascrivi
- `5726` — pushPianoSupabase
- `5751` — pullPianiSupabase
- `5780` — delPianoSupabase
- `5797` — delPianiPazienteSupabase
- `5810` — pushCachePianoSupabase
- `5828` — caricaCachePianoSupabase
- `5850` — pushEntrateSupabase
- `5875` — pullEntrateSupabase
- `5889` — delEntrataSupabase
- `5898` — pushEntrataSupabase
- `5910` — pushEventoSupabase
- `5924` — pushEventiSupabase
- `5949` — pullEventiSupabase
- `5969` — delEventoSupabase
- `5981` — _pianoCacheKey

---

### UI GENERALE — config AI key, notifiche, navigazione (goTo/tab/modali)
Righe 6012-6123

- `6012` — _salvaPianoCache
- `6017` — _caricaPianoCache
- `6023` — salvaCfg
- `6024` — testConn
- `6031` — testaAntKey
- `6042` — initAntCard
- `6045` — esporta
- `6046` — importa
- `6051` — goTo
- `6067` — closeM
- `6075` — ngChiudiModale
- `6084` — ngChiudiPopupCoppia
- `6088` — ngAggiungiX
- `6099` — ngUpgradeModali
- `6119` — mTab
- `6120` — aggiornaEta
- `6121` — toggleOrarioNote
- `6122` — pdTab
- `6123` — notif

---

### PAZIENTI — registro: lista/card/kanban, apertura, editing, salvataggio, routine
Righe 6131-9612

- `6131` — getPazView
- `6132` — setPazView
- `6141` — _pazStatoPiano
- `6149` — _pazUrgenzaControllo
- `6164` — _pazBadgePrenotato  (P142)
- `6171` — pazSegnaArrivato  (P142)
- `6177` — _pazStatoTagHtml
- `6194` — _pazAggiornaFiltroRegimi
- `6202` — renderPaz
- `6260` — _renderPazCard
- `6285` — _renderPazLista
- `6312` — _renderPazKanban
- `6350` — openNuovoPaz
- `6377` — editPaz
- `6461` — REGOLE_SEMAFORO_ALIMENTI *(15 condizioni cliniche → grigi/celesti; globale dal 26/7 per essere verificabile dal test)*
- `6908` — _SEM_COLORI_LEGACY / `6105` _SEM_COLORI_AUTO *(F9 — unico vocabolario dei colori automatici)*
- `6913` — NOMI_CONDIZIONE_SEMAFORO *(etichette delle 15 condizioni, usate anche dal riquadro della scheda)*
- `6935` — _semaforoCondizioniAttive *(le condizioni spuntate su un paziente)*
- `6946` — _semaforoMigraPaziente *(F9 — toglie i colori legacy e ricalcola; idempotente)*
- `6957` — _semaforoMigraTutti *(passata su tutti i pazienti in memoria, con conteggio)*
- `7112` — applicaRegoloSemaforo *(dal 26/7 pulisce TUTTI e sei i colori automatici, non solo i suoi due)*
- `7216` — trovaChiaveAlimento *(match esatto sul nome: se non trova, la regola è ignorata in silenzio — vedi test s2-regole-nomi-alimenti)*
- `7240` — _pazNumOPrec *(F7 — campo assente = valore precedente, non azzeramento)*
- `7252` — _pazPreservaCampi *(F5 — l'anagrafica non cancella i campi che il form non gestisce)*
- `7258` — salvaPaz
- `7408` — openPaz
- `8996` — catalogoIntegratoriAttivi *(P148 — voci proponibili, esclude quelle ritirate)*
- `9000` — integratorePerChiave *(P148)*
- `9036` — _normEtichettaIntegr *(P148)*
- `9044` — chiaveIntegratore *(P148 — etichetta storica → chiave stabile, regola 21)*
- `9062` — migraEtichetteIntegratori *(P148 — {chiavi, liberi}: le sconosciute si conservano)*
- `9131` — integratoriDaSuggerireInRoutine *(P148 — ponte Clinica→Routine: suggerimento, mai aggiunta automatica)*
- `9147` — _suggerimentiDaClinicaHTML *(P148)*
- `9163` — renderPdRoutine
- `6723` — cardHTML
- `9332` — updateRoutineCampo
- `9340` — suggerisciPastoEQuando
- `9388` — pianoPiuRecenteDelPaziente *(P148 — piano più recente del paziente, già espanso)*
- `9401` — _macroRegolaRoutine *(P148 — 'g' o 'c' secondo la regolaOrario del catalogo)*
- `9409` — routineAmmetteAuto *(P148)*
- `9414` — routineSlotDelGiorno *(P148 — pasto di una voce IN UN GIORNO; la scelta manuale vince sempre)*
- `9425` — routineSlotPerGiornoNome *(P148 — stessa cosa per nome del giorno: è la forma usata dal PDF)*
- `9437` — routineAssegnazionePerGiorni *(P148 — [{giorno, slot}] per la scheda Routine)*
- `9450` — pesoAttualePaziente *(P148 — dall'InBody più recente, regola 10; mai congelato)*
- `9459` — doseIntegratoreRisolta *(P148 — dose per peso dei BCAA; senza referto non inventa numeri)*
- `9471` — filtroLibreria
- `9480` — renderLibreriaGrid
- `9501` — aggiungiDaLibreriaIdx
- `9530` — openModalRoutine
- `9537` — salvaRoutineVoce
- `9562` — salvaRoutine
- `9569` — mostraRoutinePopup
- `9597` — removeRoutineVoce
- `9612` — _renderAggiustamentiSection

---

### 📈 PERCORSO — timeline di periodizzazione (P115 Tappe 1-5 COMPLETE, 24 lug 2026)
Righe 6021-6621 (numeri ESATTI al 24/7 notte, dopo la Tappa 5). ⚠️ Questo blocco (~600 righe) fa slittare tutti i numeri delle sezioni SUCCESSIVE a riga ~6020 rispetto all'ultima rigenerazione completa: per quelle sezioni fare grep di conferma. Rigenerazione completa alla prossima modifica strutturale.

- `7454` — _PERCORSO_TIPI (const: tipi fase, colori, pct default)
- `7461` — _percorsoGet *(normalizza p.percorso, scarta fasi invalide)*
- `7485` — _percorsoIntervalli *(fasi consecutive → date concrete dal/al)*
- `7499` — _percorsoFaseAt *(fase attiva a una data; dal incluso, al escluso)*
- `7508` — _percorsoKcalFase *(pct → kcal indicative via calcolaTDEE)*
- `7531` — _percorsoProiezione *(Tappa 2 — proiezione ibrida teorica/calibrata, cono, obiettivo a intervallo)*
- `7589` — _percorsoDataBreve *(ISO → "12 set")*
- `7606` — _percorsoSerieEnergia *(Tappa 3 — serie introito/TDEE stimato/TDEE osservato per la corsia energia)*
- `7645` — _percorsoSerieMassaMagra *(Tappa 4 — solo InBody: punti {data,m,pg})*
- `7664` — _percorsoConsuntivo *(Tappa 5 — legge p.consuntivo scritto da P50: aderenza, extra kcal, ritardo=extra÷7700, settimane perse; oggi sempre ok:false)*
- `7706` — _PERCORSO_LAYERS_DEFAULT / _percorsoLayersState / _percorsoLayersGet *(Tappa 4 — stato interruttori, SOLO sessione, mai su p)*
- `7711` — percorsoLayerToggle *(Tappa 4 — inverte un solo strato)*
- `7717` — percorsoVistaPreset *(Tappa 4 — preset "tecnica"/"paziente")*
- `7733` — _percorsoPaz *(e a seguire i mutatori percorsoInit/SetInizio/AddFase/UpdFase/DelFase/MoveFase)*
- `7789` — _PERCORSO_MODELLI / _PERCORSO_GEN *(P122 T3 — 4 modelli + regole dei cicli)*
- `7807` — _percorsoGeneraFasi *(P122 T3 — pura: dal traguardo alle fasi, ritmo = quello della proiezione)*
- `7887` — _percorsoModelloSelectHtml
- `7896` — percorsoGeneraDaModello *(propone; conferma prima di sostituire fasi esistenti)*
- `7919` — _percorsoShiftGiorni *(pura: ancora = ultima pesata)*
- `7929` — percorsoRiallinea *(⏩ trasla il piano, riprende dal giorno-fase dell'interruzione)*
- `7956` — _TRG_TIPI / `6744` _TRG_COMPORTAMENTI *(P122 T4 — tipi di traguardo e libreria comportamenti)*
- `7978` — _traguardiGet · `6761` _traguardoValoreAttuale *(valore corrente dai dati esistenti, null se manca)*
- `8017` — _traguardoVerso *(auto: dedotto dalla partenza)* · `6803` _traguardoValuta · `6824` _traguardiValuta
- `8058` — traguardoAdd · `6852` traguardoUpd · `6867` traguardoDel · `6873` traguardoSegna
- `8116` — _COND_TIPI · `6897` _percorsoCondizione *(pura: la fase finisce per soglia — SOLO suggerimento)*
- `8132` — percorsoSetCondizione · `6927` percorsoChiudiFase *(esito fotografato, riapribile)*
- `8166` — _traguardiHtml *(blocco 🏁 in fondo alla scheda Percorso)*
- `8264` — _percorsoVistaPaz / `7049` _percorsoVistaPazAttiva *(P122 T5 — modalità di sessione)*
- `8271` — _percorsoVittorie *(pura: vittorie dall'inizio del percorso + flag ricomposizione)*
- `8309` — _percorsoNascondiPeso *(in fase di massa il peso non si mostra al paziente)*
- `8320` — _traguardoFaseCorrente *(traguardo della fase IN CORSO, non quello lontano)*
- `8348` — _traguardoTestoPaziente *(righe in italiano semplice, riusate dal messaggio WhatsApp)*
- `8381` — _vistaPazienteHtml *(i tre riquadri che guarda il paziente)*
- `8461` — _percorsoChartSvg *(due corsie: peso + massa magra + cono proiezione sopra, striscia aderenza in mezzo (solo con dati P50), energia (kcal) sotto — tutto gated dagli interruttori)*
- `8650` — renderPdPercorso *(scheda: badge fase, riga proiezione/obiettivo, riga Piano vs Realtà (solo con dati), toolbar interruttori, grafico, editor)*

*(Tappa 2 tocca anche `calcolaMacros`: box obiettivo con intervallo al posto della data secca.)*

---

### PAZIENTI — aggiustamenti terapia, note cliniche, semaforo alimentare (auto+legacy)
Righe 9697-9868

- `9697` — salvaAggiustamento
- `9730` — eliminaAggiustamento
- `9739` — renderPdNote
- `9774` — salvaNotaClinica
- `9789` — deleteNota
- `9798` — saveNote
- `9818` — resetSemaforoAuto *(F9 — pulsante 🔄 Ricalcola: pulisce gli automatici e rifà col sistema valido; il motore LEGACY non esiste più)*
- `9868` — costruisciContestoPaziente

---

### AI/FX — contesto paziente per prompt, ragionamento clinico automatico (avviaFX)
Righe 10109-10307

- `10109` — avviaFX
- `10137` — avviaAnalisi
- `10154` — _renderFlussoPanel
- `10198` — _riepEsc
- `10202` — _riepNum
- `10208` — _riepDelta
- `10216` — _riepDataSig
- `10234` — _riepParseFX
- `8087` — clean
- `10248` — _riepAggiornaFX
- `10274` — _riepToggleDomandaDefault
- `10286` — _riepAddDomanda
- `10299` — _riepRemoveDomanda
- `10307` — renderPdRiepilogo

---

### AI/FX — riepilogo paziente, ragionamento esteso, timeline, anamnesi
Righe 10519-10762

- `8218` — dCol
- `8336` — card
- `10519` — renderPdRagionamento
- `10607` — inviaMessaggioRag
- `10625` — concludiERiassumi
- `10639` — salvaRagionamento
- `10660` — apriGeneratoreDaRag
- `10668` — nuovaSessioneRag
- `10674` — cancellaSavedRag
- `10684` — renderPazTimeline
- `10721` — renderPdAnamnesi
- `10762` — renderPdAlimenti

---

### ANALISI DEL SANGUE — UI scheda paziente, diff import PDF, calcoli pannello, gruppi clinici
Righe 12732-13867

- `12732` — _anNorm *(P125 — testo confrontabile: minuscole, niente accenti)*
- `12738` — _anCorrisponde *(P125 — ricerca per parole-prefisso: "vit d" trova "Vitamina D")*
- `12744` — filtraAnalisi *(P125 — filtro dal vivo delle 119 voci)*
- `12778` — pulisciRicercaAnalisi
- `12784` — renderPdAnalisi
- `12840` — toggleAnalisiSection
- `12989` — loadAnalisiSanguePDF
- `12876` — _impPdfConfigurata
- `12877` — _impPdfLib
- `12887` — _impPdfApri
- `12900` — _impPdfPagina *(P124b — una pagina del PDF → immagine, con la rotazione RILEVATA, non quella dichiarata dal file)*
- `12921` — _impRuotaImmagine
- `12946` — _impRilevaRotazione *(P124b — chiamata piccola: di quanti gradi va girata la pagina)*
- `12965` — _impPromptPagina *(P124b — prompt di UNA pagina, con l'impronta della riga: valore+unità+riferimento)*
- `13164` — _impNormalizzaNumero *(P124 — numero all'italiana → punto decimale, conversione fatta dall'app e non dall'AI)*
- `13175` — _impNumeri
- `13183` — _impSembraIntervallo
- `13191` — _impUgualeAlRange
- `13200` — _impLimitiStd
- `13221` — _impFuoriScala
- `13230` — _impCorrezioneVirgola
- `13242` — _impTestoLimiti
- `13263` — _impRifPlausibile *(P124b — un "riferimento" che è un'unità di misura = riga disallineata)*
- `13276` — _impUnitaCanonica
- `13298` — _impStessaGrandezza *(P124b — stesso tipo di misura a meno del prefisso: nanomoli/micromoli/millimoli)*
- `13315` — _impUnitaCompatibili
- `13326` — _impControllaValore *(P124 — i controlli anti-errore su un valore estratto)*
- `13390` — mostraDiffAnalisi *(P124 — colonna Estratto modificabile + righe sospette deselezionate)*
- `13580` — _calcoloIncluso
- `13586` — toggleCalcoloIncluso
- `13608` — _renderCalcoliPannello
- `13649` — toggleGlossario
- `13654` — updateAnalisi
- `13713` — salvaAnalisi
- `13726` — applicaGruppoClinico
- `13755` — renderBoxGruppiCliniciSuggeriti
- `13787` — suggerisciGruppiClinici
- `13867` — renderMemoriaInbody

---
### RICHIESTA ANALISI DEL SANGUE — foglio per il medico curante (P116)
Righe 8602-9176 — catalogo voci, regole di preselezione, modale checklist, PDF, invio.

- `10892` — _richVal
- `10899` — _richBmi
- `10904` — _richPat
- `10910` — _richNum
- `10955` — _richPreselezione
- `10971` — richLeggiIntestazione
- `10975` — richSalvaIntestazione
- `10984` — apriRichiestaAnalisi
- `11004` — _richModaleHtml
- `11080` — _richEsc
- `11082` — _richMotivoCambia
- `11088` — _richToggleSez
- `11094` — _richAggiornaConteggi
- `11102` — _richMotivoCorrente
- `11112` — _richSelezione
- `11127` — _richTxt
- `11133` — _richCostruisciPDF
- `8969` — nuovaPagina
- `8970` — spazio
- `11229` — _richNomeFile
- `11234` — _richPrepara
- `11247` — _richRegistra
- `11252` — _richStato
- `11254` — richScaricaPDF
- `11304` — _richUpload
- `11306` — _richWaUrl
- `11313` — _richTestoWa
- `11327` — richInviaWhatsApp
- `11367` — richCopiaLink
- `11388` — _richStoricoHtml

---
### REFERTI DEL SANGUE DATATI — storico nel tempo (P118 tappa 1)
Righe 9194-9387 — migrazione, ordinamento, quadro attuale derivato, barra di selezione.

- `12509` — _refertoNuovoId
- `12512` — _refertoOggi
- `12516` — _refertoDataIt
- `12522` — _refertoConteggio
- `12536` — _refertiMigra
- `12563` — _refertiOrdinati
- `12574` — _refertoPiuRecente
- `12579` — _refertoInVista
- `12597` — _refertiApplica
- `12610` — _refertoCrea
- `12629` — refertoCambiaVista
- `12635` — refertoCambiaData
- `12647` — refertoNuovo
- `12655` — refertoDuplica
- `12664` — refertoElimina
- `12679` — _refertiBarraHtml

---

### RANGE DI RIFERIMENTO — tabella 119 voci + lettura dal referto (P118 tappa 2)
Righe 9367+ — RANGE_STD, formattazione intervalli, riga sotto ogni valore.

- `12122` — _rangeNum
- `12128` — _rangeTestoDa
- `12147` — _rangeCoppia
- `12157` — _rangeHtml

---
### ANDAMENTO NEL TEMPO — tracciato, variazione, grafico grande (P118 tappa 3)
Righe 9441-9745 — serie storica, regola del colore, sparkline, pannello in fondo.

- `12199` — _andLimiti
- `12220` — _andParseRangeLab
- `12233` — _andDistanza
- `12240` — _andValutazione
- `12253` — _andSerie
- `12267` — _andNum
- `12271` — _andDataBreve
- `12276` — _andMeseAnno
- `12284` — _andDominio
- `12298` — _andColore
- `12311` — _andSparkHtml
- `12337` — _andRigaHtml
- `12359` — _andEsamiSeguibili
- `12367` — andScegliEsame
- `12373` — _andPannelloHtml
- `12426` — _andGraficoGrande
- `12477` — _andPasso

---


### COMPOSIZIONE CORPOREA — memoria InBody, pesi intermedi, silhouette segmentale
Righe 13917-15784

- `13917` — _ibFmtBreve
- `14379` — _renderPesiIntermediSection
- `14494` — aggiungiPesoIntermedio
- `14510` — eliminaPesoIntermedio
- `14520` — _ibSilhouetteSegmentale
- `10686` — pct
- `10692` — colMagra
- `10698` — colGrassa
- `10706` — colTroncoGrassa
- `15784` — renderPdInbody

---

### COMPOSIZIONE CORPOREA — render scheda InBody paziente
Righe 16092-16092

- `16092` — renderPdMacros

---

### MOTORE TDEE — render scheda macros, calcolo MET/NEAT/TEF, ciclizzazione, storico TDEE
Righe 16494-19694

- `16494` — aggiornaLabelMacros
- `16512` — calcolaMacros
- `16653` — applicaSchema
- `16688` — _TRAGUARDO_SOGLIE *(P122 — soglie grasso essenziale per sesso)*
- `16694` — _traguardoSoglie *(null se il sesso manca: nessun ripiego)*
- `16716` — _misuraDaReferto *(P127 — UN referto letto con le regole del traguardo: usata anche dalla verifica al controllo)*
- `16749` — _traguardoMisura *(InBody piu' recente · %grasso SEMPRE derivata dalla magra · rileva referti incoerenti)*
- `16760` — _traguardoModoDaCategoria *(dimagrimento vs ricomposizione, dalla categoria della Tappa 2)*
- `16778` — calcolaTraguardoComposizione *(due scenari, fascia, avvisi · dal 26/7 modo dimagrimento|ricomposizione)*
- `16891` — _traguardoGet *(normalizza p.obiettivoPercorso)*
- `16905` — _traguardoScrivi *(UNICO punto di scrittura: clinico + storico + specchio pesoTarget)*
- `16961` — _OB_CATEGORIE *(P122 T2 — categorie dell'obiettivo del paziente)*
- `16975` — _obiettivoPazienteDaForm *(P122 T2 — form → obiettivoPercorso.paziente, no-op senza markup)*
- `17007` — _traguardoConfrontoAspettativa *(pura · dal 26/7 riconosce le direzioni opposte guardando il peso attuale)*
- `17040` — _traguardoVocePazienteHtml *(riga "La voce del paziente" nel pannello 🎯)*
- `17082` — _STRADE_DEFAULT *(P123 — le tre velocità standard: −10/−15/−20%)*
- `17090` — _traguardoGrassoDaTogliere *(pura: i kg di grasso, quasi indipendenti dal muscolo previsto)*
- `17101` — _stradaCalcola *(kcal, ritmo sul grasso, settimane, data, guardrail)*
- `17128` — _stradaAllaScadenza *(dove sarà alla data che conta per il paziente)*
- `17143` — _stradeVerso *(le strade complete + percentuale libera)*
- `17190` — _VC_TOLLERANZA_PCT / _VC_GIORNI_MIN / _VC_GIORNI_MIN_RITARO / _VC_COPERTURA_MIN_PCT / _VC_MAGRA_PRUDENZA_GG *(P127 — soglie cliniche della verifica)*
- `17200` — _mediaSlotPrescritta *(media pesata sui giorni di un campo dello storico target; la usa anche _kcalMediaPrescrittaOss)*
- `17220` — _vcDeficitSlot *(deficit di uno slot: campo offset o kcal−tdee per gli slot vecchi)*
- `17228` — _vcTratto *(P127 — cosa è cambiato fra due referti, previsto vs reale, TDEE misurato)*
- `17282` — _vcTraguardoSalvato *(traguardo ricostruito dal salvato, per la scheda Percorso)*
- `17292` — _verificaControllo *(P127 — motore puro: tratto recente, quadro dall'inizio, residuo al ritmo reale)*
- `17330` — _verificaControlloHtml *(blocco 🔎, unica fonte per pannello 🎯 e scheda Percorso; azioni solo dove c'è il campo kcal)*
- `17422` — _vcRitara *(scrive le kcal ritarate nel campo regime: propone, non salva)*
- `17440` — _stradeHtml *(blocco 🛣, nascosto in chetogenica)* · `13350` _stradaPctExtra
- `17571` — _stradaUsa *(imposta il regime e propone di riscrivere le fasi)*
- `17595` — _traguardoPanelHtml *(guscio statico: selettore modo + campo pertinente + avviso referto incoerente)*
- `17657` — _traguardoAnteprima *(ridisegna solo #trg-out: niente perdita di focus)*
- `17795` — _traguardoAllineaManuale *(registra come revisione il traguardo scritto a mano)*
- `17810` — _traguardoUsa *(applica lo scenario scelto, salva, ridisegna)*
- `17835` — _renderRifPesoBox
- `17890` — _usaRifPeso
- `17894` — _aggiornaRifPesoTarget
- `17897` — _aggiornaRegimeSlider
- `18558` — _presetRegime
- `18562` — _initRegimeSliderDaPaziente
- `16633` — ricalcolaLAF
- `18740` — renderStoricoTDEE
- `18782` — attivaSlotTDEE
- `18799` — eliminaSlotTDEE
- `18812` — _toggleCiclizzazione
- `18818` — _aggiornaAnteprimaCiclizzazione
- `18836` — salvaCalcoloMacros
- `19151` — _metAllenamento
- `19390` — _neatFrazione
- `19509` — _larnLafStileVita
- `19526` — _regimeOffset
- `19536` — _componiRegimeText
- `19569` — _mifflinBMR *(P114 passo 7 — MB teorico Mifflin-St Jeor)*
- `19581` — _crossCheckMifflin *(P114 passo 7 — confronto MB InBody vs Mifflin, bandierina >15%)*
- `19588` — calcolaTDEE *(dal 24/7 restituisce anche `crossCheck`, P114 passo 7)*
- `19694` — renderPianoPage

---

### GENERATORE PIANI — validatore clinico (regola 75/20/5, validaPiano, override, gate export)
Righe 19712-20179

- `19712` — renderTargetBadge
- `17819` — verificaRegola_75_20_5
- `17856` — renderBadge75_20_5
- `19857` — _validaNorm
- `19860` — _validaMatchTermine
- `19868` — _validaCostruisciListe
- `13276` — addA
- `13277` — addR
- `13278` — addE
- `19919` — _validaTesto
- `19940` — validaPiano
- `20014` — _validaFirmaBlocchi
- `20021` — renderBadgeValidatore
- `20067` — _validaVaiAlGiorno
- `20084` — apriPannelloValidatore
- `13472` — esc
- `20141` — _validaEseguiOverride
- `20164` — validaGateExport
- `20179` — renderRiepilogoSettimana

---

### GENERATORE PIANI — riepilogo settimana, rendering piano con tab, template
Righe 20312-20958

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
- `20312` — pianoPazSelezionato
- `20459` — renderPianoConPillTabs
- `13846` — _renderGiornoGen
- `13890` — _dc
- `13891` — _dd
- `13898` — rowG
- `20711` — renderPanelMacrosGiorno
- `20854` — pmgCambiaGrammi
- `20881` — riapriPiano
- `20919` — _montaPianoCorrente
- `20958` — pushTemplateSupabase

---

### TEMPLATE PIANI — CRUD template, conflitti alimenti esclusi/allergie
Righe 20969-21444

- `20969` — pullTemplateSupabase
- `20980` — delTemplateSupabase
- `20990` — _promptTemplateNome
- `21015` — _creaTemplateDaJSON
- `21038` — salvaComeTemplate
- `21049` — salvaComeTemplateDaPiano
- `21058` — _normNomeAlim
- `21059` — _escRegAlim
- `21060` — _raccogliAlimentiDaPiano
- `21071` — _alimentiEsclusiPaziente
- `21083` — _trovaConflittiTemplate
- `21101` — _mostraAvvisoConflitti
- `21125` — applicaTemplate
- `21143` — apriPickerTemplate
- `21171` — _pickPaziente
- `21195` — applicaTemplatePick
- `21199` — rinominaTemplate
- `21210` — eliminaTemplate
- `21220` — renderLibreriaTemplate
- `21249` — renderStoricoPiani
- `21308` — eliminaPiano
- `21324` — _getActiveMacrosTarget
- `21348` — getTargetAttivi
- `21385` — calcolaTargetsCiclizzazione
- `21411` — _setupPianoTargets
- `21435` — getStagioneCorrente
- `21444` — costruisciPrompt

---

### GENERATORE PIANI — costruzione prompt AI (costruisciPrompt)
Righe 21915-21915

- `14882` — _ricSlots
- `14958` — _ricPescaBilanciata *(P119 — pescata bilanciata dell'ispirazione, annidata in costruisciPrompt)*
- `21915` — toggleRegolePiano

---

### REGOLE PIANO / MODELLI ROTAZIONE — editor modelli custom, frequenze pasti
Righe 21924-22386

- `21924` — aggiornaUIcolazione
- `21934` — salvaRegolePiano
- `21995` — _isModelloSistema
- `21998` — _isModelloSistemaModificato
- `22010` — caricaModelliCustomLocal
- `22024` — salvaModelliCustomLocal
- `22045` — _migraRecordCustom
- `22063` — _syncAliasLegacy
- `22072` — caricaAlimentiCustom
- `22096` — pushAlimentiCustomSupabase
- `22106` — pullAlimentiCustomSupabase
- `22120` — pushModelliSupabase
- `22138` — pullModelliSupabase
- `22163` — _calcolaFreqDaModello
- `22182` — aggiornaUImodello
- `22271` — popolaDropdownModelli
- `22299` — cambiaModelloRotazione
- `22305` — ripristinaModelloOriginale
- `22328` — eliminaModelloCustom
- `22346` — mostraAnteprimaModello
- `22356` — apriEditorModello
- `22386` — _renderGrigliaModello

---

### MODELLI ROTAZIONE — editor griglia visuale, salvataggio; AI CALL — auth token, aiCall generico
> Nota: dopo P66c + pulizia (18 lug 2026) i numeri di riga di quest'area e successive si sono spostati; usare grep per conferma.
Righe 22655-22893

- `15738` — rerender
- `22655` — _salvaModelloDaEditor
- `22697` — caricaRegolePiano
- `22727` — _aiPronto  (P66c: sostituisce getAnthropicKey — chiave AI solo server-side)
- `22762` — _aiLogUsage
- `22784` — _aiProxyUrl
- `22790` — _aiTokenPerProxy
- `22819` — aiCall
- `16144` — fetchConTimeout
- `16160` — unTentativo
- `22893` — _normalizzaPianoNuovo

---

### GENERATORE PIANI — normalizzazione/espansione piano AI, stile frutta
Righe 22972-23112

- `16216` — _risolviCollisioniCelle
- `22972` — espandiPiano
- `16287` — al2
- `16288` — espPasto
- `23032` — getFruttaStile
- `23039` — _fruttaGetPasto
- `23049` — _fruttaContaRigheRicetta
- `23053` — _fruttaIndiceBasePasto
- `23073` — getFruttaMarker
- `23086` — fruttaMarkerHtml
- `23094` — _fruttaCheckboxHtml
- `23103` — toggleFrutta
- `23112` — _appendToggleFruttaStile

---

### COMPOSITORE MANUALE — griglia celle, drag&drop, swap/alt alimenti, editor ricetta inline
Righe 23148-24422

- `23148` — _renderCelleGriglia
- `23228` — _renderRicetteTestuali
- `23267` — scambiaRicette
- `16586` — _ricDragTrovaRigaSotto
- `16592` — _ricDragPulisciEvidenza
- `16595` — _onPointerMove
- `16611` — _onPointerUp
- `23338` — _renderCelleHtml
- `23346` — toggleCellaMenu
- `23365` — closeAllCellaMenus
- `23373` — _trovaPasto
- `23381` — cellaSposta
- `23435` — cellaCancella
- `23456` — apriEditGrammatura
- `16789` — salva
- `23504` — cellaSwap
- `23524` — cellaRimuoviAlt
- `23538` — cellaAggiungiAlt
- `23641` — _mostraPopupAggiungiAlt
- `16968` — renderLista
- `23726` — apriEditRicetta
- `23735` — aggiungiRicetta
- `23751` — rimuoviRicetta
- `23760` — _mostraPopupEditRicetta
- `17112` — renderListaRicette
- `17141` — renderRicettario
- `17144` — renderParziali
- `17148` — salvaRicetta
- `23922` — ngAggiungiSpuntinoVuoto
- `23938` — apriAggiungiCella
- `17254` — risolviCompatibili
- `24034` — _apriPopupRicettaComposta
- `17376` — aggiornaMacros
- `24126` — _mostraPopupSceltaCategoriaAlimento
- `17499` — vaiAlleCategorie
- `24267` — _aggiornaPianoBox
- `17594` — _renderGiornoAttivo
- `24422` — parseJSONSicuro

---

### GENERATORE PIANI — parsing risposta AI, schema tool-use, chiamata generazione (chiamaGeneraPiano)
Righe 24470-24862

- `24470` — _attesoStrutturaPiano
- `24490` — _confrontaStrutturaPiano
- `24520` — _costruisciPromptDelta
- `24547` — _pianoToolSchema
- `24622` — _pianoMaxTokens
- `24631` — _estraiPianoDaRisposta
- `24653` — chiamaGeneraPiano
- `24820` — mostraLoadingSteps
- `18123` — render
- `24862` — apriAIWhatsApp

---

### MESSAGGISTICA AI — WhatsApp assistito, varianti, storico messaggi
Righe 24929-25506

- `24929` — generaMessaggioAI
- `25034` — copiaMessaggioAI
- `25044` — salvaInStorico
- `25056` — salvaVarianteAI
- `25071` — renderVariantiSalvate
- `25090` — usaVariante
- `25108` — eliminaVariante
- `25119` — renderStoricoMsg
- `25135` — apriWhatsApp
- `25506` — generaPiano

---

### COMPOSITORE MANUALE — editor manuale piano completo (creazione, drag&drop, ricerca alimenti)
Righe 25684-27181

- `25684` — _ngColoreSemaforoNome
- `25692` — apriSceltaModalitaPiano
- `25727` — _ngChiudiModalita
- `25730` — _ngCostruisciGiornoVuoto
- `25763` — _ngCostruisciGiornoSpeciale
- `25774` — _ngIndiceInizioSpeciali
- `25785` — _ngModalitaNomeGiorno
- `25791` — _ngImpostaModalitaNomeGiorno
- `25794` — _ngLettera
- `25801` — _ngEtichettaGiorno
- `25821` — _ngEtichettaGiornoBreve
- `25835` — _ngToggleGiornoSpeciale
- `25859` — _ngRenderPannelloSpeciale
- `25927` — _generaGiornoSpecialeAI
- `26027` — _ngGiornoHaContenuto
- `26039` — _ngCreaPianoManuale
- `26062` — _ngScrollTabGiorni
- `26072` — _ngAbilitaDragScroll
- `26109` — _ngCambiaNumeroGiorni
- `26141` — _ngRenderEditorManuale — LEGACY (14 lug sera): non più nel percorso vivo, Componi a mano ora usa _renderGiornoGen
- `26155` — _ngRenderAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaRenderPannelloAlimenti nel percorso vivo
- `26196` — _ngToggleCat
- `26205` — _ngFiltraAlbero — LEGACY (14 lug sera): fallback, sostituito da _garaFiltro nel percorso vivo
- `26229` — _ngRenderPianoDestra — LEGACY (14 lug sera): fallback, Componi a mano ora renderizza via _renderGiornoGen
- `26385` — _ngSalvaPianoManuale
- `26411` — _ngParseIngrediente
- `26435` — _ngScomponiIngredienti
- `26447` — _ricCalcolaMacroDaIngredienti
- `26465` — _ricRicalcolaMacroLive
- `26472` — _ricAggiornaInfoMacro
- `26486` — _ricRicalcolaMacroLiveNow
- `26510` — _ngTrovaCategoriaAlimento
- `26543` — _ngPescaRicetta
- `26586` — _ngScomponiRicettaNelPasto
- `26623` — _ngDragStart
- `26634` — _ngDragStartCella
- `26645` — _ngDragOver — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragOver
- `26652` — _ngDragLeave — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDragLeave
- `26657` — _ngDrop — LEGACY (14 lug sera): fallback, il percorso vivo usa _garaDrop
- `26676` — _ngAggiungiAlimento
- `26701` — _ngRimuoviAlimento
- `26715` — _ngDopoModifica
- `26733` — _garaRenderPannelloAlimenti (14 lug sera: pannello alimenti unificato — ricerca, semaforo, filtro solo-paziente)
- `26786` — _garaFiltro (14 lug sera: filtro combinato ricerca + solo-paziente per il pannello unificato)
- `26815` — _garaDragOver (14 lug sera: drop-zone pasto generatore — evidenzia + mostra grammi proposti)
- `26832` — _garaDragLeave (14 lug sera: drop-zone pasto generatore — reset evidenza)
- `26840` — _garaDrop (14 lug sera: drop-zone pasto generatore — inserisce alimento via _ngAggiungiAlimento)
- `26912` — gramTestoCasalingo
- `26938` — _appendToggleNutrizionali
- `26981` — _appendTogglePromemoria
- `27010` — _appendBtnConcetti
- `20293` — _refreshBtnConcetti
- `27156` — cpFromEmoji
- `27162` — getEmojiCp
- `27181` — generaPDF

---

### LISTA DELLA SPESA (P84) — motore, vista a riquadri, PDF diretto, condivisione
Righe ~15057-15410. NB: l'aggiunta di P84 ha spostato IN GIÙ di ~280 righe tutte le sezioni successive (EXPORT, ecc.): i numeri sotto qui sono aggiornati, quelli delle sezioni seguenti no — fare grep di conferma.

- `25156` — _SPESA_CAT_ORDINE / _SPESA_CAT_LABEL / _SPESA_CAT_GENERICHE / _SPESA_CAT_COLORE (config categorie: ordine, etichette, quali sono "generiche", colori riquadri)
- `25178` — _spesaTagliaFrutta (taglia frutta: 50=piccoli, 100=medi, 150=interi — valori fissi)
- `25183` — _spesaNorm · `15087` — _spesaEsc · `15091` — _spesaEsclusa (esclude sale e olio) · `15098` — _spesaFormattaQta · `15105` — _spesaQtaVoce
- `25209` — costruisciListaSpesa (MOTORE PURO: piano → lista aggregata per categoria; solo principali, no alternative; esclude sabato cena libera; frutta/verdura/frutta secca come voci a porzioni raggruppate per grammatura)
- `25297` — _spesaTestoWhatsApp
- `25313` — _spesaHtml (vista a riquadri colorati, due colonne bilanciate LPT + ordine canonico)
- `25358` — mostraListaSpesa (overlay + pulsanti Scarica PDF / Condividi PDF)
- `25381` — stampaListaSpesa (LEGACY window.print, non più collegata) · `15292` — copiaListaSpesa (LEGACY clipboard, non più collegata)
- `25409` — _spesaHexRgb · `15315` — _spesaCostruisciPDF (disegna il PDF con jsPDF, due colonne)
- `25469` — scaricaListaSpesaPDF (download diretto, un click)
- `25477` — whatsappListaSpesa (LEGACY wa.me testo, non più collegata)
- `25489` — condividiListaSpesaPDF (navigator.share col PDF allegato; fallback download su desktop)

Pulsante d'ingresso: `🛒 Lista della spesa` in renderPianoConPillTabs (ramo attivo _renderGiornoGen), sotto ai pulsanti del piano.

---

### EXPORT — generazione PDF piano (generaPDF)
Righe 28333-28333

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
- `28333` — openInbody

---

### COMPOSIZIONE CORPOREA — salvataggio InBody, ascolta progresso vocale
Righe 28347-28559

- `28347` — salvaInbody
- `28417` — delInbody
- `28424` — ascoltaProgresso
- `21688` — d
- `21689` — fD
- `28559` — buildSemBadges

---

### ALIMENTI CUSTOM + P108 FASE 1 (sezione "Alimenti") — editor, badge semaforo per condizione, CRUD custom, archivia/ripristina
Righe 28587-29374

- `28587` — buildSemLegenda
- `28601` — renderAlEditor
- `28698` — _alimNomeRegex
- `28706` — _alimGiorniDaPiano
- `28714` — _scanGiorniPerNome
- `28729` — scanRiferimentiAlimento
- `28758` — _alimRefsRighe
- `28764` — rinominaAlimentoCustom
- `21991` — _renameInGiorni
- `22010` — _renameInPianoRecord
- `28852` — modificaAlimentoCustom
- `28872` — ripristinaValoriPrecedentiAlimento
- `28884` — _resetAlimModal
- `28896` — apriNuovoAlimentoCustom
- `28902` — salvaAlimentoCustom
- `28972` — eliminaAlimentoCustom
- `29280` — _alimFonteBadge
- `29285` — renderAlimentiPage
- `22217` — E
- `29356` — archiviaAlimentoCustom
- `29374` — ripristinaAlimentoCustom

---

### SCANNER BARCODE — P110 (Open Food Facts) — camera nativa/ZXing, fetch OFF, precompilazione form, dedup
Righe 29401-30037

- `29401` — _bcSetStatus
- `29403` — apriScannerBarcode
- `29411` — chiudiScannerBarcode
- `29416` — _bcStopCamera
- `29424` — _bcModaleAperto
- `29426` — _bcAvviaCamera
- `29437` — _bcAvviaNativo
- `29457` — _bcAvviaZXing
- `29466` — _bcZXStart
- `29477` — _bcErroreCamera
- `29485` — cercaBarcodeManuale
- `29491` — _barcodeTrovato
- `29662` — cercaBarcodeOFF
- `29691` — _bcProdottoNonTrovato
- `29706` — _bcPrecompilaForm
- `22477` — num
- `29751` — togAl
- `29804` — selCatAl
- `25402` — selTuttiAl
- `29869` — _appIdAnag  (P140 T1)
- `29879` — _appSyncPaz  (P140 T1)
- `29923` — _appSpecchioInverso  (P140 T2)
- `29949` — _appRitiraSpecchio  (P140 T2)
- `29980` — _appAncoraTappe  (P140 T2)
- `29999` — _appTappe  (P140 T2)
- `30020` — _appMigraPaziente  (P140 T1)
- `30030` — _appMigraTutti  (P140 T1)
- `30037` — getEventi

---

### CALENDARIO APPUNTAMENTI — viste mese/settimana/giorno, eventi, disponibilità
Righe 30053-30522

- `30053` — setCalView
- `30063` — calPrev
- `30064` — calNext
- `30065` — calToday
- `30067` — renderCal
- `30081` — renderCalMonth
- `30108` — renderCalWeek
- `30141` — renderCalDay
- `30192` — selGiorno
- `30206` — setDisp
- `30211` — openAddEvento
- `30224` — openAddEventoPaz
- `30230` — toggleEntrataCheck
- `30235` — salvaEvento
- `30277` — _evTestoPromemoria  (P140 T1)
- `30283` — openEvDetail
- `30338` — delEvento
- `30360` — copyMsg
- `30372` — aggDateCal
- `27020` — syncInizio
- `27021` — syncControllo
- `30385` — aggiornaPrev
- `30410` — apriEventoDaScheda  (P140 T2)
- `30424` — _appAggiornaOreScheda  (P140 T2)
- `30441` — renderRic
- `30468` — openNuovaRic
- `30469` — editRic
- `30479` — salvaRic
- `30504` — delRic
- `30522` — renderEntrate

---

### RICETTARIO — CRUD ricette
Righe 30608-30668

- `30608` — aggiungiEntrataPerPaziente
- `30625` — openNuovaEntrata
- `30639` — salvaEntrata
- `30660` — delEntrata
- `30668` — startVoiceRicetta

---

### RICETTARIO — input vocale, suggerimento AI ricetta; CONCETTI EDUCATIVI — modale allegati
Righe 30698-31413

- `30698` — aiSuggerisciRicetta
- `30743` — renderConcettiModal
- `30762` — apriConcettiModal
- `30789` — salvaConcettiAllegati
- `30813` — _ibNormalizzaData *(P120 — data del test dal referto → YYYY-MM-DD o null)*
- `30851` — _ibOrdinaPerData *(P120 — invariante: p.inbody sempre ordinato per data)*
- `30994` — loadInbodyPDF
- `31115` — _vitdLabel
- `31119` — getIntegratori
- `31123` — getIntegraWant
- `31136` — _chiaviSpuntate *(P148 — risolve le etichette salvate in chiavi, regola 21)*
- `31144` — setIntegratori
- `31161` — setIntegraWant
- `31189` — _infoIntegratoreHtml *(P148 — contenuto del pannello ⓘ)*
- `31217` — mostraInfoIntegratore *(P148 — apre/chiude il pannello sotto la griglia)*
- `31229` — renderCaselleIntegratori *(P148 — genera le caselle dal catalogo; va chiamata PRIMA di setIntegratori, altrimenti le spunte non trovano gli elementi)*
- `31290` — getPatologieChip
- `31291` — getAllergieChip
- `31292` — setPatologieChip
- `31293` — setAllergieChip
- `31294` — getPatologie
- `31295` — getAllergie
- `31296` — setPatologieFromStr
- `31303` — setAllergieFromStr
- `31316` — getSdvChip
- `31317` — getCspChip
- `31318` — setSdvChip
- `31319` — setCspChip
- `31320` — setSdvFromStr
- `31321` — setCspFromStr
- `31325` — getBudget
- `31326` — setBudget
- `31331` — renderCalAnno
- `31362` — comprimeImmagine
- `31384` — uploadImmagineConcetto
- `31403` — rimuoviImmagineConcetto
- `31413` — renderConcettiPage

---

### CONCETTI EDUCATIVI — pagina gestione, riscrittura AI, upload immagini
Righe 31479-31563

- `31479` — entraSelConcetti
- `31480` — annullaSelConcetti
- `31481` — toggleConcettoSel
- `31486` — eliminaConcettiSelezionati
- `31505` — confermaEliminaConcetti
- `31520` — aiRiscriviConcetto
- `31534` — editConcetto
- `31552` — salvaConcetto
- `31563` — openNuovoConcetto
- `27519` — getAgendaPersonale

---

### DASHBOARD — agenda personale, todo, promemoria
Righe 31600-31600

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
- `31600` — renderDashboard

---

### DASHBOARD — home, scadenze/alert controlli in ritardo
Righe 31712-32043

- `31712` — renderScadenzeAlert
- `31978` — _scadGestiti  (P144)
- `31988` — _scadPota  (P144)
- `32003` — _scadMigraDaLocalStorage  (P144)
- `32026` — segnaGestito
- `32043` — archiviaPaz

---

### PAZIENTI — archiviazione/ripristino/eliminazione
Righe 32052-32127

- `32052` — ripristinaPaz
- `32060` — eliminaPaz
- `32105` — getDove
- `32109` — setDove
- `32127` — salvaCredenzialiPersistenti

---

### AUTENTICAZIONE — login/signup/recovery, refresh token, sessione Supabase
Righe 32132-32610

- `32132` — getCredenzialiPersistenti
- `32145` — cancellaCredenzialiPersistenti
- `32157` — rinnovaSessioneConRefreshToken
- `32189` — getSessioneSalvata
- `32208` — salvaSessione
- `32218` — cancellaSessione
- `32222` — eseguiLogin
- `32269` — eseguiLogout
- `32291` — mostraApp
- `32296` — verificaSessioneEAvvia
- `32329` — assicuraTokenValido
- `32358` — _garantiscoSessionePerSync
- `32370` — avviaRinnovoTokenPeriodico
- `32374` — fermaRinnovoTokenPeriodico
- `32383` — _authReset
- `32388` — _authMostra
- `32391` — mostraLogin
- `32392` — mostraRegistrazione
- `32393` — mostraRecupero
- `32394` — mostraNuovaPassword
- `32397` — eseguiRegistrazione
- `32435` — eseguiRecuperoPassword
- `32464` — eseguiNuovaPassword
- `32498` — _parseHashParams
- `32505` — _pulisciHash
- `32509` — gestisciRitornoAuth
- `32610` — renderPianoBox

---

### GENERATORE PIANI — rendering box piano, pannello scelta ricette, patch piano
Righe 32682-32783

- `32682` — apriPannelloRicette
- `32711` — chiudiPannelloRicette
- `32719` — applicaRicettaPasto
- `32755` — inizializzaP2
- `32767` — deepClone
- `30143` — applicaPatch
- `32783` — _aggiornaLabelSalvaPiano
- `24992` — getHint
- `24997` — validaInput
- `25022` — attacca
- `25029` — attaccaTutti
- `25037` — wireCatChips

---
