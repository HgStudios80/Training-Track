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
- In the "This week" card, tap a day to edit or remove its workout
- Calendar in History: workout days are highlighted in your chosen color, with the workout name
- History with a filter by training day and charts (heart rate, kcal, steps, km, workouts per week)
- Progress chart and personal record for each exercise
- Workout plan editable inside the app, with notes for each exercise
- Athletes section for personal trainers: see an athlete's workouts and prepare a new plan for them
- Import a new plan without touching the history
- JSON backup (export/import) and CSV export
- Live heart rate from a Bluetooth sensor (chest strap, arm band or a watch that broadcasts HR), with zones and estimated kcal

The initial plan is only an example: change it in the *Plan* section.

## Plans from trainer to athlete
1. **Trainer:** *Athletes* → *New athlete* (or *Import backup*) → *Plan* → create the plan from the athlete's current one, from your own, or from scratch.
2. **Trainer:** *Send to athlete* creates a `training-plan-….json` file to send, for example by chat or email. It contains the plan only.
3. **Athlete:** *Plan* → *Import a new plan*. Only the plan changes: all logged workouts stay.

Exercises with the same name are linked to those already logged, so "last time" and charts carry on; those with a different name start from zero. Days removed from the plan can still be viewed and edited in History. Trainer and athlete both need version 1.3.0 or later.

## Android app
Besides the web version there is an Android app (same code inside a Capacitor shell) that reads kcal, steps, km and heart rate from **Health Connect**, as written by your watch's app (Mi Fitness, Zepp, Garmin Connect, Samsung Health, etc.). In the *Activity* card, *Read from watch* fills the fields; then *Save to plan* uses them as the goal. In the Plan tab you can create and delete training days. Requires Android 8 or later; on Android 13 and earlier install *Health Connect* from the Play Store. Download the APK from *Releases* (tag `latest`); it is built by GitHub Actions. To rebuild locally: `npm ci && npm run sync`, then `./gradlew assembleDebug` in `android/`.

## Publishing
You need an https address, for example GitHub Pages (Settings → Pages → branch `main`, folder `/`). On the free GitHub plan, Pages requires a public repository.

## Install on your phone
- **Android (Chrome):** ⋮ menu → *Add to Home screen*
- **iPhone (Safari):** Share → *Add to Home Screen*

## Data and privacy
It stays in `localStorage`, on your device only: no account, server, ads or usage analytics. Clearing the browser data deletes it, so make a backup now and then. *Settings → Delete all data* erases everything at once.
- [Privacy policy](privacypolicy.html) · [Terms of use](terms.html) · [Data breach procedure](docs/DATA-BREACH.md) · [GDPR, Data Act, CRA compliance (IT)](docs/COMPLIANCE.md) · [Report a vulnerability](SECURITY.md)
- The Android app reads only 5 data types from Health Connect (steps, distance, active calories, heart rate, workouts), writes nothing and makes no cloud backup.
- The Bluetooth permission is declared *neverForLocation*: from Android 12 the app does not ask for location.
- In Athletes, only import another person's data with their explicit consent.
- This is not a medical device.

## Bluetooth heart-rate sensor (live HR)
In the *Activity* card, *Connect heart-rate sensor* pairs with any sensor using the standard Bluetooth heart-rate protocol: Polar Verity Sense / H10 / H9, Garmin HRM, Wahoo TICKR, Coospo, Magene and watches with a *broadcast heart rate* feature. Smart bands without that feature (Garmin CIRQA, many Xiaomi bands) won't work: use Health Connect for them, after the workout.
- Works in the Android app (including Android 13 and earlier) and in the web version on Chrome for Android/desktop. Not on iPhone: Safari has no Bluetooth support in the browser.
- Your heart rate stays visible above the timer, coloured by zone, with average, max and estimated kcal; every 15 seconds and on disconnect, average, max and kcal are saved in the workout.
- If the signal drops, the app retries on its own for about a minute. The last sensor is remembered and reconnects next time without scanning (*Settings → Forget* to clear it).
- Zones and kcal need age, weight and sex in *Settings* (max HR optional; otherwise 208 − 0.7 × age). Calories use the Keytel (2005) formula and are an estimate: kcal written by your watch take precedence.
- Keep the app open while training: the screen stays on while the sensor is connected.

## Limitations
Without the Android app, watch data (steps, km, kcal) is entered by hand: a web app cannot read it from the watch apps.
With the screen off or the app in the background the time stays correct, but the sound alert may not play. Vibration is not available on iPhone.

## License

[MIT](LICENSE) · [Third-party licences](licenses.html)
