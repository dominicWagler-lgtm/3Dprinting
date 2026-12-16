import React, { useRef, useState } from "react";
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
  const [gcodeText, setGcodeText] = useState("");
  const [gcodeFileName, setGcodeFileName] = useState("");
  const [gcodeError, setGcodeError] = useState("");
  const gcodeInput = useRef(null);

  const setOption = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  const loadGcode = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (!/\bG[0-3]\b/i.test(text) || text.length < 20) {
        setGcodeError("Die Datei sieht nicht wie eine G-Code-Datei aus.");
        setGcodeText("");
        setGcodeFileName("");
        return;
      }
      setGcodeError("");
      setGcodeText(text);
      setGcodeFileName(file.name);
    } catch {
      setGcodeError("Die Datei konnte nicht gelesen werden.");
    }
    event.target.value = "";
  };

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
                  gcode={gcodeText || undefined}
                />
              </div>
              <div className="gcode-tools">
                <input ref={gcodeInput} type="file" accept=".gcode,.gco,.gc" onChange={loadGcode} hidden />
                <button type="button" className="secondary-action" onClick={() => gcodeInput.current?.click()}>G-Code zur Vorschau öffnen</button>
                {gcodeFileName && <><span className="gcode-name">{gcodeFileName}</span><button type="button" className="text-action" onClick={() => { setGcodeText(""); setGcodeFileName(""); setGcodeError(""); }}>Modellvorschau</button></>}
                {gcodeError && <span className="gcode-error">{gcodeError}</span>}
              </div>
              <div className="panel-foot">
                <span>Modell: STL / OBJ / 3MF / AMF / PLY · G-Code: Druckbahnen-Vorschau</span>
                <span className="privacy"><i /> Lokal</span>
              </div>
            </section>

            <section className="panel settings-panel" id="settings">
              <div className="panel-heading">
                <div><span className="step">02</span><strong>Druckeinstellungen</strong></div>
                <span className="hint">OrcaSlicer-Konfiguration</span>
              </div>
              <div className="quick-settings">
                <div className="quick-title">Schnelleinstellungen</div>
                <label className="quick-field">
                  <span>Innenfüllung</span>
                  <select value={settings.sparse_infill_density ?? 20} onChange={(e) => setOption("sparse_infill_density", Number(e.target.value))}>
                    <option value={10}>10 %</option><option value={15}>15 %</option><option value={20}>20 %</option><option value={30}>30 %</option><option value={50}>50 %</option><option value={100}>100 % – Vollmaterial</option>
                  </select>
                </label>
                <label className="quick-field">
                  <span>Schichthöhe</span>
                  <select value={settings.layer_height ?? 0.20} onChange={(e) => setOption("layer_height", Number(e.target.value))}>
                    <option value={0.08}>0,08 mm – sehr fein</option><option value={0.12}>0,12 mm – fein</option><option value={0.16}>0,16 mm – ausgewogen</option><option value={0.20}>0,20 mm – Standard</option><option value={0.24}>0,24 mm – schneller</option>
                  </select>
                </label>
                <label className="quick-field">
                  <span>Bügeln der Oberseite</span>
                  <select value={settings.ironing_type ?? "no ironing"} onChange={(e) => setOption("ironing_type", e.target.value)}>
                    <option value="no ironing">Aus</option><option value="top">Obere Flächen</option><option value="topmost">Nur oberste Fläche</option><option value="all">Alle festen Flächen</option>
                  </select>
                </label>
                <p>Die Werte werden mit dem Slicer geteilt. 100 % Füllung braucht deutlich mehr Filament und Druckzeit. Bügeln glättet vor allem obere Flächen, nicht alle Seitenwände.</p>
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
