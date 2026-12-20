# Condition Report Pad (`crp.v1`)

Ein leichtgewichtiges, **100 % lokal laufendes** Zustandsbericht-Werkzeug für Ausstellungen, Biennalen und Kunstlogistik — gebaut nach dem Unix-Prinzip: *ein klarer Handgriff vor der offenen Kiste, null Cloud-Zwang, maximale Datenstabilität.*

## Was es löst (und was bewusst nicht)
* **Kein** Ersatz für bestehende Museums-Datenbanken (MuseumPlus, FileMaker, TMS) — sondern das schnelle, offline-fähige Protokoll-Werkzeug *davor*, das saubere **A4-PDFs** und autarke **`.json`-Archivdateien** erzeugt.
* **Null Server / Null Tracking:** Alle Fotos, Marker, Metadaten und Unterschriften verlassen niemals den eigenen Browser.
* **Präzise Foto-Annotation:** Relative Prozent-Koordinaten direkt am Werkfoto — bleiben bei Resize, Tablet-Drehung und im A4-Druck stabil.
* **Eingang vs. Ausgang:** Neue Befunde bei der Rückgabe werden automatisch als `Neu bei Ausgang` hervorgehoben.
* **Zweisprachig (DE / EN):** Sofort umschaltbar für internationale Leihgeber*innen und Kunstspeditionen.

## Lokal starten
Einfach `index.html` im Browser öffnen oder einen beliebigen statischen Server starten:
```bash
python3 -m http.server 8799
```
