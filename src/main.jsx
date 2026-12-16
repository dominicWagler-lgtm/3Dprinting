import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import Viewport, { useSlicer } from "three-slicer-viewer";
import SettingsPanel from "three-slicer-viewer/components";
import { makeSlicerWorker } from "three-slicer/client";
import { bundledCatalog } from "three-slicer/settings";
import { schema, uiTree } from "three-slicer/data";
import { makeCfg, disabledKeys } from "three-slicer/toggle";
import "./style.css";

// The slicer hook must be declared at module level and receives the real WASM worker.
const slicer = (deps) => useSlicer({ ...deps, makeWorker: makeSlicerWorker });
const toggle = { makeCfg, disabledKeys };

function App() {
  const [settings, setSettings] = useState({});
  const [activeTab, setActiveTab] = useState("slicer");

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="3Dprinting Startseite">
          <span className="brand-mark">3D</span>
          <span>3D<span className="brand-accent">printing</span></span>
        </a>
        <nav className="topnav">
          <a className={activeTab === "slicer" ? "selected" : ""} href="#slicer" onClick={() => setActiveTab("slicer")}>Slicer</a>
          <a className={activeTab === "settings" ? "selected" : ""} href="#settings" onClick={() => setActiveTab("settings")}>Einstellungen</a>
          <a href="#help">Hilfe</a>
        </nav>
        <div className="status"><i /> Browser-Slicing</div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><span className="eyebrow-dot" /> DEIN 3D-DRUCK WORKSPACE</div>
          <h1>Von deinem Modell<br /><span>zum fertigen G-Code.</span></h1>
          <p>Modelle vorbereiten, Druckeinstellungen anpassen und direkt im Browser slicen. Deine Modelldateien werden lokal im Browser verarbeitet.</p>
          <div className="hero-pills">
            <span>STL / OBJ / 3MF</span><span>WASM-Slicing</span><span>Keine Anmeldung</span>
          </div>
        </section>

        <section className="workspace" id="slicer">
          <div className="section-heading">
            <div>
              <div className="eyebrow">ARBEITSBEREICH</div>
              <h2>Dein Druckprojekt</h2>
            </div>
            <div className="local-tag"><span /> Verarbeitung auf deinem Gerät</div>
          </div>

          <div className="workspace-grid">
            <section className="panel viewport-panel">
              <div className="panel-heading">
                <div><span className="step">01</span><strong>Modell & Vorschau</strong></div>
                <span className="hint">Datei per Drag & Drop hinzufügen</span>
              </div>
              <div className="viewer-wrap">
                <Viewport
                  slicer={slicer}
                  catalog={bundledCatalog}
                  settings={settings}
                  setSettings={setSettings}
                />
              </div>
              <div className="panel-foot">
                <span>Unterstützt: STL, OBJ, 3MF, AMF und PLY (abhängig vom Viewer-Import)</span>
                <span className="privacy"><i /> Lokal</span>
              </div>
            </section>

            <section className="panel settings-panel" id="settings">
              <div className="panel-heading">
                <div><span className="step">02</span><strong>Druckeinstellungen</strong></div>
                <span className="hint">OrcaSlicer-Konfiguration</span>
              </div>
              <div className="settings-inner">
                <SettingsPanel
                  schema={schema}
                  uiTree={uiTree}
                  toggle={toggle}
                  settings={settings}
                  setSettings={setSettings}
                />
              </div>
            </section>
          </div>
        </section>

        <section className="info-grid" id="help">
          <article className="info-card">
            <div className="info-icon">01</div>
            <h3>Modell laden</h3>
            <p>Ziehe eine unterstützte 3D-Datei in die Vorschau oder nutze den Datei-Import des Viewers.</p>
          </article>
          <article className="info-card">
            <div className="info-icon">02</div>
            <h3>Drucker einstellen</h3>
            <p>Wähle ein verfügbares Drucker-, Material- und Prozessprofil und passe die Optionen an.</p>
          </article>
          <article className="info-card">
            <div className="info-icon">03</div>
            <h3>Slicen & exportieren</h3>
            <p>Starte das Slicing im Viewer. Der WASM-Kernel erzeugt den G-Code im Browser.</p>
          </article>
        </section>

        <section className="license-note">
          <strong>Open-Source-Hinweis</strong>
          <p>Diese Website integriert <code>three-slicer</code> (AGPL-3.0-or-later) und <code>three-slicer-viewer</code> (MIT). Bei öffentlichem Hosting musst du die AGPL-Lizenz beachten und den entsprechenden Quellcode für Website-Nutzer zugänglich machen. Siehe LICENSE-AND-SOURCE.md.</p>
        </section>
      </main>

      <footer>
        <span className="footer-brand">3Dprinting</span>
        <span>Ein Browser-Workspace für deinen 3D-Druck.</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
