# Live2DFT23

A mobile-first browser-based Live2D face-tracking studio.

## Current starter build
- Webcam face tracking with MediaPipe Face Landmarker.
- Facial landmark and expression blendshape detection.
- Live parameter monitor with smoothing and sensitivity controls.
- Model import selection area and runtime integration boundaries.
- Responsive layout for mobile browsers and desktop.

## Runtime and licensing
Cubism 2.x model data is not compatible with the Cubism 3+ SDK. This project therefore keeps separate adapter boundaries for legacy Cubism 2 and modern Cubism 3+.

The official Cubism Core binaries are proprietary and are not bundled. Add runtime/Core files only after obtaining them under the applicable Live2D license.

**Current limitation:** this starter can test camera tracking and parameter mapping, but it does not yet render imported `.moc` or `.moc3` models. The Cubism runtimes still need to be integrated.

## Run
Serve `frontend/index.html` over HTTPS or localhost. Camera access requires a secure context and browser permission.

## Camera troubleshooting
- Use HTTPS (GitHub Pages works) or localhost.
- Allow camera permission in the browser.
- Close other apps using the camera.
- Use a current mobile or desktop browser.

## Project structure
- `frontend/index.html` — app interface
- `frontend/style.css` — responsive styling
- `frontend/js/app.js` — camera and MediaPipe tracking
- `frontend/js/parameter-mapper.js` — face blendshape to Live2D parameter mapping
- `frontend/js/cubism5-adapter.js` — Cubism 3+ runtime integration boundary
- `frontend/js/cubism2-adapter.js` — legacy Cubism 2 runtime integration boundary
