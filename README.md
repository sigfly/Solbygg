# Solbygg — Kristiansand

Offline interactive architectural study of Thilo Schoder’s residential complex in Lund, Norway. Open `Solbygg_Kristiansand_3D.html` directly in a WebGL-capable browser, or visit `index.html` via GitHub Pages. No server, API keys or dependencies are required to run the downloaded file.

## Controls

Click Enter exploration to enter mouse look. WASD / arrows move. Shift accelerates, Escape releases the pointer. V cycles walk, orbit and flight; R resets. M toggles map, L toggles labels, F fullscreen, H help, U hides the interface. Orbit: mouse drag, wheel zoom, right drag pan. Flight: Space / Ctrl vertical movement. Use Settings for light, speed, sensitivity and quality.

On phones and tablets: drag the left joystick to walk/strafe, swipe the scene with another finger to look (both can be used simultaneously), tap Walk/Orbit/Flight to switch mode. In orbit, drag to rotate and pinch or tap +/− to zoom. In flight, the ▲/▼ buttons adjust altitude. Touch devices start with Low quality for smoother rendering; increase in Settings if desired.

## Build

Run `node build.cjs` with Node.js to reproduce both standalone HTML files from `app.html`, `solbygg-model.js`, `extension-model.js`, `touch-controls.js`, `touch.css`, `site-data.json` and the vendored `three.min.js` (Three.js r160, MIT). No build-time download is needed. The original OSM download is not required to rebuild. This is an evidence-based visual interpretation, not a measured or survey-grade digital twin.

Solbygg refers specifically to the southern wings and commercial frontage, not the later north-side buildings. Solborg (Frydenlundsveien 20 and Kongsgård allé 4) and the separately registered Kirkeveien 5 have distinct pale façades, balcony treatments and red pitched roofs. The original Solbygg has a custom original-wing model with rounded inner end bays, continuous streamlined balconies, square outer towers, recessed upper floor, curved plinth glazing and individual mullions.

## References

See `Solbygg_Reference_Register.md` for sources, provenance, limitations and testing. Map data © OpenStreetMap contributors (ODbL 1.0): https://www.openstreetmap.org/copyright. The extracted site dataset remains subject to ODbL. No photographic imagery is bundled. Three.js is included under its MIT license; see `THREE-LICENSE.txt`.
