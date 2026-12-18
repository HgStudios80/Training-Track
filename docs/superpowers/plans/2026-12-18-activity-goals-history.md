# Attività, obiettivi, storico con grafici Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aggiungere dati di attività per seduta, obiettivi per giorno, cronometro grande, e uno storico con filtro per giorno e grafici.

**Architecture:** Tutto resta in `index.html` (vanilla JS, SVG a mano, localStorage). I nuovi dati sono campi opzionali nel formato v1: `session.act` e `day.goal`. `clean()` li valida, quindi i backup vecchi restano importabili.

**Tech Stack:** HTML/CSS/JS senza dipendenze. Verifica con Playwright (Chromium headless) su un server locale `python3 -m http.server`.

**Spec:** `docs/superpowers/specs/2026-12-18-activity-goals-history-design.md`

## Global Constraints

- Singolo `index.html`, nessuna libreria esterna, nessun server.
- Formato dati `v:1` invariato; un backup creato prima di queste modifiche deve importarsi senza errori.
- Testi sempre con `L(it,en)` o con la mappa `EN` esistente: app bilingue IT/EN.
- Tema scuro blu (`--red:#1f6feb`), nessun riferimento all'autore.
- Incrementare `C` in `sw.js` da `training-v5` a `training-v6`.
- Nessuna modifica automatica della scheda: l'obiettivo cambia solo con "Salva nella scheda".

## Review Focus

- Campi attività vuoti o con virgola decimale ("5,2") → salvati come 5.2, mai NaN.
- Valori negativi o testo ("abc") nei campi attività → scartati da `clean()`.
- Seduta senza pesi ma con solo attività → conta come allenamento (`used()`), appare nello storico.
- Filtro su un giorno senza sedute → messaggio vuoto, nessun grafico rotto.
- Grafici con 0 o 1 sola seduta → nessun errore, un punto singolo disegnato.
- Backup vecchio senza `act`/`goal` → import ok.

---

### Task 1: Cronometro grande

**Files:**
- Modify: `index.html` (CSS `#clock`, `#bar`, `.pre button`, `#go`, `#rst`, `body` padding-bottom)

**Interfaces:**
- Produces: nulla usato da altri task; solo CSS.

- [ ] **Step 1:** Portare `#clock` a `font-size:64px`, `#go`/`#rst` a `min-height:56px`, `.pre button` a `min-height:44px`, e aumentare `body` padding-bottom da `170px` a `250px` per non coprire i contenuti.
- [ ] **Step 2:** Avviare `python3 -m http.server 8000` e con Playwright (viewport 390×800) verificare: `#clock` ha `font-size` 64px, la barra `#bar` non supera 230px di altezza, l'ultimo campo "Note della seduta" è raggiungibile scrollando.
- [ ] **Step 3: Commit** `git add index.html && git commit -m "Bigger timer"`

### Task 2: Attività e obiettivi

**Files:**
- Modify: `index.html`

**Interfaces:**
- Produces:
  - `clean()` accetta `session.act = {hrAvg,hrMax,kcal,steps,km}` (stringhe, max 8 caratteri, normalizzate: virgola→punto, valori non numerici o negativi → `""`) e `day.goal = {kcal,steps,km}` (stesso trattamento).
  - `const ACT=["hrAvg","hrMax","kcal","steps","km"]`
  - `used(s)` conta anche `s.act` con almeno un campo non vuoto.
  - `renderActivity()` disegna la card "Attività" in `#v-train`.
  - `numStr(v: any): string` → stringa numerica pulita o `""`.

- [ ] **Step 1: Test (Playwright, `page.evaluate`)**: `numStr("5,2")==="5.2"`, `numStr("abc")===""`, `numStr("-3")===""`. Importare un JSON v1 senza `act`/`goal` → nessun errore, `db.sessions[0].act` equivale a oggetto vuoto normalizzato. Atteso: falliscono (funzione assente).
- [ ] **Step 2:** Implementare `numStr` accanto a `num`, estendere `clean()` (sessioni: `act`; giorni: `goal`) e `used()`.
- [ ] **Step 3:** In `#v-train`, tra `#exs` e `#note`, aggiungere `<div id="act"></div>`. `renderActivity()` (chiamata da `renderTrain`) mostra una card "Attività" con 5 input `inputmode="decimal"` (FC media bpm, FC max bpm, kcal, passi, km). Se `day().goal` ha un valore, mostrare sotto l'input `obiettivo N`, e classe `done` sulla card quando kcal/passi/km raggiungono l'obiettivo. `oninput` scrive in `session().act`, poi `save()`.
- [ ] **Step 4:** Nella card, tasto "Salva nella scheda" (`#savegoal`): con `confirm()` copia `kcal`, `steps`, `km` non vuoti di oggi in `day().goal` e chiama `save()`. Nessun'altra scrittura automatica.
- [ ] **Step 5:** In `renderPlan`, per ogni giorno, aggiungere tre input obiettivo (kcal, passi, km) con `data-f="goal-kcal"` ecc., gestiti in `$("plan").onchange` e validati con `numStr`.
- [ ] **Step 6:** Estendere l'export CSV con colonne `hr_avg,hr_max,kcal,steps,km` (una riga per seduta con tutte le attività, colonne esercizio vuote) e la mappa `EN` con le nuove etichette.
- [ ] **Step 7:** Rieseguire i test dello Step 1 più: digitare "5,2" in km, ricaricare la pagina → il campo mostra `5.2`; digitare solo kcal in una seduta senza pesi → compare nello storico; "Salva nella scheda" cambia `goal` solo dopo conferma. Atteso: tutti passano.
- [ ] **Step 8: Commit** `git commit -am "Activity data and per-day goals"`

