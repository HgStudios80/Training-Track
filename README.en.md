# Training Tracker

[🇮🇹 Italiano](README.md) · 🇬🇧 English · 📄 [MIT License](LICENSE)

A web app to log your gym workouts. Plain HTML, CSS and JavaScript: no build step, no server, no dependencies. It runs on Android and iPhone, and works offline after the first visit.

## Features
- Interface in Italian and English
- Pick the training day (the next one is suggested) and the date
- Weight and reps for every set, left/right where needed, with last session's values shown faded
- Rest stopwatch that starts when you tick a set, with an alert at your chosen time
- Warm-up checklist and notes for each session
- History, progress chart and personal record for each exercise
- Workout plan editable inside the app
- JSON backup (export/import) and CSV export

The initial plan is only an example: change it in the *Plan* section.

## Publishing
You need an https address, for example GitHub Pages (Settings → Pages → branch `main`, folder `/`). On the free GitHub plan, Pages requires a public repository.

## Install on your phone
- **Android (Chrome):** ⋮ menu → *Add to Home screen*
- **iPhone (Safari):** Share → *Add to Home Screen*

## Your data
It stays in `localStorage`, on your device only. Clearing the browser data deletes it, so make a backup now and then.

## Limitations
With the screen off or the app in the background the time stays correct, but the sound alert may not play. Vibration is not available on iPhone.

## License

[MIT](LICENSE)
