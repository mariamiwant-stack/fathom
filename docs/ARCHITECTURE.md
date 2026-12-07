# Architecture

## Components

| Component | Responsibility |
|-----------|----------------|
| `server.js` | Local static server, MIME types, byte ranges |
| `glubina.html` | Game UI, rendering and input |
| `game-config.js` | Defaults and limits |
| `dialogue-config.js` | Dialogue lines and audio hooks |
| `three.min.js` | Three.js runtime |
| `audio/dialogue/` | Optional voice files |

## Runtime

```text
browser
  │  HTTP, 127.0.0.1:8789
  ▼
server.js
  │  static files + range requests
  ▼
glubina.html
  ├─► Three.js scene
  ├─► pointer lock input
  ├─► dialogue state machine
  └─► Web Audio / HTML Audio
```

The game is a single HTML file with inline logic and external config files. The
server only serves files; there is no API or persistence.

## Dialogue

`dialogue-config.js` defines lines with `id`, `speaker`, `text`, `audio`,
`minDuration` and `lockUntilAudioEnds`. If an audio file is missing, the line
still advances after `minDuration`.

## Settings

`game-config.js` stores defaults and limits. The menu writes settings to
`localStorage`.

## Assets

`three.min.js` is MIT-licensed; see `LICENSE-THREE.md`.
