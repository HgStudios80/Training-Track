# Training Tracker

🇮🇹 Italiano · [🇬🇧 English](README.en.md) · 📄 [Licenza MIT](LICENSE)

App web per registrare gli allenamenti in palestra. HTML, CSS e JavaScript puri, senza build, senza server e senza dipendenze. Funziona su Android e iPhone, anche offline dopo la prima apertura.

## Funzioni
- Interfaccia in italiano e inglese
- Scelta del giorno di allenamento (propone il successivo) e della data
- Pesi e ripetizioni per ogni serie, separati sx/dx dove serve, con i valori dell'ultima volta in trasparenza
- Cronometro di recupero grande, che parte spuntando una serie, con avviso al tempo scelto
- Dati di attività per seduta (frequenza cardiaca, kcal, passi, km) e obiettivi per giorno, che aggiorni dalla seduta solo quando lo decidi
- Riscaldamento con caselle da spuntare e note per seduta
- Impostazioni (icona ingranaggio): lingua, colore dell'app e scelta tra cronometro (conta in avanti) e timer (conta alla rovescia) per la pausa
- Home con riepilogo della settimana, ultimo allenamento, record recenti e obiettivo di allenamenti a settimana
- Dal riquadro "Questa settimana" si tocca un giorno per modificare o rimuovere l'allenamento
- Calendario nello Storico: i giorni di allenamento sono evidenziati nel colore scelto, con il nome dell'allenamento
- Storico con filtro per giorno di allenamento e grafici (frequenza, kcal, passi, km, allenamenti per settimana)
- Grafico dei progressi e record per esercizio
- Scheda modificabile dall'app, con note per esercizio
- Sezione Atleti per il personal trainer: vede gli allenamenti di un atleta e gli prepara una nuova scheda
- Importazione di una nuova scheda senza toccare lo storico
- Backup JSON (esporta/importa) ed esportazione CSV
- Frequenza cardiaca in diretta da un sensore Bluetooth (fascia toracica, fascia da braccio o orologio che trasmette il battito), con zone e kcal stimate

La scheda iniziale è solo un esempio: modificala dalla sezione Scheda.

## Schede dal trainer all'atleta
1. **Trainer:** *Atleti* → *Nuovo atleta* (o *Importa backup*) → *Scheda* → crea la scheda partendo da quella attuale dell'atleta, dalla propria o da zero.
2. **Trainer:** *Invia all'atleta* crea un file `training-plan-….json` da mandare per esempio via chat o email. Contiene solo la scheda.
3. **Atleta:** *Scheda* → *Importa una nuova scheda*. Cambia solo la scheda: gli allenamenti già registrati restano tutti.

Gli esercizi con lo stesso nome vengono collegati a quelli già registrati, così "ultima volta" e grafici continuano; quelli con un nome diverso partono da zero. I giorni tolti dalla scheda restano visibili e modificabili nello Storico. Trainer e atleta devono avere entrambi la versione 1.3.0 o successiva.

## App Android
Oltre alla versione web c'è un'app Android (stesso codice, dentro un guscio Capacitor) che legge da **Health Connect** kcal, passi, km e frequenza cardiaca scritti dall'app del tuo orologio (Mi Fitness, Zepp, Garmin Connect, Samsung Health, ecc.). Nella card *Attività* il tasto *Leggi dall'orologio* compila i campi; poi *Salva nella scheda* li usa come obiettivo. Nella Scheda puoi creare ed eliminare i giorni di allenamento. Serve Android 8 o superiore; su Android 13 e precedenti installa *Health Connect* dal Play Store. L'APK si scarica dalla sezione *Releases* (tag `latest`) e si compila con GitHub Actions; per ricompilarlo in locale: `npm ci && npm run sync` e poi `./gradlew assembleDebug` in `android/`.

## Pubblicazione
Serve un indirizzo https, per esempio GitHub Pages (Settings → Pages → branch `main`, cartella `/`). Con il piano GitHub gratuito Pages richiede un repo pubblico.

## Installazione sul telefono
- **Android (Chrome):** menu ⋮ → *Aggiungi a schermata Home*
- **iPhone (Safari):** Condividi → *Aggiungi alla schermata Home*

## Dati e privacy
Restano in `localStorage`, solo sul dispositivo: niente account, server, pubblicità o statistiche d'uso. Cancellando i dati del browser si perdono: fai un backup ogni tanto. Da *Impostazioni → Elimina tutti i dati* cancelli tutto in un colpo.
- [Informativa privacy](privacypolicy.html) · [Termini d'uso](terms.html) · [Procedura data breach](docs/DATA-BREACH.md) · [Conformità GDPR, Data Act, CRA](docs/COMPLIANCE.md) · [Segnalare una vulnerabilità](SECURITY.md)
- L'app Android legge da Health Connect solo 5 tipi di dati (passi, distanza, calorie attive, frequenza cardiaca, allenamenti), non scrive nulla e non fa backup sul cloud.
- Il permesso Bluetooth è dichiarato *neverForLocation*: da Android 12 l'app non chiede la posizione.
- Nella sezione Atleti importa i dati di un'altra persona solo con il suo consenso esplicito.
- Non è un dispositivo medico.

## Sensore cardio Bluetooth (FC live)
Nella card *Attività*, *Collega sensore cardio* si collega a qualsiasi sensore che usa il protocollo Bluetooth standard per la frequenza cardiaca: Polar Verity Sense / H10 / H9, Garmin HRM, Wahoo TICKR, Coospo, Magene e gli orologi con la funzione *trasmetti frequenza cardiaca*. Le smart band senza questa funzione (Garmin CIRQA, molte Xiaomi) non vanno: per loro usa Health Connect, a fine allenamento.
- Funziona nell'app Android (anche su Android 13 e precedenti) e nella versione web su Chrome per Android/PC. Non su iPhone: Safari non supporta il Bluetooth nel browser.
- Il battito resta visibile sopra il cronometro, colorato per zona, con media, massimo e kcal stimate; ogni 15 secondi e allo scollegamento media, massimo e kcal vengono salvati nell'allenamento.
- Se il segnale cade, l'app prova a ricollegarsi da sola per circa un minuto. L'ultimo sensore viene ricordato e la volta dopo si collega senza ricerca (*Impostazioni → Dimentica* per cancellarlo).
- Zone e kcal richiedono età, peso e sesso in *Impostazioni* (FC max opzionale; altrimenti 208 − 0,7 × età). Le kcal usano la formula di Keytel (2005) e sono una stima: se l'orologio scrive già le kcal, quelle hanno la precedenza.
- Tieni l'app aperta durante l'allenamento: lo schermo resta acceso mentre il sensore è collegato.

## Limiti
Senza app Android, i dati dell'orologio (passi, km, kcal) si inseriscono a mano: una web app non può leggerli dalle app dell'orologio.
A schermo spento o con l'app in secondo piano il tempo resta corretto, ma l'avviso sonoro può non suonare. Su iPhone la vibrazione non è disponibile.

## Licenza

[MIT](LICENSE) · [Licenze dei componenti di terzi](licenses.html)
