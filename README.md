# Portfolio

An interactive, space-themed portfolio for **Poornima Menon**. Instead of
scrolling through a conventional page, visitors pilot a pixel-art ship across a
small universe and discover each part of the portfolio on a different planet.

The site also includes a readable, accessible resume page for visitors who
prefer a traditional format.

## Highlights

- Seven explorable planets for profile, education, skills, experience, projects,
  achievements, and contact details
- Keyboard and touch controls, including an on-screen joystick for mobile
- Live mini-map, interaction prompts, progress tracking, and a help overlay
- Motion-aware experience that respects `prefers-reduced-motion`
- Resume available as an accessible HTML page and as a downloadable original PDF
- Pixel-art visuals, ambient audio, and procedural space effects built in the
  browser

## Tech stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Three.js with React Three Fiber and Drei
- Tailwind CSS
- Zustand for game state
- Framer Motion, Howler, and Lucide icons

## Getting started

### Prerequisites

Install Node.js 18.18 or later.

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm run start
```

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` or arrow keys | Fly the ship |
| `Shift` | Boost |
| `E` or `Space` | Interact with a nearby planet |
| `Esc` | Close the current panel or help overlay |
| `M` | Toggle the mini-map |
| `H` | Open help and settings |

On touch devices, the game shows a virtual joystick and interact button.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Interactive portfolio universe |
| `/resume` | Readable, accessible resume |
| `/Poornima_resume.pdf` | Original downloadable resume PDF |

## Project structure

```text
app/                    Routes, metadata, and global styles
components/             Game scene, HUD, panels, and interface components
components/panels/      One content panel for each portfolio section
data/                   Resume content and planet definitions
hooks/                  Movement, input, interaction, and focus handling
lib/                    Audio, textures, fonts, and per-frame game state
public/                 Static assets, including the resume PDF and audio
store/                  Zustand store for exploration state
```

## Updating portfolio content

Personal content is separated from the scene code so it can be maintained
without editing game components.

| Update | File |
| --- | --- |
| Name, bio, and resume filename | `data/profile.ts` |
| Education | `data/education.ts` |
| Skills | `data/skills.ts` |
| Experience | `data/experience.ts` |
| Projects | `data/projects.ts` |
| Awards and certifications | `data/achievements.ts` |
| Links and contact details | `data/contacts.ts` |
| Planet names, copy, and positions | `data/planets.ts` |

The resume download links use the original file at
`public/Poornima_resume.pdf`. If you replace it, keep that filename or update
the `pdfPath` and `fileName` fields in `data/profile.ts` to match.

## Audio

The ambient space track is served from `public/audio/deep-space.mp3`. See
[AUDIO.md](AUDIO.md) for audio notes and replacement guidance.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run the configured lint command |

## Accessibility

The interactive experience supports keyboard controls, focus-managed content
panels, reduced motion, and a non-game `/resume` route so portfolio content is
available without playing the game.
