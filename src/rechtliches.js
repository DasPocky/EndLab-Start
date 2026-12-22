/**
 * Impressum und Datenschutzerklärung für endlab.de und die EndLab-Projekte.
 * Der Text beschreibt nur, was die Projekte wirklich tun. Ändert ein Projekt seine Datenhaltung, hier mitziehen.
 */

/**
 * Angaben zum Betreiber stehen nicht im Code, sondern als Secret ANBIETER in Cloudflare:
 * JSON mit name, strasse, ort, mail, aufsicht. Fehlt etwas, gibt es keine Seite (null).
 */
export function anbieterAus(env) {
  try {
    const roh = JSON.parse(env.ANBIETER);
    const felder = ["name", "strasse", "ort", "mail", "aufsicht"];
    if (felder.some((f) => typeof roh[f] !== "string" || !roh[f].trim())) return null;
    return Object.fromEntries(felder.map((f) => [f, esc(roh[f].trim())]));
  } catch { return null; }
}
export const STAND = "22. Dezember 2026";

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const anschrift = (a) => `<address>${a.name}<br>${a.strasse}<br>${a.ort}</address>
<p>E-Mail: <a href="mailto:${a.mail}">${a.mail}</a></p>`;

const impressum = (a) => `
<h1>Impressum</h1>
<p>Gilt für endlab.de und alle Projekte unter einer Adresse, die auf endlab.de endet.</p>
<h2>Betreiber</h2>
${anschrift(a)}
<h2>Über das Angebot</h2>
<p>EndLab ist ein privates Hobbyprojekt: kostenlos, ohne Werbung und ohne Verkauf.</p>
<p>Zum Umgang mit Daten: <a href="/datenschutz">Datenschutzerklärung</a>.</p>`;

const datenschutz = (a) => `
<h1>Datenschutz</h1>
<p>Kurz gesagt: keine Werbung, kein Tracking, keine Weitergabe zu Werbezwecken. Einzelne Projekte speichern, was sie zum Funktionieren brauchen.</p>

<h2>Verantwortlich</h2>
${anschrift(a)}

<h2>Aufruf der Seiten</h2>
<p>Alle Seiten laufen bei Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten: IP-Adresse, Zeitpunkt, aufgerufene Adresse und Angaben des Browsers. Das ist nötig, um die Seiten auszuliefern und vor Angriffen zu schützen.</p>
<p>Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO, das berechtigte Interesse an einem sicheren und funktionierenden Angebot. Technische Protokolle der Projekte bleiben höchstens 7 Tage gespeichert. Daten können dabei in die USA gelangen. Grundlage dafür sind das EU-U.S. Data Privacy Framework und die Standardvertragsklauseln der EU im <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Vertrag zur Auftragsverarbeitung</a> mit Cloudflare.</p>

<h2>Speicher im Browser</h2>
<p>Die Projekte legen Einstellungen, Favoriten oder Spielstände im Speicher deines Browsers ab. Das geschieht nur, soweit es für die gewünschte Funktion nötig ist (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst diese Daten jederzeit im Browser löschen.</p>

<h2>Spieltisch</h2>
<p>Für gemeinsame Räume speichert Spieltisch Spielername, Bild, Spielstand und die letzten 100 Chat-Nachrichten. Das wird gelöscht, wenn der Raum geschlossen wird oder so lange leer war, wie beim Anlegen gewählt (höchstens eine Woche, außer bei Dauerräumen). Ein Profil mit Name, Statistik und den letzten 30 Partien wird ein Jahr nach der letzten Partie gelöscht oder sofort über „Profil löschen“.</p>
<p>Sprache und Video laufen nur, wenn du sie einschaltest, und werden über Cloudflare übertragen. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO, für Mikrofon und Kamera deine Einwilligung (Buchst. a).</p>

<h2>Abfahrt</h2>
<p>Suchbegriffe und Haltestellen gehen über den Server an die Auskunftsdienste der Verkehrsverbünde, ohne deine IP-Adresse. Dein Standort wird nur mit deiner Erlaubnis benutzt, für „In der Nähe“ auf etwa 100 m gerundet und nicht gespeichert. Die Kartenbilder lädt dein Browser direkt von OpenFreeMap, dabei sieht OpenFreeMap deine IP-Adresse.</p>
<p>Benachrichtigungen, Spracheingabe und die Übertragung auf ein anderes Gerät nutzt du nur, wenn du sie einschaltest (Einwilligung, Art. 6 Abs. 1 Buchst. a DSGVO). Für Benachrichtigungen werden die Adresse beim Push-Dienst deines Browsers und die gewählten Haltestellen gespeichert, bis du sie ausschaltest. Sprachaufnahmen wandelt Cloudflare in Text um, sie werden danach nicht aufbewahrt. Einzelheiten stehen in der App unter „Über Abfahrt“.</p>

<h2>Tasto</h2>
<p>Bei einem abgeschlossenen Tipptest werden Ergebnis und Tastenfolge dieses Tests ohne Namen gespeichert, um Auswertung und Bestenliste zu zeigen (Art. 6 Abs. 1 Buchst. f DSGVO). Eine feste Löschfrist gibt es nicht.</p>

<h2>Geschlossene Projekte</h2>
<p>HealthLog, BulkLine und EndLab Login sind nur für eingeladene Personen zugänglich. Ihre Datenverarbeitung ist hier nicht beschrieben; Auskunft gibt es über die Adresse oben.</p>

<h2 id="backup">EndLab Backup (Google Drive)</h2>
<p>EndLab Backup ist ein privates Programm, das nur der Betreiber für sich selbst nutzt. Es legt verschlüsselte Sicherungen seines eigenen Servers in seinem eigenen Google Drive ab. Andere Personen können sich damit nicht sinnvoll anmelden, und es werden keine Daten von Besuchern dieser Seiten gesichert.</p>
<p>Das Programm fragt nur die Google-Berechtigung „drive.file“ an. Damit sieht, ändert und löscht es ausschließlich Dateien, die es selbst angelegt hat. Daten aus Google-Schnittstellen werden nur für diese Sicherung verwendet, an niemanden weitergegeben, nicht für Werbung genutzt und nicht zum Training von KI verwendet. Die Nutzung folgt der <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a> einschließlich der Anforderungen zur eingeschränkten Nutzung („Limited Use“).</p>
<p>Alte Sicherungen werden automatisch gelöscht. Der Zugriff lässt sich jederzeit im <a href="https://myaccount.google.com/connections">Google-Konto</a> widerrufen.</p>

<h2>Deine Rechte</h2>
<p>Du kannst Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Übertragung deiner Daten verlangen. Einer Verarbeitung aus berechtigtem Interesse kannst du widersprechen, eine Einwilligung jederzeit für die Zukunft widerrufen. Eine E-Mail an die Adresse oben genügt. Viele Daten sind keiner Person zugeordnet; dann brauche ich Hinweise von dir, um sie zu finden.</p>
<p>Du kannst dich außerdem bei einer Datenschutzaufsicht beschweren. Zuständig ist: ${a.aufsicht}.</p>
<p>Die Nutzung ist freiwillig. Automatisierte Entscheidungen oder Profilbildung gibt es nicht.</p>
<p><small>Stand: ${STAND}</small></p>`;

