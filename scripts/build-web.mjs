// Copia i file dell'app web nella cartella www/, usata da Capacitor.
import { cpSync, rmSync, mkdirSync } from "node:fs";
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of ["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "privacypolicy.html"]) cpSync(f, "www/" + f);
// sw.js non serve nell'app nativa: gli asset sono già dentro l'APK
console.log("www/ pronta");
