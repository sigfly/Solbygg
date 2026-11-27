# Solbygg — Kristiansand

Offline interactive architectural study of Thilo Schoder’s residential complex in Lund, Norway. Open `Solbygg_Kristiansand_3D.html` directly in a WebGL-capable desktop browser. No server, API keys or dependencies are required to run it.

## Controls

Click Enter exploration to enter mouse look. WASD / arrows move. Shift accelerates, Escape releases the pointer. V cycles walk, orbit and flight; R resets. M toggles map, L toggles labels, F fullscreen, H help, U hides the interface. Orbit: mouse drag, wheel zoom, right drag pan. Flight: Space / Ctrl vertical movement. Use Settings for light, speed, sensitivity and quality.

## Build

Run `node build.cjs` with Node.js to reproduce the standalone HTML from `app.html`, `site-data.json` and the vendored `three.min.js` (Three.js r160, MIT). No build-time download is needed. The original OSM download is not required to rebuild. This is an evidence-based visual interpretation, not a measured or survey-grade digital twin.

## References

See `Solbygg_Reference_Register.md` for sources, provenance, limitations and testing. Map data © OpenStreetMap contributors (ODbL 1.0): https://www.openstreetmap.org/copyright. The extracted site dataset remains subject to ODbL. No photographic imagery is bundled. Three.js is included under its MIT license; see `THREE-LICENSE.txt`.
