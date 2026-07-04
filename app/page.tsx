"use client";

import Image from "next/image";
import { ReactNode, useEffect, useState } from "react";
import { certifications, education } from "../src/data/experience";

const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const focusCards = [
  {
    title: "WordPress & Product Sites",
    description: "Crafting polished, client-ready websites with strong structure, speed, and clarity.",
    icon: "🌐",
  },
  {
    title: "UI/UX Thinking",
    description: "Designing interfaces that feel intuitive, modern, and easy to navigate.",
    icon: "🎨",
  },
  {
    title: "Visual Storytelling",
    description: "Blending illustration, branding, and web design into cohesive digital experiences.",
    icon: "✏️",
  },
];

const projectCards = [
  {
    title: "MemoryMate",
    gradient: "linear-gradient(135deg, #618764 0%, #9CB080 100%)",
    description: "Capstone mobile app built with Flutter and Gemini AI for memory assistance.",
    tech: ["Flutter", "Firebase", "Gemini AI", "Java"],
    links: [{ label: "Live", url: "https://play.google.com/store/apps/details?id=com.app.memorymate" }],
  },
  {
    title: "IT Wattsavers — AFAB Website",
    gradient: "linear-gradient(135deg, #2B5748 0%, #618764 100%)",
    description: "Built site structure and integrated an interactive virtual map to improve user navigation. Client-approved final output.",
    tech: ["WordPress", "PHP", "JavaScript", "Hostinger"],
    links: [{ label: "Live", url: "https://afab.itwattsavers.com/" }],
  },
  {
    title: "NDC Website Redesign",
    gradient: "linear-gradient(135deg, #9CB080 0%, #618764 100%)",
    description: "Redesigned and rebuilt the UI/UX and functionality of the National Development Company site. Shortlisted and client-approved.",
    tech: ["WordPress", "PHP", "JavaScript", "UI/UX"],
    links: [{ label: "Mockup", url: "https://ndc-mockup1.transcend-enterprise.com/" }],
  },
  {
    title: "Digital Illustration Portfolio",
    gradient: "linear-gradient(135deg, #8B5E3C 0%, #9CB080 100%)",
    description: "50+ custom character art and graphic commissions built over 4 years. Repeat client base.",
    tech: ["Ibis Paint", "Blender", "Graphic Design"],
    links: [
      { label: "Portfolio", url: "https://rarexu.wixsite.com/rarexu" },
      { label: "Commissions", url: "https://rarexu.carrd.co/" },
    ],
  },
];

const experienceCards = [
  {
    title: "Junior Web Developer – Intern",
    company: "Transcend",
    period: "JAN 2026 – APR 2026",
    summary:
      "Redesigned and developed WordPress mockups for National Development Company, rebuilding the site with improved UI; design shortlisted and client-approved.",
  },
  {
    title: "Web Developer (WordPress)",
    company: "IT Wattsavers",
    period: "DEC 2025 – APR 2026",
    summary:
      "Built site structure through development, integrating an interactive virtual map; client-approved output commended for meeting all requirements.",
  },
  {
    title: "Freelance Digital Illustrator",
    company: "Self-employed",
    period: "DEC 2021 – DEC 2025",
    summary:
      "Completed 50+ custom character art and graphic commissions in Ibis Paint, building a loyal repeat-client base.",
  },
];

type SkillItem = {
  name: string;
  icon: ReactNode;
  color: string;
};

const makeSkillIcon = (label: string) => (
  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{label}</span>
);

const technicalSkills: SkillItem[] = [
  { name: "Java", icon: makeSkillIcon("JA"), color: "#ED8B00" },
  { name: "Visual Basic", icon: makeSkillIcon("VB"), color: "#5C2D91" },
  { name: "Python", icon: makeSkillIcon("PY"), color: "#3776AB" },
  { name: "JavaScript", icon: makeSkillIcon("JS"), color: "#F7DF1E" },
  { name: "WordPress", icon: makeSkillIcon("WP"), color: "#21759B" },
  { name: "PHP", icon: makeSkillIcon("PH"), color: "#777BB4" },
  { name: "MySQL", icon: makeSkillIcon("SQL"), color: "#4479A1" },
  { name: "Figma", icon: makeSkillIcon("FG"), color: "#F24E1E" },
  { name: "Canva", icon: makeSkillIcon("CA"), color: "#00C4CC" },
  { name: "UI/UX", icon: makeSkillIcon("UX"), color: "#618764" },
  { name: "Basic Networking", icon: makeSkillIcon("NET"), color: "#8B5E3C" },
  { name: "Digital Illustration", icon: makeSkillIcon("DI"), color: "#9CB080" },
  { name: "Ibis Paint", icon: makeSkillIcon("IB"), color: "#6ABF69" },
  { name: "Blender (Basic)", icon: makeSkillIcon("BL"), color: "#F5792A" },
  { name: "Graphic Design", icon: makeSkillIcon("GD"), color: "#618764" },
];

