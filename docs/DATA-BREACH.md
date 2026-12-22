# Procedura in caso di violazione dei dati (data breach)

Aggiornata al 22 dicembre 2026. English summary at the end. Non è una consulenza legale.

Una violazione è qualsiasi evento che porta a perdita, modifica, divulgazione o accesso non autorizzato a dati personali.

## Che cosa può succedere
L'app non ha server: HgStudios80 non conserva dati degli utenti e non può avere una fuga da un proprio archivio. Restano questi casi:

| Caso | Esempio | Chi agisce |
|---|---|---|
| Falla nell'app | Un file importato riesce a leggere o modificare i dati | HgStudios80 |
| Distribuzione compromessa | Account GitHub, sito Pages, APK o chiave di firma nelle mani di altri | HgStudios80 |
| Dati personali finiti nel progetto | Un backup allegato a una Issue pubblica | HgStudios80 (titolare) |
| Dispositivo o file del trainer | Telefono perso, backup di un atleta mandato alla persona sbagliata | Il trainer (titolare) |

## Che cosa fa HgStudios80
1. **Annota subito** data e ora in cui ne è venuto a conoscenza: da qui decorrono i termini.
2. **Contiene il problema**: ritira la release, sospende Pages se serve, revoca token e segreti, rimuove gli allegati con dati personali. Se la chiave di firma è compromessa, non la usa più.
3. **Valuta** quali dati, quante persone e quale rischio per loro. I dati sulla salute alzano il rischio.
4. **Notifica al Garante entro 72 ore** se è titolare dei dati coinvolti, salvo che un rischio per le persone sia improbabile (art. 33 GDPR). Se le informazioni sono incomplete, invia intanto quelle che ha. Oltre le 72 ore spiega il ritardo. Servizio online: <https://servizi.gpdp.it/databreach/s/>.
5. **Avvisa le persone** senza ritardo se il rischio è elevato (art. 34). Non avendo i recapiti degli utenti, usa un avviso pubblico: GitHub Security Advisory, note di rilascio e README.
6. **Corregge**, pubblica la nuova versione e indica agli utenti che cosa fare.
7. **Registra** ogni violazione, anche se non notificata (art. 33, par. 5).

Se HgStudios80 non è titolare dei dati coinvolti (per esempio una falla che espone dati presenti solo sui dispositivi), pubblica comunque l'avviso del punto 5, così che i trainer possano fare le proprie valutazioni.

## Che cosa fa il trainer
Chi usa la sezione Atleti per lavoro è titolare dei dati degli atleti: valuta il rischio, notifica al proprio Garante entro 72 ore se necessario, avvisa gli atleti se il rischio è elevato e tiene il proprio registro. Prevenzione: blocco schermo, telefono aggiornato, backup inviati solo su canali sicuri, eliminazione degli atleti non più seguiti.

## Registro delle violazioni
Va tenuto **in privato**, non in questo repository pubblico. Campi: data e ora della scoperta · che cosa è successo · dati e persone coinvolte · conseguenze · misure prese · notifica al Garante (sì/no, data, motivo) · comunicazione alle persone (sì/no, data).

## Da rivedere se cambia la legge
La proposta europea "Digital Omnibus" porterebbe il termine a 96 ore e limiterebbe la notifica ai rischi elevati. A dicembre 2026 non è in vigore: valgono le 72 ore.

---

## English summary
The app has no server, so HgStudios80 holds no user data. If a flaw, a compromised release or personal data posted in the project causes a breach, HgStudios80 records when it became aware, contains it, assesses the risk, notifies the Italian data protection authority within 72 hours where it is the controller and a risk is not unlikely (Art. 33 GDPR), warns people through a public GitHub Security Advisory, fixes it and records it privately. Trainers using Athletes professionally are controllers of their athletes' data and must do the same for their own devices and files. To report a vulnerability see [SECURITY.md](../SECURITY.md).
