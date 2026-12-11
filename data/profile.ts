/**
 * PROFILE DATA
 * Content comes from Poornima Menon's real resume. Edit text here only.
 */

export type Profile = {
  name: string;
  subtitle: string;
  tagline: string;
  intro: {
    welcome: string;
    body: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    interests: string[];
    personal: string;
  };
  resume: {
    pdfPath: string;
    fileName: string;
    label: string;
  };
};

export const profile: Profile = {
  name: "Poornima Menon",
  subtitle: "Software Developer | AI Engineer",
  tagline: "B.Tech Artificial Intelligence student building practical AI-powered applications.",
  intro: {
    welcome: "Welcome, Explorer.",
    body: "An unknown universe awaits. Explore my journey through technology, creativity, and innovation.",
  },
  about: {
    headline: "B.Tech Artificial Intelligence student, building practical AI products.",
    paragraphs: [
      "I am a B.Tech Artificial Intelligence student at Usha Mittal Institute of Technology, SNDT Women's University, Mumbai (2023–2027), with a minor in AR/VR and 3D Modelling.",
      "I work across AI/ML and full-stack development — LLMs, RAG, agentic AI, Next.js, Python and APIs — and I care most about building practical AI-powered applications.",
      "So far I have built MCP tooling for developer workflows, a voice-based reading platform and a browser workspace extension.",
    ],
    interests: [
      "Practical AI-powered applications",
      "LLMs, RAG and agentic AI",
      "Full-stack development",
      "AR/VR and 3D modelling",
    ],
    personal:
      "My focus is practical AI: LLM tooling, developer tools and interfaces that make AI usable.",
  },
  resume: {
    pdfPath: "/Poornima_resume.pdf",
    fileName: "Poornima_resume.pdf",
    label: "Resume",
  },
};
