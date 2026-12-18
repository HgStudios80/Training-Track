# Attività, obiettivi, cronometro grande, storico con filtro e grafici

Approvato dall'utente il 2026-12-18 (design proposto in chat).

## Intento
L'utente vuole affiancare ai pesi i dati dell'orologio smart (frequenza cardiaca, kcal, passi, km), un obiettivo per giorno di allenamento, un cronometro più leggibile e uno storico filtrabile con grafici.

## Obiettivi
- Card "Attività" nella seduta: FC media, FC max, kcal, passi, km (inserimento manuale).
- Obiettivi facoltativi per giorno nella Scheda: kcal, passi, km. Nella seduta si mostra il confronto con l'obiettivo.
- Tasto "Salva nella scheda": copia i valori di oggi come nuovo obiettivo del giorno, solo su azione esplicita.
- Cronometro con numero circa 64px, barra più alta, pulsanti più grandi.
- Storico: filtro Tutti / giorno di allenamento; grafici che seguono il filtro (FC media, kcal, passi/km nel tempo; allenamenti per settimana).
- Bluetooth heart rate in diretta come extra, solo se supportato (Web Bluetooth, Chrome Android).

## Non-obiettivi
- Nessuna lettura automatica da Health Connect o dalle app dell'orologio (impossibile da una web app).
- Nessuna libreria esterna, nessun server.
- Nessun cambiamento automatico della scheda.

## Vincoli
- Singolo `index.html`, dati in localStorage, formato v1 retrocompatibile (backup vecchi importabili).
- `clean()` deve validare i nuovi campi; export CSV esteso.
- Italiano e inglese; tema scuro blu; app agnostica (niente riferimenti all'autore).
- Incrementare la cache in `sw.js`.

## Approcci
1. Estendere la struttura esistente con campi opzionali (scelto): nessuna migrazione, backup compatibili.
2. Nuova versione dati v2 con migrazione: più pulito ma rompe i backup vecchi senza beneficio.
3. Tab "Attività" separata: più schermate, meno immediato durante l'allenamento.

## Dati
- Seduta: `act:{hrAvg,hrMax,kcal,steps,km}` stringhe numeriche opzionali.
- Giorno: `goal:{kcal,steps,km}` opzionali.

## Lasciato al builder
Dettagli grafici SVG (scale, colori coerenti col tema), testi EN, posizione esatta della card.
