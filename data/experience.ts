/**
 * EXPERIENCE DATA — mission logs
 * Content comes from Poornima Menon's real resume. No invented metrics.
 */

export type ExperienceEntry = {
  id: string;
  organisation: string;
  role: string;
  duration: string;
  location: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  outcomes: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "mission-01",
    organisation: "Suvera Tech",
    role: "Project-Based Developer, AI & Full-Stack Development",
    duration: "Jun 2026 – Jul 2026",
    location: "Mumbai, India",
    summary: "Project-based AI and full-stack development, recognised with a Letter of Recommendation.",
    responsibilities: [],
    technologies: [
      "LLMs",
      "RAG",
      "Semantic search",
      "APIs",
      "OCR",
      "Google Workspace APIs",
      "UI development",
    ],
    contributions: [
      "Implemented AI and full-stack solutions across multiple POCs, resolving technical challenges.",
      "Contributed to an Agentic AI Lead Identification System for an Indian law firm, leveraging LLMs, RAG, semantic search, and APIs to support automated lead identification and information retrieval.",
      "Developed the UI for BillFlow AI, integrating document processing, OCR, LLM-based extraction and Google Workspace APIs to support automated invoice processing and data export.",
    ],
    outcomes: ["Received a Letter of Recommendation."],
  },
];

export const experienceSummary = {
  headline: "Mission Control logs.",
  note: "One project-based engagement, June to July 2026.",
};
