export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  summary: string;
};

export type EducationItem = {
  school: string;
  program: string;
  period: string;
  honor?: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
};

export const experience: ExperienceItem[] = [
  {
    title: "Junior Web Developer – Intern",
    company: "Transcend",
    period: "Jan 2026 – Apr 2026",
    summary:
      "Redesigned and developed WordPress mockups for National Development Company, rebuilding the existing site with improved UI and full working features; the design was shortlisted and the final output was client-approved.",
  },
  {
    title: "Web Developer (WordPress)",
    company: "IT Wattsavers",
    period: "Dec 2025 – Apr 2026",
    summary:
      "Built a site from design structure through development, integrating an interactive virtual map for navigation and delivering a client-approved final output commended for meeting all requirements.",
  },
  {
    title: "Freelance Digital Illustrator",
    company: "Self-employed",
    period: "Dec 2021 – Dec 2025",
    summary:
      "Completed 50+ custom character art and graphic commissions in Ibis Paint, building a loyal repeat-client base while strengthening visual storytelling and design skills.",
  },
];

export const education: EducationItem[] = [
  {
    school: "World Citi Colleges Antipolo",
    program: "BSIT",
    period: "2022 – 2026",
    honor: "Magna Cum Laude",
  },
  {
    school: "Morong National High School",
    program: "STEM",
    period: "2020 – 2022",
  },
  {
    school: "Pantay National High School",
    program: "Junior High School",
    period: "2018 – 2020",
  },
  {
    school: "Milestone Innovative Academy",
    program: "Elementary",
    period: "2016 – 2018",
  },
  {
    school: "Sauyo Elementary School",
    program: "Primary Education",
    period: "2009 – 2016",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "WordPress Website Development Training",
    issuer: "Transcend Enterprise Solutions",
    date: "Mar 2026",
  },
  {
    title: "Dean's Lister (1st–4th Year)",
    issuer: "World Citi Colleges",
    date: "2022–2026",
  },
  {
    title: "Best in Java Programming",
    issuer: "World Citi Colleges",
    date: "2022",
  },
  {
    title: "iSITE National IT Skills Competition",
    issuer: "World Citi Colleges",
    date: "Mar 2025",
  },
  {
    title: "Data Speaks, Careers Listen",
    issuer: "ISITE Inc.",
    date: "Nov 2025",
  },
  {
    title: "Cybersecurity Awareness & eGov SuperApp Orientation",
    issuer: "DICT Region IV-A",
    date: "Aug 2025",
  },
];
