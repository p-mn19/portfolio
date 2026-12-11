/**
 * SKILLS DATA
 * Categories and items exactly as listed in Poornima Menon's real resume.
 * No progress bars, no percentages.
 */

export type SkillCategory = {
  id: string;
  name: string;
  blurb: string;
  icon: "code" | "layout" | "server" | "database" | "brain" | "tools" | "vr";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    blurb: "Languages I write.",
    icon: "code",
    skills: ["Python", "C", "C++", "JavaScript"],
  },
  {
    id: "ai-ml",
    name: "AI/ML",
    blurb: "Models, retrieval and agents.",
    icon: "brain",
    skills: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Agentic AI",
    ],
  },
  {
    id: "web",
    name: "Web Technologies",
    blurb: "Interfaces people can use.",
    icon: "layout",
    skills: ["HTML", "CSS", "React.js", "Next.js"],
  },
  {
    id: "databases",
    name: "Databases",
    blurb: "Where the data lives.",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    id: "tools",
    name: "Tools",
    blurb: "How I build and test.",
    icon: "tools",
    skills: ["Git", "GitHub", "Postman", "Vapi", "MCP Python SDK"],
  },
  {
    id: "design",
    name: "Design & 3D Modelling",
    blurb: "Spatial and visual work.",
    icon: "vr",
    skills: ["Unity", "Blender", "Adobe Photoshop"],
  },
  {
    id: "core-cs",
    name: "Core CS",
    blurb: "The fundamentals.",
    icon: "server",
    skills: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "Database Management Systems",
    ],
  },
];

export const skillsSummary = {
  headline: "The technology constellation.",
  note: "Categories and items are exactly as listed in the resume.",
};
