# Troubleshooting

## Port is busy

Use another port:

```powershell
$env:PORT = "8790"
node server.js
```

## Mouse is not captured

Click directly on the game canvas. Pointer Lock requires a user gesture. Press
`Esc` to release the mouse.

## No audio

Browsers block audio until the first click. Start the game with a click. If a
voice file is missing, the game uses the subtitle-only fallback.

## Three.js did not load

Check that `three.min.js` is next to `glubina.html`. If it is missing, the page
tries the CDN; offline environments need the local file.

## WebGL error

Enable hardware acceleration and update the GPU driver.

## Blank page

Open the browser console and check for a JavaScript error. Make sure the server
is running and the URL is `http://127.0.0.1:8789`.
