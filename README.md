# Der Römerbrief, griechische Leseausgabe

Der ganze griechische Römerbrief mit deutschen Worterklärungen, für Smartphone und Computer:
https://leuenflo.github.io/roemerbrief/

- jedes Wort antippbar: Bedeutung, Grundform, Bestimmung der Form, alle Stellen im Römerbrief
- Zitate aus dem Alten Testament mit Stellenangabe
- Suche nach griechischen und deutschen Wörtern sowie nach Versen
- Wörter merken und abschnittsweise üben
- läuft nach dem ersten Besuch auch ohne Internet

## Aufbau

Die Seite ist statisch und läuft direkt auf GitHub Pages (Branch `main`, Ordner `/`).
Der Quellcode liegt in `quelle/`, die Text- und Wortdaten in `quelle/daten.json`. Neu bauen:

```
cd quelle
npm install
npm run build
```

## Quellen und Lizenzen

Siehe [`lizenzen.html`](lizenzen.html): SBLGNT (CC BY 4.0), MorphGNT (CC BY-SA 3.0), OpenGNT (CC BY-SA 4.0).
Die Worterklärungen wurden mit Hilfe von KI erstellt und sind nicht fachlich lektoriert.
