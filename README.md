# APV-SEB Viewer

Desktop Electron app for visualizing live telemetry from the APV-SEB vibration sensor. The renderer is built with React + Vite, uses Chart.js for live plots, and Three.js to display an oriented 3D model.

## What it does

- Connects to the first available serial port at 1,000,000 baud and starts the device streaming (`start 100`).
- Parses each newline-delimited CSV frame (ax, ay, az, gx, gy, gz plus optional firmware roll/pitch). Values are scaled to g and deg/s.
- Broadcasts telemetry from the main process to the renderer via IPC; status messages show connection, errors, and reconnect attempts.
- Renders a 3D model (`Buffer_threads.glb`) with live roll/pitch applied (yaw is clamped to 0). A Tare button sends `gz` to re-zero.
- Shows rolling charts for accelerometer and gyroscope data and a quick readout of angles and sensor axes.

## Project layout

- `src/main` — Electron main process and serial handling (`serial-service.ts`).
- `src/preload` — context bridge exposing `window.api` for telemetry, status, and tare commands.
- `src/renderer` — React UI, Three.js model viewer, and Chart.js plots.
- `src/common/telemetry.ts` — shared telemetry types and parsing helpers.

## Getting started

Prerequisites: Node.js and npm.

Install dependencies:

```bash
npm install
```

Run in development (Vite + Electron):

```bash
npm run dev
```

Build for production (creates `dist` and `dist-electron`):

```bash
npm run build
```

Run tests:

```bash
npm run test
```

## Notes on device data

- The app auto-selects the first enumerated serial port. If the device is absent, the UI shows a disconnected/error state and retries every 5 seconds.
- Telemetry frames must be newline terminated. Eight-field frames may include firmware roll/pitch; otherwise roll/pitch default to 0.
- Yaw is not used (set to 0) in both telemetry parsing and the 3D model orientation.