/** Pfad → Titel */
export const RECHTLICHES = { "/impressum": "Impressum", "/datenschutz": "Datenschutz" };
const TEXTE = { "/impressum": impressum, "/datenschutz": datenschutz };

export function rechtsseite(pfad, anbieter) {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${RECHTLICHES[pfad]} – EndLab</title>
<meta name="theme-color" content="#0e2240">
<style>
  @font-face { font-family:Sora; src:url(/fonts/sora-400.woff2) format("woff2"); font-weight:400; font-display:swap; }
  @font-face { font-family:Sora; src:url(/fonts/sora-700.woff2) format("woff2"); font-weight:700; font-display:swap; }
  :root { --bg:#eef4f9; --ink:#0e2240; --muted:#56677f; --link:#176a85; }
  @media (prefers-color-scheme: dark) { :root { --bg:#0b1a33; --ink:#eaf6fb; --muted:#9fb4c9; --link:#7fd3ea; } }
  html { background:var(--bg); }
  body { margin:0 auto; max-width:680px; background:var(--bg); color:var(--ink); font:16px/1.6 Sora, system-ui, sans-serif; overflow-wrap:break-word;
         padding:calc(20px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) calc(32px + env(safe-area-inset-bottom)) calc(20px + env(safe-area-inset-left)); }
  h1 { font-size:1.9rem; line-height:1.2; margin:16px 0; letter-spacing:-.02em; }
  h2 { font-size:1.15rem; line-height:1.3; margin:32px 0 8px; }
  p { margin:0 0 12px; }
  address { font-style:normal; margin:0 0 12px; }
  a { color:var(--link); }
  a:focus-visible { outline:3px solid var(--link); outline-offset:3px; }
  .zurueck { display:inline-block; padding:10px 0; }
  small { color:var(--muted); }
</style>
</head>
<body>
<nav><a class="zurueck" href="/">‹ EndLab</a></nav>
<main>${TEXTE[pfad](anbieter)}
</main>
</body>
</html>`;
}
