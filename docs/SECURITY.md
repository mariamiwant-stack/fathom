# Security model

## Scope

Fathom is a local browser game with a static file server. It has no backend,
accounts or telemetry.

## Server controls

- Binds to `127.0.0.1` only.
- Resolves requested paths inside the project root.
- Rejects traversal outside the root.
- Serves only files, with byte ranges for audio.

## Data

Settings live in `localStorage`. No personal data is collected or sent.

## Assets

Three.js is MIT-licensed; see `LICENSE-THREE.md`. Add only assets with
compatible rights.

## Reporting

Open a private GitHub Security Advisory for vulnerabilities in Fathom.
