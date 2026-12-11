/**
 * PLANET / UNIVERSE DATA
 * Rendering reads only this file for planet layout. Edit copy in the other data files.
 */

export type PlanetId =
  | "origin"
  | "knowledge"
  | "technology"
  | "mission"
  | "innovation"
  | "achievement"
  | "communication";

export type PlanetVisual =
  | "ocean"
  | "ringed"
  | "tech"
  | "station"
  | "cluster"
  | "crystal"
  | "hub";

export type PlanetDefinition = {
  id: PlanetId;
  index: number;
  name: string;
  section: string;
  tagline: string;
  /** world position (x, y) in universe units */
  position: [number, number];
  /** visual radius of the pixel body in world units */
  radius: number;
  /** proximity radius for the interaction prompt */
  interactRadius: number;
  visual: PlanetVisual;
  accent: string;
  secondary: string;
  kind: "planet" | "station";
};

export const UNIVERSE_WIDTH = 4600;
export const UNIVERSE_HEIGHT = 3400;
export const SHIP_START: [number, number] = [0, 0];

export const planets: PlanetDefinition[] = [
  {
    id: "origin",
    index: 1,
    name: "Origin Planet",
    section: "About Me",
    tagline: "Where the signal begins.",
    position: [-1150, 640],
    radius: 150,
    interactRadius: 260,
    visual: "ocean",
    accent: "#38BDF8",
    secondary: "#2563EB",
    kind: "planet",
  },
  {
    id: "knowledge",
    index: 2,
    name: "Knowledge Planet",
    section: "Education",
    tagline: "Learning, in orbit.",
    position: [-250, 1180],
    radius: 128,
    interactRadius: 240,
    visual: "ringed",
    accent: "#7DD3FC",
    secondary: "#2563EB",
    kind: "planet",
  },
  {
    id: "technology",
    index: 3,
    name: "Technology Planet",
    section: "Skills",
    tagline: "Seven systems, one orbit.",
    position: [880, 1000],
    radius: 168,
    interactRadius: 290,
    visual: "tech",
    accent: "#38BDF8",
    secondary: "#0D1B3A",
    kind: "planet",
  },
  {
    id: "mission",
    index: 4,
    name: "Mission Control",
    section: "Experience",
    tagline: "Flight logs and field work.",
    position: [1620, 120],
    radius: 138,
    interactRadius: 260,
    visual: "station",
    accent: "#7DD3FC",
    secondary: "#2563EB",
    kind: "station",
  },
  {
    id: "innovation",
    index: 5,
    name: "Innovation Planet",
    section: "Projects",
    tagline: "Built things, still glowing.",
    position: [520, -820],
    radius: 176,
    interactRadius: 300,
    visual: "cluster",
    accent: "#38BDF8",
    secondary: "#7DD3FC",
    kind: "planet",
  },
  {
    id: "achievement",
    index: 6,
    name: "Achievement Planet",
    section: "Achievements",
    tagline: "Collectable stars.",
    position: [-980, -560],
    radius: 132,
    interactRadius: 260,
    visual: "crystal",
    accent: "#7DD3FC",
    secondary: "#2563EB",
    kind: "planet",
  },
  {
    id: "communication",
    index: 7,
    name: "Communication Hub",
    section: "Contact",
    tagline: "The final destination.",
    position: [-1680, -1160],
    radius: 146,
    interactRadius: 270,
    visual: "hub",
    accent: "#38BDF8",
    secondary: "#E0F2FE",
    kind: "station",
  },
];

export const planetById = (id: PlanetId | null) =>
  planets.find((planet) => planet.id === id) ?? null;
