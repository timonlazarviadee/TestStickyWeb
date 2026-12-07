# BPMN-Modeler

Ein einfaches Webprojekt mit [bpmn-js](https://bpmn.io/toolkit/bpmn-js/) und Webpack zum Erstellen und Bearbeiten von BPMN-Diagrammen.

## Starten

Node.js ab Version 22.15.0 und npm müssen installiert sein.

```sh
npm install
npm start
```

Anschließend `http://localhost:8080` im Browser öffnen.

Das Startdiagramm lässt sich über die Palette bearbeiten. Über die Werkzeugleiste können BPMN-Dateien geöffnet, ein neues Diagramm erstellt sowie das aktuelle Diagramm als BPMN-XML oder SVG heruntergeladen werden. Die Daten werden nur im Browser bearbeitet und nicht automatisch gespeichert.

## Produktions-Build

```sh
npm run build
```

Die gebauten Dateien liegen in `dist` und können von einem statischen Webserver ausgeliefert werden.