### Task 3: Storico con filtro e grafici

**Files:**
- Modify: `index.html` (`renderHist`, CSS)

**Interfaces:**
- Consumes: `session.act`, `sorted()` dal Task 2.
- Produces:
  - `let histDay="all"` (id giorno o `"all"`).
  - `histList(): Session[]` → `sorted()` filtrata per `histDay`.
  - `lineChart(pts: {d:string,v:number}[], label: string, unit: string): string` → SVG come in `draw()`, ritorna `""` se `pts` è vuoto, un solo cerchio se `pts.length===1`.
  - `weekCounts(list): {w:string,n:number}[]` → sedute per settimana (lunedì, ultime 8 settimane), settimane vuote incluse.

- [ ] **Step 1: Test (Playwright)** con 6 sedute finte su due giorni (A,B) iniettate in localStorage, alcune con `act`: filtro "Giorno A" mostra solo le sedute A; `weekCounts` ritorna 8 elementi la cui somma è il numero di sedute nelle ultime 8 settimane; `lineChart([],"x","y")===""`; `lineChart` con un punto non contiene `NaN`. Atteso: falliscono.
- [ ] **Step 2:** Implementare `histList`, `weekCounts`, `lineChart` (riusare scala e stile di `draw()`).
- [ ] **Step 3:** In `renderHist`, sopra la lista: riga di bottoni filtro (`Tutti` + un bottone per giorno, `aria-pressed`), contatori sul filtro attivo, poi i grafici in card: FC media, kcal, passi, km nel tempo (solo se ci sono dati) e barre "allenamenti per settimana". Il click sul filtro aggiorna `histDay` e ridisegna. Con filtro senza sedute: messaggio "Nessun allenamento per questo giorno."
- [ ] **Step 4:** Mostrare nel riepilogo di ogni seduta una riga con i valori `act` presenti ("FC 128/155 · 320 kcal · 6500 passi · 4.2 km").
- [ ] **Step 5:** Rieseguire i test dello Step 1 più: nessun errore in console con 0 sedute e con 1 seduta. Atteso: tutti passano.
- [ ] **Step 6: Commit** `git commit -am "History day filter and charts"`

### Task 4: FC Bluetooth, README, cache, verifica finale

**Files:**
- Modify: `index.html`, `sw.js`, `README.md`, `README.en.md`

**Interfaces:**
- Consumes: input `hrAvg`/`hrMax` della card Attività (Task 2).

- [ ] **Step 1:** Se `navigator.bluetooth` esiste, mostrare nella card Attività il tasto "FC live (Bluetooth)": `requestDevice({filters:[{services:["heart_rate"]}]})`, sottoscrizione a `heart_rate_measurement`, mostra bpm in tempo reale, calcola media e massimo e li scrive in `hrAvg`/`hrMax` alla pressione di "Ferma". Se non supportato o errore, il tasto è nascosto o mostra un avviso `L("Orologio non compatibile: inserisci i valori a mano.","Watch not compatible: enter values manually.")`. L'inserimento manuale resta sempre disponibile.
- [ ] **Step 2:** Impostare `C="training-v6"` in `sw.js`.
- [ ] **Step 3:** Aggiornare entrambi i README con le nuove funzioni e la nota che i dati dell'orologio si inseriscono a mano (Bluetooth solo se l'orologio trasmette la frequenza).
- [ ] **Step 4:** Verifica end-to-end con Playwright (390×800, IT e EN): compilare una seduta con pesi e attività, salvare l'obiettivo, esportare backup, reimportarlo, controllare storico e grafici, controllare nessun errore in console e nessuno scroll orizzontale. Importare anche un backup preso da `git show HEAD~2:index.html`-era (formato senza `act`/`goal`). Atteso: tutto ok.
- [ ] **Step 5: Commit** `git commit -am "Bluetooth heart rate, docs, cache bump"`

---

## Self-Review

- Spec coperta: card attività (T2), obiettivi per giorno (T2), salva nella scheda esplicito (T2), cronometro (T1), filtro e grafici (T3), Bluetooth extra (T4), cache e README (T4).
- Nomi coerenti: `act`, `goal`, `numStr`, `histDay`, `lineChart`, `weekCounts`.
