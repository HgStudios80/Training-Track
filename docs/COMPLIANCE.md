# Conformità: privacy e sicurezza

Valutazione aggiornata al 22 dicembre 2026. Non è una consulenza legale: se l'app viene venduta, monetizzata o usata da professionisti con i dati dei clienti, conviene farla rivedere da un esperto.

## Come funziona l'app (rilevante per le norme)
- Tutti i dati restano sul dispositivo dell'utente (`localStorage`). Nessun server, account, analytics, pubblicità o SDK di terze parti.
- Gli sviluppatori non ricevono né possono vedere alcun dato.
- Dati sanitari trattati: frequenza cardiaca (art. 9 GDPR), più calorie, passi, distanza e allenamenti.
- App Android: lettura da Health Connect su richiesta dell'utente; app Android e versione web: sensore cardio Bluetooth opzionale (FC live), con stima di zone e kcal da età, peso e sesso facoltativi inseriti dall'utente.
- Sezione Atleti: importazione dei dati di un'altra persona da un suo file.

## Norme considerate

| Norma | Si applica? | Cosa è stato fatto |
|---|---|---|
| **GDPR** (Reg. UE 2016/679) | L'uso personale rientra nell'esenzione domestica e lo sviluppatore non tratta dati. Chi usa la sezione Atleti per lavoro (es. personal trainer) è titolare del trattamento. | Privacy by design e by default (art. 25): dati solo locali, minimizzazione dei permessi Health Connect da 49 a 5, nessun backup cloud. Informativa completa (art. 13) in IT/EN. Diritti: accesso, rettifica, portabilità (JSON/CSV), cancellazione singola e totale ("Elimina tutti i dati"). Conferma del consenso esplicito (art. 9) chiesta per ogni persona prima di importarne i dati, con la data salvata. Base giuridica indicata nell'informativa. [Procedura data breach](DATA-BREACH.md) (artt. 33-34). |
| **Data Act** (Reg. UE 2023/2854) | Di fatto no: riguarda prodotti connessi (es. l'orologio) e i servizi correlati del produttore. L'app non è né l'uno né l'altro. | La portabilità dei dati è comunque garantita (esportazione JSON/CSV in formato aperto). |
| **Cyber Resilience Act** (Reg. UE 2024/2847) | No finché l'app è software open source non monetizzato. Diventa applicabile se viene messa sul mercato in un'attività commerciale (vendita, abbonamenti, pubblicità). | Già impostate le buone pratiche richieste: canale di segnalazione delle vulnerabilità (`SECURITY.md`), aggiornamenti di sicurezza, nessuna superficie d'attacco remota, dipendenze monitorate (Dependabot, `npm audit`), azioni CI fissate per SHA, checksum SHA-256 dell'APK. |
| **NIS2** (Dir. UE 2022/2555, D.Lgs. 138/2024) | No: riguarda organizzazioni di settori essenziali/importanti, non un'app personale. | — |
| **ePrivacy / cookie** (art. 122 Codice privacy) | Sì per la versione web, ma `localStorage` è usato solo per far funzionare l'app (strettamente necessario): nessun banner richiesto. | Nessun cookie o tracciamento. |
| **Regolamento dispositivi medici** (Reg. UE 2017/745) | No, purché l'app non faccia diagnosi o promesse mediche. | Avviso "non è un dispositivo medico" nell'app e nell'informativa. |
| **Policy Google Play / Health Connect** | Sì se l'app viene pubblicata sul Play Store. | Solo i permessi necessari, informativa visibile da Health Connect, avviso prima della prima lettura, nessun uso dei dati oltre la funzione principale. |

## Documenti
- [Informativa privacy](../privacypolicy.html) e [termini d'uso](../terms.html), IT/EN, raggiungibili da Impostazioni.
- [Licenze open source](../licenses.html) dei componenti inclusi nell'APK. La build si ferma se una dipendenza npm diretta non è elencata.
- [Procedura data breach](DATA-BREACH.md).
- **Marketing**: nessuna comunicazione commerciale, quindi nessun consenso da raccogliere.
- **Accordi sul trattamento (art. 28)**: nessun fornitore tratta per conto del progetto i dati inseriti nell'app, quindi nessun accordo necessario per quelli. Le email ricevute passano da Gmail: con un uso commerciale va valutato un account Google Workspace, che prevede un accordo sul trattamento.

## Misure tecniche
- Content Security Policy: nessuna connessione o risorsa da domini esterni.
- Android: 44 permessi Health Connect non usati rimossi dal manifest (controllo automatico in CI), Bluetooth dichiarato `neverForLocation` e posizione limitata ad Android ≤ 11 dove il sistema la impone (controllo in CI), informativa prima del primo collegamento al sensore, backup cloud disattivato, FileProvider limitato alla cache, debug WebView disattivato, file esportati cancellati al riavvio.
- Validazione e limite di 20 MB sui file importati; protezione da CSV injection; escaping HTML dei dati mostrati.
- CI con permessi minimi: solo il job di rilascio può scrivere nel repo.

## Da fare se l'app viene pubblicata sul Play Store
1. Compilare la sezione *Data safety* (nessun dato raccolto né condiviso; dati sanitari trattati solo sul dispositivo).
2. Compilare la dichiarazione *Health apps* / Health Connect indicando i 5 tipi di dati e il motivo.
3. Inserire l'URL pubblico dell'informativa (es. `https://<utente>.github.io/Training-Track/privacypolicy.html`).
4. Firmare l'APK con una chiave di rilascio (segreti `ANDROID_KEYSTORE_*`): le build di debug non vanno distribuite.

## Da rivalutare se
- si aggiunge un server, sincronizzazione cloud, account o analytics (servirebbero base giuridica, DPA con i fornitori, eventualmente DPIA);
- l'app diventa a pagamento o con pubblicità (si applica il Cyber Resilience Act);
- si aggiungono funzioni che interpretano i dati in senso medico.
