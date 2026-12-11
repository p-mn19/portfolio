/**
 * EDUCATION DATA
 * Content comes from Poornima Menon's real resume.
 */

export type EducationEntry = {
  institution: string;
  degree: string;
  specialization: string;
  duration: string;
  graduationYear: string;
  grade: string;
  location: string;
  coursework: string[];
  achievements: string[];
};

export const education: EducationEntry[] = [
  {
    institution: "Usha Mittal Institute of Technology, SNDT Women's University, Mumbai",
    degree: "B.Tech",
    specialization: "Artificial Intelligence (Minor: AR/VR and 3D Modelling)",
    duration: "2023 – 2027",
    graduationYear: "2027 (expected)",
    grade: "CGPA: 8.97 / 10",
    location: "Mumbai, India",
    coursework: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "Database Management Systems",
    ],
    achievements: [],
  },
];

export const educationSummary = {
  headline: "Where the journey started.",
  note: "B.Tech Artificial Intelligence at Usha Mittal Institute of Technology, SNDT Women's University, Mumbai.",
};
