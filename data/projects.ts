/**
 * PROJECTS DATA
 * Exactly the three projects from Poornima Menon's real resume.
 * repoUrl values are the real repositories; no live demo links exist.
 */

export type Project = {
  id: string;
  name: string;
  shortDescription: string;
  problem: string;
  technologies: string[];
  features: string[];
  contribution: string;
  repoUrl: string | null;
  demoUrl: string | null;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "devlens",
    name: "DevLens — MCP-Powered Developer Workspace",
    shortDescription:
      "An MCP server that gives AI agents permission-based access to GitHub repositories.",
    problem:
      "AI agents need structured, permission-based access to GitHub repositories to explore code, commits, issues, pull requests and CI workflows.",
    technologies: ["Python", "MCP Python SDK", "GitHub REST API", "pytest"],
    features: [
      "Built an MCP server exposing 18 tools for AI agents to securely interact with GitHub repositories, including code exploration, commits, issues, pull requests, and CI workflows.",
      "Developed an AI-assisted CI failure investigation workflow that aggregates failed runs, jobs, logs, and recent commits into a unified diagnosis bundle for debugging.",
      "Implemented permission-based guardrails separating read and write operations, requiring explicit confirmation for GitHub modifications and maintaining an audit log for every tool invocation.",
    ],
    contribution:
      "Built the MCP server and its 18 tools, the CI failure investigation workflow, and the permission guardrails with audit logging.",
    repoUrl: "https://github.com/p-mn19/DevLens",
    demoUrl: null,
    accent: "#38BDF8",
  },
  {
    id: "readify",
    name: "Readify — AI-Powered Interactive Reading Platform",
    shortDescription:
      "A platform that turns PDF books into interactive, conversational reading experiences.",
    problem:
      "Static reading material is passive; Readify turns it into interactive, conversational experiences.",
    technologies: ["Next.js", "MongoDB", "Vapi"],
    features: [
      "Developed a system to process PDF books and transform static reading material into interactive, conversational experiences.",
      "Integrated Vapi for real-time voice interactions, enabling users to discuss book content naturally through AI-powered conversations and speech synthesis.",
      "Implemented secure authentication, session history, and transcript storage using MongoDB, improving continuity and enabling users to revisit previous discussions.",
    ],
    contribution:
      "Built the platform: PDF processing, Vapi voice integration, authentication, and MongoDB session and transcript storage.",
    repoUrl: "https://github.com/p-mn19/readify",
    demoUrl: null,
    accent: "#7DD3FC",
  },
  {
    id: "snapshot",
    name: "Snapshot — Browser Workspace Backup & Sync Extension",
    shortDescription:
      "A Chrome and Edge extension that saves and restores whole browser workspaces.",
    problem:
      "Crashes or device loss force people to rebuild browser workspaces by hand; Snapshot captures and restores them as portable JSON snapshots.",
    technologies: [
      "JavaScript",
      "Chrome Extension APIs (Manifest V3)",
      "Firebase Auth",
      "Firestore",
    ],
    features: [
      "Built a Chrome/Edge extension that captures and restores entire browser workspaces – windows, tab groups, and tabs – as portable JSON snapshots, eliminating manual workspace reconstruction after crashes or device loss.",
      "Implemented Google OAuth via chrome.identity.launchWebAuthFlow for cross-browser authentication.",
      "Designed a Firestore-backed cloud backup system using its REST API, enabling users to save and restore browser snapshots across devices.",
    ],
    contribution:
      "Built the extension: workspace capture and restore, Google OAuth sign-in, and Firestore cloud backup and sync.",
    repoUrl: "https://github.com/p-mn19/SnapShot",
    demoUrl: null,
    accent: "#2563EB",
  },
];

export const projectsSummary = {
  headline: "Small worlds built from ideas.",
  note: "Three projects, with stacks and repository links as listed in the resume.",
};
