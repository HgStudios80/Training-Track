# Security policy

🇬🇧 English · 🇮🇹 [Italiano](#italiano)

## Supported versions
Only the latest version (the `main` branch, the web app and the `latest` APK release) receives security fixes.

## Reporting a vulnerability
Please **do not open a public issue**. Use GitHub's private reporting instead:
**Security → Report a vulnerability** on this repository.

Include what is affected, how to reproduce it and the possible impact. You will get an acknowledgement within 7 days. Confirmed issues are fixed as soon as possible and disclosed in a GitHub Security Advisory once a fix is available, crediting the reporter if they wish.

## Scope and design
- The app stores data only on the user's device (browser `localStorage` / Android WebView). It has no server, account, analytics or third-party trackers.
- A Content Security Policy blocks connections and resources from external domains.
- The Android app requests only five Health Connect read permissions (steps, distance, active calories, heart rate, exercise) and writes nothing.
- Android cloud backup of app data is disabled; exported files are written to the app cache and removed on the next launch.
- Dependencies are monitored by Dependabot and `npm audit` in CI; GitHub Actions are pinned to commit SHAs.

---

## Italiano

**Versioni supportate:** solo l'ultima versione (branch `main`, web app e APK `latest`).

**Segnalare una vulnerabilità:** non aprire una issue pubblica. Usa **Security → Report a vulnerability** in questo repository. Riceverai una risposta entro 7 giorni; le vulnerabilità confermate vengono corrette il prima possibile e pubblicate in un Security Advisory quando la correzione è disponibile.
