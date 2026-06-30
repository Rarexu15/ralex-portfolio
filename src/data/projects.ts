export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  imagePath: string;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    title: "MemoryMate",
    year: "2026",
    description:
      "Capstone mobile app project. [placeholder — ask me for the real one-liner]",
    stack: ["Flutter", "Firebase", "Gemini AI", "Java (OOP)"],
    imagePath: "/images/projects/memorymate.png",
    links: [
      {
        label: "Live App",
        url: "https://play.google.com/store/apps/details?id=com.app.memorymate",
      },
    ],
  },
  {
    title: "IT Wattsavers — AFAB Website with Interactive Virtual Map",
    year: "2026",
    description:
      "Built site structure and integrated an interactive virtual map to improve user navigation; client-approved final output.",
    stack: ["WordPress", "PHP", "JavaScript", "Hostinger", "custom plugins"],
    imagePath: "/images/projects/wattsavers.png",
    links: [
      {
        label: "Live Site",
        url: "https://afab.itwattsavers.com/",
      },
    ],
  },
  {
    title: "National Development Company Website Redesign",
    year: "2026",
    description:
      "Redesigned and rebuilt the site's UI/UX and functionality as part of a shortlisted, client-approved redesign during a Transcend internship.",
    stack: ["WordPress", "PHP", "JavaScript", "Hostinger", "custom plugins", "UI/UX"],
    imagePath: "/images/projects/ndc.png",
    links: [
      {
        label: "Live Mockup",
        url: "https://ndc-mockup1.transcend-enterprise.com/",
      },
    ],
  },
  {
    title: "Digital Illustration Commission Portfolio",
    year: "2021–2025",
    description:
      "Showcase of 50+ character art and graphic design commissions.",
    stack: ["Ibis Paint", "Blender (basic)"],
    imagePath: "/images/projects/illustrations.png",
    links: [
      {
        label: "Portfolio",
        url: "https://rarexu.wixsite.com/rarexu",
      },
      {
        label: "Commissions",
        url: "https://rarexu.carrd.co/",
      },
    ],
  },
];
