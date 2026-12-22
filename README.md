# Condition Report Pad (`crp.v3`)

**Live-App (sofort im Browser nutzbar, 100 % lokal):** [aethelnet.github.io/Condition-Report-Pad](https://aethelnet.github.io/Condition-Report-Pad/)

Ein leichtgewichtiges, **100 % lokal laufendes Offline-Werkzeug** für Zustandsberichte im Ausstellungs-, Biennale- und Leihverkehr — gebaut nach dem Unix-Prinzip: *ein klarer Handgriff vor der offenen Kiste, null Cloud-Zwang, nachvollziehbare Datenintegrität.*

![Condition Report Pad — Desktop-Ansicht](screenshots/desktop_de.png)

## Kernfunktionen (`crp.v3`)
* **Bewusster Scope:** Kein Ersatz für MuseumPlus / FileMaker / TMS, sondern das schnelle, offline-fähige Protokoll-Werkzeug direkt auf der Ausstellungsfläche, das druckfertige **A4-PDFs** und autarke **`.json`-Archivdateien** (inkl. eingebetteter Fotos & Unterschriften) erzeugt.
* **Übergabekette & Versicherung (Chain of Custody):** Beliebige Stationen (*Abholung · Zwischenlager/Transit · Eingang · Ausgang · Rückgabe*) mit Datum, Ort und Verantwortlichkeit/Versicherung. Abgeschlossene Stationen werden mit SHA-256-Kurzhash versiegelt und schreibgeschützt; neue Befunde an späteren Stationen werden automatisch als `NEU · #<n>` hervorgehoben.
* **Lokale Akten-Liste (IndexedDB v2):** Mehrere Werke parallel im Browser verwalten, filtern, duplizieren und als Einzel-Akte (`crp.v3`) oder Sammel-Archiv (`crp.bundle.v1`) sichern — komplett ohne Server.
* **Beliebig viele Werk-Ansichten:** *Vorderseite · Rückseite · Detail · Kiste* plus `+ Ansicht` (Drag & Drop / Mehrfach-Upload), automatische Browser-Kompression mit EXIF-Orientierung.
* **6 kanonische Museums-Befundtypen** (`A` Abrieb/Kratzer, `R` Riss/Bruch/Fehlstelle, `V` Verformung/Delle, `O` Fleck/Korrosion, `M` Rahmen/Montage, `H` Technik/Hinweis) — farb- **und** s/w-drucksicher kodiert.
* **Eindeutige Tri-State-Prüfung (`OK · ! · n. z.`)** nach DMB-/SPECTRUM-Praxis inkl. Raumklima (`°C / % rF`), Gesamtzustands-Status und eigenem `+ Punkt`-Feld.

## Sicherheit & IT-Architektur (Audit-fähig)
* **Zero Dependencies & Zero Network:** Kein Framework-Bundle, kein CDN, keine Google Fonts, keine Cookies, keine Telemetrie.
* **Strikte Content-Security-Policy (CSP):** `script-src 'self'; connect-src 'self'; object-src 'none';` — verhindert technisch sowohl fremdes Nachladen als auch ausgehenden Datenabfluss.
* **Kein DOM-XSS:** Nutzereingaben werden ausschließlich über `textContent` / `.value` gerendert (`innerHTML` dient nur zum Leeren leerer Container).
* **Ehrliche Voll-Payload-SHA-256-Prüfsumme:** Hasht über WebCrypto (`crypto.subtle.digest`) sämtliche Metadaten, Stationen, Marker **und** die tatsächlichen eingebetteten Foto- und Unterschriften-Daten.
* **Fail-Closed JSON-Import:** Strikte Feld-Allowlist (immun gegen fremde Keys / Prototype Pollution) und Bildformat-Allowlist (`jpeg`/`png`/`webp` Base64 — blockt unsichere fremde SVGs).

## Lokal starten
```bash
python3 -m http.server 8799
```

## Lizenz
[MIT License](LICENSE) — frei nutzbar, quelloffen, ohne Gewährleistung (*„AS IS“*).

