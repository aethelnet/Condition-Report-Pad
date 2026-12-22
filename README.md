# Condition Report Pad (`crp.v2`)

**Live-App (sofort im Browser nutzbar, 100 % lokal):** [aethelnet.github.io/Condition-Report-Pad](https://aethelnet.github.io/Condition-Report-Pad/)

Ein leichtgewichtiges, **100 % lokal laufendes Offline-Werkzeug** für Zustandsberichte im Ausstellungs-, Biennale- und Leihverkehr — gebaut nach dem Unix-Prinzip: *ein klarer Handgriff vor der offenen Kiste, null Cloud-Zwang, maximale Datenstabilität.*

![Condition Report Pad — Desktop-Ansicht](screenshots/desktop_de.png)

## Kernfunktionen (`crp.v2`)
* **Kein Ersatz für MuseumPlus / FileMaker / TMS**, sondern das schnelle, offline-fähige Protokoll-Werkzeug direkt auf der Ausstellungsfläche, das druckfertige **A4-PDFs** und autarke **`.json`-Archivdateien** erzeugt.
* **4 Werk-Ansichten:** *Vorderseite · Rückseite · Detail · Kiste / Verpackung* — automatische Browser-Kompression mit EXIF-Orientierung und lokalem **IndexedDB-Speicher** (kein 5-MB-`localStorage`-Limit).
* **6 kanonische Museums-Befundtypen** (`A` Abrieb/Kratzer, `R` Riss/Bruch/Fehlstelle, `V` Verformung/Delle, `O` Fleck/Korrosion, `M` Rahmen/Montage, `H` Technik/Hinweis) — farb- **und** s/w-drucksicher kodiert.
* **Eindeutige Tri-State-Prüfung (`OK · ! · n. z.`)** nach DMB-/SPECTRUM-Praxis inkl. Raumklima (`°C / % rF`), Gesamtzustands-Status (*Stabil · Mit Auflage · Restaurator*in*) und eigenem `+ Punkt`-Feld.
* **Eingang vs. Ausgang:** Neue Befunde bei der Rückgabe werden automatisch als `Neu bei Ausgang` markiert.
* **Print-sichere Unterschriften & SHA-256-Integrität:** Synchronisierte `<img>`-Druckspiegel (kein leeres `<canvas>` in Firefox/Safari-PDFs), strikte Data-URI-Validierung beim JSON-Import (blockt unsichere SVGs) und automatische **`SHA-256 VERIFIZIERT`**-Prüfung beim Wiederladen.
* **Offline-PWA & Zweisprachig (DE / EN):** Einmal geladen, komplett ohne WLAN im Ausstellungsraum nutzbar.

## Lokal starten
```bash
python3 -m http.server 8799
```
