# Training Tracker

[🇮🇹 Italiano](README.md) · 🇬🇧 English · 📄 [MIT License](LICENSE)

A web app to log your gym workouts. Plain HTML, CSS and JavaScript: no build step, no server, no dependencies. It runs on Android and iPhone, and works offline after the first visit.

## Features
- Interface in Italian and English
- Pick the training day (the next one is suggested) and the date
- Weight and reps for every set, left/right where needed, with last session's values shown faded
- Large rest stopwatch that starts when you tick a set, with an alert at your chosen time
- Activity data per session (heart rate, kcal, steps, km) and daily goals, updated from a session only when you choose
- Warm-up checklist and notes for each session
- Settings (gear icon): language, app color, and a choice between stopwatch (counts up) and timer (counts down) for rest
- Home with a weekly summary, last workout, recent records and a weekly workout goal
- History with a filter by training day and charts (heart rate, kcal, steps, km, workouts per week)
- Progress chart and personal record for each exercise
- Workout plan editable inside the app
- JSON backup (export/import) and CSV export

The initial plan is only an example: change it in the *Plan* section.

## Android app
Besides the web version there is an Android app (same code inside a Capacitor shell) that reads kcal, steps, km and heart rate from **Health Connect**, as written by your watch's app (Mi Fitness, Zepp, Garmin Connect, Samsung Health, etc.). In the *Activity* card, *Read from watch* fills the fields; then *Save to plan* uses them as the goal. In the Plan tab you can create and delete training days. Requires Android 8 or later; on Android 13 and earlier install *Health Connect* from the Play Store. Download the APK from *Releases* (tag `latest`); it is built by GitHub Actions. To rebuild locally: `npm ci && npm run sync`, then `./gradlew assembleDebug` in `android/`.

## Publishing
You need an https address, for example GitHub Pages (Settings → Pages → branch `main`, folder `/`). On the free GitHub plan, Pages requires a public repository.

## Install on your phone
- **Android (Chrome):** ⋮ menu → *Add to Home screen*
- **iPhone (Safari):** Share → *Add to Home Screen*

## Data and privacy
It stays in `localStorage`, on your device only: no account, server, ads or usage analytics. Clearing the browser data deletes it, so make a backup now and then. *Settings → Delete all data* erases everything at once.
- [Privacy policy](privacypolicy.html) · [GDPR, Data Act, CRA compliance (IT)](docs/COMPLIANCE.md) · [Report a vulnerability](SECURITY.md)
- The Android app reads only 5 data types from Health Connect (steps, distance, active calories, heart rate, workouts), writes nothing and makes no cloud backup.
- In Athletes, only import another person's data with their explicit consent.
- This is not a medical device.

## Limitations
Smartwatch data is entered by hand: a web app cannot read it from the watch apps. If your watch broadcasts heart rate over standard Bluetooth, you can use *Live HR* in Chrome on Android. 
With the screen off or the app in the background the time stays correct, but the sound alert may not play. Vibration is not available on iPhone.

## License

[MIT](LICENSE)
