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
- Storico con filtro per giorno di allenamento e grafici (frequenza, kcal, passi, km, allenamenti per settimana)
- Grafico dei progressi e record per esercizio
- Scheda modificabile dall'app
- Backup JSON (esporta/importa) ed esportazione CSV

La scheda iniziale è solo un esempio: modificala dalla sezione Scheda.

## App Android
Oltre alla versione web c'è un'app Android (stesso codice, dentro un guscio Capacitor) che legge da **Health Connect** kcal, passi, km e frequenza cardiaca scritti dall'app del tuo orologio (Mi Fitness, Zepp, Garmin Connect, Samsung Health, ecc.). Nella card *Attività* il tasto *Leggi dall'orologio* compila i campi; poi *Salva nella scheda* li usa come obiettivo. Nella Scheda puoi creare ed eliminare i giorni di allenamento. Serve Android 8 o superiore; su Android 13 e precedenti installa *Health Connect* dal Play Store. L'APK si scarica dalla sezione *Releases* (tag `latest`) e si compila con GitHub Actions; per ricompilarlo in locale: `npm ci && npm run sync` e poi `./gradlew assembleDebug` in `android/`.

## Pubblicazione
Serve un indirizzo https, per esempio GitHub Pages (Settings → Pages → branch `main`, cartella `/`). Con il piano GitHub gratuito Pages richiede un repo pubblico.

## Installazione sul telefono
- **Android (Chrome):** menu ⋮ → *Aggiungi a schermata Home*
- **iPhone (Safari):** Condividi → *Aggiungi alla schermata Home*

## Dati e privacy
Restano in `localStorage`, solo sul dispositivo: niente account, server, pubblicità o statistiche d'uso. Cancellando i dati del browser si perdono: fai un backup ogni tanto. Da *Impostazioni → Elimina tutti i dati* cancelli tutto in un colpo.
- [Informativa privacy](privacypolicy.html) · [Conformità GDPR, Data Act, CRA](docs/COMPLIANCE.md) · [Segnalare una vulnerabilità](SECURITY.md)
- L'app Android legge da Health Connect solo 5 tipi di dati (passi, distanza, calorie attive, frequenza cardiaca, allenamenti), non scrive nulla e non fa backup sul cloud.
- Nella sezione Atleti importa i dati di un'altra persona solo con il suo consenso esplicito.
- Non è un dispositivo medico.

## Limiti
I dati dell'orologio si inseriscono a mano: una web app non può leggerli dalle app dell'orologio. Se l'orologio trasmette la frequenza cardiaca via Bluetooth in modo standard, su Chrome per Android puoi usare *FC live*. 
A schermo spento o con l'app in secondo piano il tempo resta corretto, ma l'avviso sonoro può non suonare. Su iPhone la vibrazione non è disponibile.

## Licenza

[MIT](LICENSE)
