# Poornima Menon — Interactive Space Portfolio

A pixel-art space exploration game that holds a resume. Fly a ship through seven
planets: each one opens a resume section. The readable HTML version lives at
`/resume`, so nobody is locked out of the content.

Stack: Next.js App Router, React, TypeScript, Tailwind CSS, Three.js via React
Three Fiber and drei, Framer Motion, Zustand, Lucide icons, Howler.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (zero TypeScript errors)
npm run start    # run the production build
npm run lint
```

## Controls

| Input | Action |
| --- | --- |
| `W A S D` / arrow keys | Move the ship |
| `Shift` | Speed boost |
| `E` or `Space` | Explore the nearest planet |
| `ESC` | Close the panel or help |
| `M` | Toggle the mini-map |
| `H` | Help / settings / accessible menu |

On touch devices a pixel joystick and an INTERACT button appear. Sound is off
until you turn it on with the speaker button.

## Project structure

```
app/
  page.tsx              game shell (start screen, HUD, panels, mobile controls)
  resume/page.tsx       accessible HTML resume + PDF download
  layout.tsx, globals.css
components/
  GameCanvas.tsx        R3F canvas, scene assembly, responsive camera
  Spaceship.tsx         pixel ship, engine flame, exhaust trail
  CameraController.tsx  damped follow camera
  SpaceEnvironment.tsx  instanced stars, asteroid field, nebulae
  Planet.tsx            planet bodies, orbiters, labels, interaction rings
  GameHUD.tsx           name plate, resume, sound, help, status, mini-map toggle
  MiniMap.tsx           canvas star map
  InteractionPrompt.tsx proximity prompt + controls hint
  PlanetInfoPanel.tsx   focus-trapped panel with lazy section content
  StartScreen.tsx       title screen
  MobileControls.tsx    virtual joystick + interact button
  HelpOverlay.tsx       controls, settings, accessible section menu
  PixelText.tsx         hand-authored 5x7 bitmap font renderer
  PixelShip.tsx         start-screen ship art
  ResumeButton.tsx      PDF download button
  panels/               one component per planet (lazy loaded)
data/                   ALL resume content lives here
hooks/                  keyboard, movement, proximity, focus trap
lib/                    gameState (per-frame refs), pixelTextures, audio, pixelFont
store/gameStore.ts      Zustand state (discovery, proximity, panels, audio)
public/Poornima_resume.pdf the downloadable PDF
```

## Where the content lives

Everything personal is in `/data` and comes from the real resume. Nothing else
needs editing for content.

1. `data/profile.ts` — subtitle, tagline, about text, interests, focus note.
2. `data/education.ts` — university, degree, specialization, duration,
   graduation year, CGPA, coursework, academic achievements.
3. `data/skills.ts` — skill categories and their items.
4. `data/experience.ts` — mission logs: organisation, role, duration,
   responsibilities, technologies, contributions, measurable outcomes.
5. `data/projects.ts` — project name, description, problem, technologies,
   features, contribution, `repoUrl`, `demoUrl` (leave `null` for no link; the UI
   hides missing links).
6. `data/achievements.ts` — certifications, hackathons, awards, academic items,
   optional `url`.
7. `data/contacts.ts` — email, LinkedIn, GitHub, website. Set both `value` and
   `url`; leave `url` as `null` until the real link exists.
8. `public/Poornima_resume.pdf` — the original downloadable PDF. All resume
   download links point directly at this file.

Optional: `data/planets.ts` holds planet names, positions and taglines if you
want to rename a section.

The location is set to Mumbai, India in `data/education.ts`,
`data/experience.ts` and `data/contacts.ts`.

## Notes

- The game is fully playable with placeholders in place.
- Textures are generated procedurally at runtime with nearest-neighbour filtering.
  No external images are downloaded. The deep-space loop is optional: put an
  MP3 at `public/audio/deep-space.mp3` and the game loops it; without that file
  it uses its own generated ambient sound. See [AUDIO.md](AUDIO.md).
- Stars and asteroids use `InstancedMesh`; movement runs in one `useFrame` loop and
  writes to refs, not React state.
- `prefers-reduced-motion` reduces parallax, bobbing, pulses and camera damping.
- Panels trap keyboard focus, restore it on close, and close with `ESC`.
