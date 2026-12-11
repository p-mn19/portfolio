# Deep space sound — where to add the file

The game looks for one loop file:

```
public/audio/deep-space.mp3
```

## Steps

1. Name your file `deep-space.mp3`.
2. Put it in `public/audio/` (the folder already exists).
3. Turn sound on in the game (speaker button, or Help → Sound).
   The file plays on a loop in place of the built-in generated hum.

No code change and no rebuild are needed. Refresh the page once.

## Notes

- Use MP3. The browser plays it in every modern browser.
- Use a loop that starts and ends quietly, so the seam is not audible.
- Keep the file small, about 1–3 MB or less, so the page stays fast.
- If the file is missing, the game uses its own generated ambient sound.
  No error appears and nothing breaks.
- To use another file name or format (for example `.ogg`), change
  `AMBIENT_FILE` at the top of `lib/audio.ts` to the new path.
- The ship engine hum is separate and always generated. It only plays while
  the ship moves.

## Check

Start the dev server and open the game. Turn sound on. The network panel
should show a request for `/audio/deep-space.mp3` with status 200.

## One known warning

Until the file exists, the browser console shows one message:

```
Failed to load resource: the server responded with a status of 404 ()
```

That is the game checking if the file is there. It is harmless, and it stops
as soon as you add `deep-space.mp3`. The game still plays its generated sound.
