# 3Dprinting

Eigenständiges Vite-/React-Projekt mit echter Browser-Slicing-Integration über `three-slicer` und `three-slicer-viewer`.

## Lokal starten

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev
```

Produktionsbuild testen:

```bash
npm run build
npm run preview
```

## Cloudflare Pages

- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Das Projekt kann als GitHub-Repository mit Cloudflare Pages verbunden werden. Alternativ kann der Inhalt von `dist` nach einem erfolgreichen Build als statische Website veröffentlicht werden.

## Funktionen

- React-Oberfläche für 3Dprinting
- Three Slicer WASM-Engine im Browser
- Modell-Viewport und OrcaSlicer-Einstellungsbereich
- Hersteller-/Material-/Prozesskatalog aus dem Paket
- lokale Verarbeitung der Modelldaten durch den Browser-Slicer

Der Viewer stellt den Dateiimport, die Vorschau, Slicing und den G-Code-Export bereit. Unterstützte Dateiformate und Optionen hängen von der installierten Paketversion ab.

## Noch nicht als fertig zugesichert

Ein zusätzlicher, exakt 20 Sekunden langer Export-Warte-Countdown ist in diesem Paket nicht implementiert. Er muss über die bestätigte Export-Schnittstelle der installierten Viewer-Version ergänzt und anschließend getestet werden. Es wird absichtlich kein Fake-G-Code erzeugt.

## Lizenz

`three-slicer` steht unter AGPL-3.0-or-later. `three-slicer-viewer` steht unter MIT. Bei einem öffentlichen Hosting der AGPL-Komponente sind deren Quellcode- und Lizenzpflichten zu erfüllen. Details: `LICENSE-AND-SOURCE.md`.
