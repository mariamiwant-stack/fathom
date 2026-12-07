# Security Policy

## Scope

Fathom is a local static game served by a small Node.js server. It has no
backend, accounts or telemetry.

## Server

- Binds to `127.0.0.1` only.
- Serves files from the project directory.
- Rejects path traversal outside the project root.
- Supports byte ranges for audio.

## Data

No personal data is collected. Settings are stored in the browser.

## Reporting

Open a private GitHub Security Advisory for vulnerabilities in Fathom.
