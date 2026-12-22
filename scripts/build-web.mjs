// Copia i file dell'app web nella cartella www/, usata da Capacitor.
import { cpSync, rmSync, mkdirSync, readFileSync } from "node:fs";
// Ogni dipendenza inclusa nell'APK deve comparire in licenses.html (obbligo delle licenze open source).
const lic = readFileSync("licenses.html", "utf8");
const missing = Object.keys(JSON.parse(readFileSync("package.json", "utf8")).dependencies).filter(d => !lic.includes(`<b>${d}</b>`));
if (missing.length) { console.error("Mancano in licenses.html: " + missing.join(", ")); process.exit(1); }
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of ["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "privacypolicy.html", "terms.html", "licenses.html"]) cpSync(f, "www/" + f);
// sw.js non serve nell'app nativa: gli asset sono già dentro l'APK
console.log("www/ pronta");
