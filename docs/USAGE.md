# Usage

## Start

1. Run `node server.js`.
2. Open `http://127.0.0.1:8789`.
3. Click the game to capture the mouse.

## Controls

- `WASD` — evade.
- Mouse — look around.
- `Space` — light impulse.
- `LMB` / `Space` / `E` — advance dialogue.
- `Esc` — release the mouse.

## Objective

Descend to the last beacon. The descent is automatic; the player controls
evasion and the light impulse. The impulse stops approaching threats but spends
charge.

## Dialogue

Dialogue lines appear at scripted points. If a voice file is absent, the line
lasts for `minDuration` and then advances.

## Settings

The menu controls contrast, descent speed, master volume, voice volume and mouse
sensitivity. Settings are stored in the browser.

## Audio files

Add voice files to `audio/dialogue/` using the names in
`dialogue-config.js`. MP3, OGG and WAV are supported.
