/**
 * CONTACTS DATA
 * Content comes from Poornima Menon's real resume.
 * Location is the only item the resume does not state — keep it as a placeholder.
 */

export type ContactChannel = {
  id: string;
  label: string;
  value: string | null;
  url: string | null;
  icon: "mail" | "linkedin" | "github" | "globe" | "twitter" | "phone";
};

export const contacts: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "poornimamen2019@gmail.com",
    url: "mailto:poornimamen2019@gmail.com",
    icon: "mail",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91-9324812377",
    url: "tel:+919324812377",
    icon: "phone",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/poornima-menon-7b1227265",
    url: "https://www.linkedin.com/in/poornima-menon-7b1227265/",
    icon: "linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/p-mn19",
    url: "https://github.com/p-mn19",
    icon: "github",
  },
];

export const contactIntro = {
  headline: "Open a channel.",
  body: "Open to internships and software or AI engineering roles. Say hello — I would love to talk.",
  availability: "Based in Mumbai, India · open to internships and AI or software engineering roles",
};