const softSkills = ["Fast Learner", "Adaptable", "Team Collaboration", "Goal-oriented", "Ability to Translate Requirements into Design"];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      setShowBackToTop(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.2 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <header
        className={`sticky top-0 z-50 w-full px-4 py-3 transition-shadow duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "shadow-[0_8px_24px_rgba(97,135,100,0.08)]" : "shadow-none"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-surface-border/80 bg-white/95 px-5 py-3 backdrop-blur animate-nav-slide">
          <a href="#home" className="text-base font-black uppercase tracking-[0.35em] text-[#618764]">
            RALex
          </a>
          <div className="flex items-center gap-2 sm:gap-6">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  activeSection === id ? "bg-accent text-white" : "text-foreground hover:text-accent"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(97,135,100,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(97,135,100,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />

      <section id="home" className="relative flex min-h-[calc(100vh-4.5rem)] items-center px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5">
              <span className="inline-flex items-center gap-3 rounded-full bg-[#618764] px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_18px_rgba(97,135,100,0.28)] animate-badge-bounce">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-white" />
                </span>
                Available for Work
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-7xl">
              <span className="hero-fade-up block" style={{ animationDelay: "80ms" }}>
                Hi, I&apos;m Ralex L. Anzano.
              </span>
            </h1>

            <p className="hero-fade-up mt-4 flex items-center gap-3 text-lg font-medium uppercase tracking-[0.25em] text-accent sm:text-xl" style={{ animationDelay: "360ms" }}>
              <span className="inline-block h-0.5 w-6 bg-accent" />
              Web Developer
            </p>

            <p className="hero-fade-up mt-5 max-w-xl text-lg leading-8 text-muted sm:text-xl" style={{ animationDelay: "440ms" }}>
              BSIT student at World Citi Colleges Antipolo, Dean’s Lister since 2022, building client-approved WordPress sites and blending UI/UX design with digital illustration.
            </p>

            <div className="hero-fade-up mt-7 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "520ms" }}>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-accent-soft focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-background"
              >
                View Projects
              </a>
              <a
                href="/Ralex_Anzano_Resume.pdf"
                download
                className="inline-flex items-center justify-center rounded-full border border-accent bg-white px-6 py-3 text-sm font-semibold text-accent transition duration-200 hover:bg-accent/5 hover:border-accent-soft hover:text-accent-soft"
              >
                Download Resume
              </a>
            </div>

            <div className="hero-fade-up mt-5 flex flex-wrap items-center gap-3" style={{ animationDelay: "600ms" }}>
              <a
                href="https://github.com/Rarexu15"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.9.58.11.79-.25.79-.56v-2.18c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.2 11.2 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.facebook.com/izumi.uchiha.547/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M13.5 20v-7h2.4l.3-2.8h-2.7V3.7c0-.8.2-1.4 1.4-1.4h1.5V.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.7v2.1H8.2V13h2.4v7h2.9Z" />
                </svg>
                Facebook
              </a>
              <a
                href="mailto:anzanoralex@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2 .2 7.2 5.3a1 1 0 0 0 1.1 0l7.2-5.3v-.2H4v.2Z" />
                </svg>
                Email
              </a>
            </div>
          </div>

          <div className="flex w-full justify-center lg:justify-end">
            <div className="profile-shell relative flex h-[520px] w-full max-w-[480px] items-end justify-end overflow-visible sm:h-[620px] sm:max-w-[520px] lg:h-[680px] lg:max-w-[560px]">
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end">
                <svg
                  className="absolute bottom-0 right-0 h-[420px] w-[420px] opacity-[0.12] sm:h-[480px] sm:w-[480px] lg:h-[520px] lg:w-[520px]"
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  style={{ animation: "spin 26s linear infinite" }}
                >
                  <circle cx="120" cy="120" r="90" stroke="#618764" strokeWidth="2" fill="none" />
                  <circle cx="120" cy="120" r="112" stroke="#9CB080" strokeWidth="1.5" fill="none" />
                  <circle cx="120" cy="120" r="136" stroke="#618764" strokeWidth="1" fill="none" />
                </svg>
                <svg
                  className="absolute bottom-0 right-0 h-[500px] w-[500px] opacity-[0.10] sm:h-[560px] sm:w-[560px] lg:h-[620px] lg:w-[620px]"
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  style={{ animation: "spin-reverse 20s linear infinite" }}
                >
                  <circle cx="120" cy="120" r="76" stroke="#8B5E3C" strokeWidth="1.5" fill="none" />
                  <circle cx="120" cy="120" r="100" stroke="#618764" strokeWidth="1" fill="none" />
                </svg>
              </div>
              <Image
                src="/ralex-profile-Nobg.png"
                alt="Ralex L. Anzano"
                width={520}
                height={520}
                unoptimized
                priority
                className="absolute bottom-0 right-0 z-10 h-[500px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_40px_rgba(97,135,100,0.24)] sm:h-[580px] lg:h-[640px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#EEF3E8] px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-[#EEF3E8] p-7 shadow-[0_0_30px_rgba(97,135,100,0.08)] sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent">
              CURRENT FOCUS
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              What I&apos;m Working On
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {focusCards.map((card, index) => (
              <article
                key={card.title}
                data-reveal="bottom"
                className="reveal-item rounded-[1.5rem] border border-surface-border/80 bg-white p-6 shadow-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-2xl font-semibold text-white">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl sm:p-10 lg:p-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Selected work
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Projects
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">
            A sample of product and platform work built with performance, clarity, and long-term maintainability in mind.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projectCards.map((project, index) => (
            <article
              key={project.title}
              data-reveal="bottom"
              className="reveal-item flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border/70 bg-white shadow-[0_8px_24px_rgba(97,135,100,0.06)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-52 w-full" style={{ backgroundImage: project.gradient }} />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item, itemIndex) => (
                    <span
                      key={item}
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                        itemIndex % 2 === 0 ? "bg-accent/10 text-accent" : "bg-[#8B5E3C]/10 text-[#8B5E3C]"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center justify-center rounded-full border border-accent bg-white px-4 py-2 text-sm font-semibold text-accent transition duration-200 hover:bg-accent/5"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl sm:p-10 lg:p-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Career path
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Experience
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">
            A track record of building product interfaces, shipping reliable web systems, and improving team velocity through thoughtful execution.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {experienceCards.map((item, index) => (
            <article
              key={`${item.company}-${item.period}`}
              data-reveal="left"
              className="reveal-item relative rounded-2xl border border-surface-border/70 bg-white p-6 pl-7 shadow-[0_8px_24px_rgba(97,135,100,0.08)]"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <span className="absolute left-0 top-0 h-full w-1.5 rounded-l-2xl bg-[#618764]" />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base text-accent">{item.company}</p>
                </div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
                  {item.period}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-foreground/80 sm:text-base">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Education & achievements
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Education & Certifications
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.5rem] border border-surface-border/70 bg-[#EEF3E8] p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Education
            </h3>
            <div className="mt-4 space-y-4">
              {education.map((item) => (
                <div key={item.school} className="rounded-2xl border border-surface-border/70 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-foreground">{item.school}</h4>
                      <p className="mt-1 text-sm text-accent">{item.program}</p>
                    </div>
                    <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">{item.period}</span>
                  </div>
                  {item.honor ? <p className="mt-3 text-sm text-foreground/80">{item.honor}</p> : null}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-surface-border/70 bg-[#EEF3E8] p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Certifications & awards
            </h3>
            <div className="mt-4 space-y-3">
              {certifications.map((item) => (
                <div key={item.title} className="rounded-2xl border border-surface-border/70 bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-foreground">{item.title}</h4>
                      <p className="mt-1 text-sm text-accent">{item.issuer}</p>
                    </div>
                    <span className="text-sm font-medium uppercase tracking-[0.2em] text-muted">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Core strengths
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Skills
          </h2>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Technical Skills
            </h3>
            <div className="mt-4 space-y-4">
              <div className="overflow-hidden rounded-[1.5rem] border border-surface-border/70 bg-white p-4">
                <div className="marquee-track flex w-max gap-4">
                  {[...technicalSkills, ...technicalSkills].map((skill, index) => (
                    <div key={`${skill.name}-${index}`} className="flex min-w-[120px] flex-col items-center rounded-2xl border border-surface-border/70 bg-white p-3 shadow-sm">
                      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAF7]">
                        {skill.icon}
                      </div>
                      <span className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-[1.5rem] border border-surface-border/70 bg-white p-4">
                <div className="marquee-track-reverse flex w-max gap-4">
                  {[...technicalSkills.slice(0, 8), ...technicalSkills.slice(0, 8)].map((skill, index) => (
                    <div key={`${skill.name}-reverse-${index}`} className="flex min-w-[120px] flex-col items-center rounded-2xl border border-surface-border/70 bg-white p-3 shadow-sm">
                      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAF7]">
                        {skill.icon}
                      </div>
                      <span className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Soft Skills
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <span
                  key={skill}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    index % 2 === 0 ? "bg-accent text-white" : "bg-brown text-white"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative mx-auto mt-8 mb-16 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl sm:p-10 lg:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Let’s connect
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Contact
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Interested in a polished website, a client-focused build, or a thoughtful visual direction? I’d love to hear about it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/Rarexu15"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-soft"
            >
              GitHub
            </a>
            <a
              href="mailto:anzanoralex@gmail.com"
              className="inline-flex items-center justify-center rounded-full border border-accent bg-white px-5 py-3 text-sm font-semibold text-accent transition hover:bg-accent/5"
            >
              anzanoralex@gmail.com
            </a>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#618764] text-2xl font-semibold text-white shadow-[0_10px_30px_rgba(97,135,100,0.28)] transition-all duration-300 hover:scale-105 ${
          showBackToTop ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        } animate-[pulse_2.4s_ease-in-out_infinite]`}
      >
        ↑
      </button>
    </main>
  );
}
