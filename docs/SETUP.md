# Setup

## Requirements

- Node.js 18 or newer.
- A desktop browser with WebGL and Pointer Lock.

## Install

```powershell
git clone https://github.com/mariamiwant-stack/fathom.git
cd fathom
node --version
```

No npm dependencies are required.

## Run

```powershell
node server.js
```

Open `http://127.0.0.1:8789`.

Use the server rather than opening `glubina.html` directly: pointer lock and
audio work more reliably over HTTP.

## Test

```powershell
npm.cmd test
```

This runs a syntax check of `server.js`.

## Audio

Voice files are optional. Put them in `audio/dialogue/` and match the paths in
`dialogue-config.js`. See `audio/dialogue/README.md`.
