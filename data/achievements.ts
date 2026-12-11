/**
 * ACHIEVEMENTS DATA
 * Content comes from Poornima Menon's real resume.
 * type: "certification" | "extracurricular" | "hackathon" | "award" | "academic" | "other"
 */

export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: "certification" | "extracurricular" | "hackathon" | "award" | "academic" | "other";
  detail: string;
  url: string | null;
};

export const achievements: Achievement[] = [
  {
    id: "cert-accenture",
    title: "Accenture Nordics Software Engineering Job Simulation",
    issuer: "Forage",
    year: "Jun 2025",
    type: "certification",
    detail: "Completed the Accenture Nordics software engineering job simulation on Forage.",
    url: null,
  },
  {
    id: "cert-llms",
    title: "Data Behind LLMs",
    issuer: "Infosys Springboard",
    year: "Jun 2025",
    type: "certification",
    detail: "Certification on the data behind large language models.",
    url: null,
  },
  {
    id: "cert-postman",
    title: "Postman API Expert",
    issuer: "Postman",
    year: "Feb 2025",
    type: "certification",
    detail: "Postman API Expert certification.",
    url: null,
  },
  {
    id: "cert-networking",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    year: "Jul 2025",
    type: "certification",
    detail: "Networking basics certification from Cisco Networking Academy.",
    url: null,
  },
  {
    id: "ec-gdg",
    title: "Content Team Work-force, Google Developers Club, UMIT",
    issuer: "Google Developers Club, UMIT",
    year: "2024 – 2025",
    type: "extracurricular",
    detail:
      "Assisted in organizing and volunteering at tech workshops. Contributed to writing and editing blog articles for the official GDG blog, and helped manage the club's blog content to ensure timely publication.",
    url: null,
  },
  {
    id: "ec-ieee",
    title: "First Year Representative, IEEE Council, UMIT",
    issuer: "IEEE Council, UMIT",
    year: "2023 – 2024",
    type: "extracurricular",
    detail:
      "Acted as liaison between first-year students and the IEEE council. Promoted IEEE seminars and workshops among peers.",
    url: null,
  },
];

export const achievementsSummary = {
  headline: "Certifications and campus work.",
  note: "Four certifications and two extracurricular roles, as listed in the resume.",
};
