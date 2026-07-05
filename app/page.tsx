"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certifications, education } from "../src/data/experience";

const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

type ProjectView = "card" | "list" | "carousel";

const focusCards = [
  { title: "Studying Laravel", description: "Expanding backend skills with Laravel to build more robust and scalable web applications.", icon: "📚" },
  { title: "Taking Art Commissions", description: "Continuing to create custom digital illustrations and character art for clients.", icon: "🎨" },
  { title: "Polishing WordPress Skills", description: "Deepening expertise in WordPress development, custom plugins, and client site delivery.", icon: "🌐" },
  { title: "Building This Portfolio", description: "Crafting this portfolio with Next.js, Tailwind CSS, and Claude AI.", icon: "💻" },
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
    summary: "Redesigned and developed WordPress mockups for National Development Company, rebuilding the site with improved UI; design shortlisted and client-approved.",
  },
  {
    title: "Web Developer (WordPress)",
    company: "IT Wattsavers",
    period: "DEC 2025 – APR 2026",
    summary: "Built site structure through development, integrating an interactive virtual map; client-approved output commended for meeting all requirements.",
  },
  {
    title: "Freelance Digital Illustrator",
    company: "Self-employed",
    period: "DEC 2021 – DEC 2025",
    summary: "Completed 50+ custom character art and graphic commissions in Ibis Paint, building a loyal repeat-client base.",
  },
];

const programmingSkillsData = [
  { name: "Java", emoji: "☕" },
  { name: "Visual Basic", emoji: "🔷" },
  { name: "Python", emoji: "🐍" },
  { name: "JavaScript", emoji: "🟨" },
  { name: "PHP", emoji: "🐘" },
  { name: "MySQL", emoji: "🗄️" },
  { name: "Basic Networking", emoji: "🌐" },
  { name: "GitHub", emoji: "🐙" },
];

const webToolsData = [
  { name: "WordPress", emoji: "🔵" },
  { name: "Figma", emoji: "🎨" },
  { name: "Canva", emoji: "🖼️" },
  { name: "Tailwind CSS", emoji: "💨" },
  { name: "UI/UX", emoji: "📐" },
  { name: "Hostinger", emoji: "🌍" },
  { name: "Flutter", emoji: "💙" },
  { name: "Next.js", emoji: "▲" },
];

const designSkillsData = [
  { name: "Digital Illustration", emoji: "🖌️" },
  { name: "Character Art", emoji: "🧑‍🎨" },
  { name: "Ibis Paint", emoji: "✏️" },
  { name: "Blender (Basic)", emoji: "🌀" },
  { name: "Graphic Design", emoji: "🖼️" },
  { name: "Print Design", emoji: "🖨️" },
  { name: "Digital Art", emoji: "💻" },
];

const softSkillsList = [
  "🚀 Fast Learner",
  "🔄 Adaptable",
  "🤝 Team Collaboration",
  "🎯 Goal-oriented",
  "🎨 Creative",
  "📋 MS Word & PowerPoint",
  "✏️ Translate Requirements into Design",
];

function DraggableCarousel({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.pageX - (ref.current?.offsetLeft ?? 0);
    scrollLeft.current = ref.current?.scrollLeft ?? 0;
  };
  const onMouseLeave = () => setIsDragging(false);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !ref.current) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    ref.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div
      ref={ref}
      className={`overflow-x-auto cursor-grab active:cursor-grabbing select-none ${className ?? ""}`}
      onMouseDown={onMouseDown}
      onMouseLeave={onMouseLeave}
      onMouseUp={onMouseUp}
      onMouseMove={onMouseMove}
      style={{ scrollbarWidth: "none" }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const [projectView, setProjectView] = useState<ProjectView>("card");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [certPage, setCertPage] = useState(0);
  const certsPerPage = 3;
  const totalPages = Math.max(1, Math.ceil(certifications.length / certsPerPage));
  const pagedCerts = certifications.slice(certPage * certsPerPage, certPage * certsPerPage + certsPerPage);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = storedTheme === "dark" || (!storedTheme && prefersDark) ? "dark" : "light";
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    document.documentElement.style.colorScheme = initialTheme;
    window.localStorage.setItem("theme", initialTheme);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      setShowBackToTop(window.scrollY > 300);

      // Force "Contact" active once the page is scrolled to (or near) the bottom.
      // The contact section is short, so its top can scroll past the
      // IntersectionObserver's active band before the page finishes scrolling,
      // which would otherwise leave a previous section highlighted instead.
      const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (scrolledToBottom) {
        setActiveSection("contact");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-10% 0px -60% 0px", threshold: 0.1 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const activeProject = projectCards[activeProjectIndex] ?? projectCards[0];

  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-background pt-24 text-foreground transition-colors duration-300">

      {/* NAVBAR */}
      <header className={`fixed inset-x-0 top-0 z-50 w-full px-4 py-3 transition-shadow duration-300 sm:px-6 lg:px-8 ${scrolled ? "shadow-[0_8px_24px_rgba(97,135,100,0.08)]" : "shadow-none"}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-surface-border/80 bg-white/95 px-5 py-3 backdrop-blur dark:border-[#3b493f] dark:bg-[#1a1f19]/95">
          <a href="#home" className="text-base font-black uppercase tracking-[0.35em] text-[#618764]">RALEX</a>
          <div className="flex items-center gap-2 sm:gap-4">
            {navItems.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${activeSection === id ? "bg-accent text-white" : "text-foreground hover:text-accent dark:text-[#f5f5ef]"}`}>
                {label}
              </a>
            ))}
            {mounted ? (
              <button
                type="button"
                aria-label="Toggle color theme"
                onClick={() => setTheme((c) => (c === "dark" ? "light" : "dark"))}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border/80 bg-white text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#242922] dark:text-[#f5f5ef]"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            ) : null}
          </div>
        </nav>
      </header>

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(97,135,100,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(97,135,100,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />

      {/* HERO */}
      <section id="home" className="relative flex min-h-[calc(100vh-4.5rem)] items-center px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5">
              <span className="inline-flex items-center gap-3 rounded-full bg-[#618764] px-5 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_18px_rgba(97,135,100,0.28)]">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-white" />
                </span>
                Available for Work
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-7xl">
              Hi, I&apos;m Ralex L. Anzano
            </h1>
            <p className="mt-4 flex items-center gap-3 text-lg font-medium uppercase tracking-[0.25em] text-accent sm:text-xl">
              <span className="inline-block h-0.5 w-6 bg-accent" />
              Web Developer — Artist &amp; Illustrator
            </p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted sm:text-xl">
              BSIT graduate of World Citi Colleges Antipolo (Magna Cum Laude), Dean&apos;s Lister 2022–2026, building client-approved WordPress sites and blending UI/UX design with digital illustration and art commissions.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-accent-soft">
                View Projects
              </a>
              <a href="/Ralex_Anzano_Resume.pdf" download className="inline-flex items-center justify-center rounded-full border border-accent bg-white px-6 py-3 text-sm font-semibold text-accent transition duration-200 hover:bg-accent/5">
                Download Resume
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="https://github.com/Rarexu15" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#242922] dark:text-white dark:hover:text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.9.58.11.79-.25.79-.56v-2.18c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.2 11.2 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
                GitHub
              </a>
              <a href="https://www.facebook.com/izumi.uchiha.547/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#242922] dark:text-white dark:hover:text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M13.5 20v-7h2.4l.3-2.8h-2.7V3.7c0-.8.2-1.4 1.4-1.4h1.5V.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.7v2.1H8.2V13h2.4v7h2.9Z" /></svg>
                Facebook
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-surface-border/80 bg-white px-3 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#242922] dark:text-white dark:hover:text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2 .2 7.2 5.3a1 1 0 0 0 1.1 0l7.2-5.3v-.2H4v.2Z" /></svg>
                Email
              </a>
            </div>
          </div>

          <div className="flex w-full justify-center lg:justify-end">
            <div className="profile-shell relative flex h-[520px] w-full max-w-[480px] items-end justify-end overflow-visible sm:h-[620px] sm:max-w-[520px] lg:h-[680px] lg:max-w-[560px]">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <svg className="absolute h-[420px] w-[420px] opacity-[0.12]" viewBox="0 0 240 240" aria-hidden="true" style={{ animation: "spin 26s linear infinite" }}>
                  <circle cx="120" cy="120" r="90" stroke="#618764" strokeWidth="2" fill="none" />
                  <circle cx="120" cy="120" r="112" stroke="#9CB080" strokeWidth="1.5" fill="none" />
                  <circle cx="120" cy="120" r="136" stroke="#618764" strokeWidth="1" fill="none" />
                </svg>
                <svg className="absolute h-[500px] w-[500px] opacity-[0.10]" viewBox="0 0 240 240" aria-hidden="true" style={{ animation: "spin-reverse 20s linear infinite" }}>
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

      {/* CURRENT FOCUS */}
      <section className="w-full bg-[#2B5748] px-6 py-12 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-[2rem] border border-white/15 bg-[#2B5748] p-7 shadow-[0_0_35px_rgba(0,0,0,0.16)] sm:p-10 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#DCE8D8]">Current focus</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">What I&apos;m currently working on</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {focusCards.map((card) => (
                <div key={card.title} className="rounded-[1.25rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <div className="mb-2 text-lg">{card.icon}</div>
                  <div className="font-semibold text-[#F7FCEB]">{card.title}</div>
                  <p className="mt-1 text-sm text-[#dce8d8]">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#DCE8D8]">About me</p>
            <p className="mt-4 text-base leading-8 text-[#F3F7EF]">
              I&apos;m Ralex Anzano, a BSIT graduate from World Citi Colleges Antipolo (Magna Cum Laude). I combine technical web development skills with a strong creative background in digital illustration and graphic design. I&apos;ve delivered client-approved WordPress projects, built a capstone mobile app with Flutter and Gemini AI, and completed 50+ art commissions. I thrive at the intersection of code and creativity.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl dark:border-[#2f3b32] dark:bg-[#1f2320] sm:p-10 lg:p-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-foreground dark:text-[#f5f5ef] sm:text-4xl">Projects</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {([{ id: "card", label: "Card view", icon: "▦" }, { id: "list", label: "List view", icon: "☰" }, { id: "carousel", label: "Carousel view", icon: "◫" }] as const).map((option) => (
              <button key={option.id} type="button"
                onClick={() => { setProjectView(option.id); setActiveProjectIndex(0); }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${projectView === option.id ? "border-accent bg-accent text-white" : "border-surface-border/70 bg-white text-foreground hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#262b25] dark:text-[#f5f5ef]"}`}
              >
                <span className="text-base">{option.icon}</span>{option.label}
              </button>
            ))}
          </div>
        </div>

        {projectView === "card" && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projectCards.map((project) => (
              <article key={project.title} className="flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border/70 bg-white shadow-[0_8px_24px_rgba(97,135,100,0.06)] dark:border-[#3b493f] dark:bg-[#272c26]">
                <div className="h-52 w-full" style={{ backgroundImage: project.gradient }} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-foreground dark:text-[#f5f5ef]">{project.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted dark:text-[#c7d2c3]">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((item, i) => (
                      <span key={item} className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${i % 2 === 0 ? "bg-accent/10 text-accent" : "bg-[#8B5E3C]/10 text-[#8B5E3C]"}`}>{item}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center justify-center rounded-full border border-accent bg-white px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/5 dark:bg-[#1f2320]">{link.label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {projectView === "list" && (
          <div className="mt-8 space-y-4">
            {projectCards.map((project) => (
              <article key={project.title} className="flex flex-col gap-4 rounded-2xl border border-surface-border/70 bg-white p-5 shadow-sm dark:border-[#3b493f] dark:bg-[#272c26] md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-3 flex-shrink-0 rounded-full" style={{ backgroundImage: project.gradient }} />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground dark:text-[#f5f5ef]">{project.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted dark:text-[#c7d2c3]">{project.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.tech.slice(0, 3).map((item) => (
                    <span key={item} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item}</span>
                  ))}
                  <div className="ml-2 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-accent bg-white px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/5 dark:bg-[#1f2320]">{link.label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {projectView === "carousel" && (
          <div className="mt-8">
            <div className="overflow-hidden rounded-[1.5rem] border border-surface-border/70 bg-[#F7FAF3] p-6 dark:border-[#3b493f] dark:bg-[#232822]">
              <div className="flex items-center justify-between gap-4">
                <button type="button" onClick={() => setActiveProjectIndex((activeProjectIndex + projectCards.length - 1) % projectCards.length)} className="flex-shrink-0 rounded-full border border-surface-border/70 bg-white p-3 text-xl text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#272c26] dark:text-[#f5f5ef]">←</button>
                <div className="text-center">
                  <h3 className="font-display text-2xl font-semibold text-foreground dark:text-[#f5f5ef]">{activeProject.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted dark:text-[#c7d2c3]">{activeProject.description}</p>
                </div>
                <button type="button" onClick={() => setActiveProjectIndex((activeProjectIndex + 1) % projectCards.length)} className="flex-shrink-0 rounded-full border border-surface-border/70 bg-white p-3 text-xl text-foreground transition hover:border-accent hover:text-accent dark:border-[#3b493f] dark:bg-[#272c26] dark:text-[#f5f5ef]">→</button>
              </div>
              <div className="mt-6 h-44 rounded-[1.25rem]" style={{ backgroundImage: activeProject.gradient }} />
              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tech.map((item) => (
                  <span key={item} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{item}</span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeProject.links.map((link) => (
                  <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-accent bg-white px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/5 dark:bg-[#1f2320]">{link.label}</a>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl dark:border-[#2f3b32] dark:bg-[#1f2320] sm:p-10 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Career path</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-foreground dark:text-[#f5f5ef] sm:text-4xl">Experience</h2>
        <div className="mt-10 overflow-x-auto pb-4">
          <div className="flex min-w-max gap-4 md:gap-6">
            {experienceCards.map((item) => (
              <article key={`${item.company}-${item.period}`} className="relative min-w-[280px] max-w-[280px] rounded-[1.5rem] border border-surface-border/70 bg-[#F9FCF6] p-6 shadow-[0_8px_24px_rgba(97,135,100,0.08)] dark:border-[#3b493f] dark:bg-[#2a312b] md:min-w-[320px] md:max-w-[320px]">
                <div className="absolute left-5 top-6 h-3 w-3 rounded-full bg-[#618764]" />
                <div className="ml-4">
                  <h3 className="font-display text-xl font-semibold text-foreground dark:text-[#f5f5ef]">{item.title}</h3>
                  <p className="mt-1 text-base text-accent">{item.company}</p>
                  <span className="mt-2 block text-sm font-medium uppercase tracking-[0.2em] text-muted dark:text-[#c7d2c3]">{item.period}</span>
                  <p className="mt-4 text-sm leading-7 text-foreground/80 dark:text-[#e8eee4]">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="relative mx-auto mt-8 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl dark:border-[#2f3b32] dark:bg-[#1f2320] sm:p-10 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Education</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-foreground dark:text-[#f5f5ef] sm:text-4xl">Academic Journey</h2>
        <div className="mt-10 overflow-x-auto pb-4">
          <div className="flex min-w-max gap-4 md:gap-6">
            {education.map((item) => (
              <article key={item.school} className={`relative min-w-[280px] max-w-[280px] rounded-[1.5rem] border border-surface-border/70 bg-[#F9FCF6] p-6 shadow-[0_8px_24px_rgba(97,135,100,0.08)] dark:border-[#3b493f] dark:bg-[#2a312b] md:min-w-[320px] md:max-w-[320px] ${item.school === "World Citi Colleges Antipolo" ? "ring-2 ring-[#D7B24B]/60" : ""}`}>
                <div className="absolute left-5 top-6 h-3 w-3 rounded-full bg-[#618764]" />
                <div className="ml-4">
                  <h3 className="font-display text-xl font-semibold text-foreground dark:text-[#f5f5ef]">{item.school}</h3>
                  <p className="mt-1 text-base text-accent">{item.program}</p>
                  <span className="mt-2 block text-sm font-medium uppercase tracking-[0.2em] text-muted dark:text-[#c7d2c3]">{item.period}</span>
                  {item.honor ? (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D7B24B]/40 bg-[#FDE9A8] px-3 py-1 text-sm font-semibold text-[#7C591A]">
                      <span>🏅</span>{item.honor} · Dean&apos;s Lister
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS & ACHIEVEMENTS */}
      <section id="skills" className="mt-8 w-full px-6 py-12 text-white sm:px-8 lg:px-12" style={{ background: "linear-gradient(160deg, #2B5748 0%, #345f4f 45%, #618764 100%)" }}>
        <div className="relative mx-auto w-full max-w-6xl rounded-[2rem] border border-white/15 bg-white/5 p-7 shadow-[0_0_35px_rgba(0,0,0,0.16)] backdrop-blur sm:p-10 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#DCE8D8]">Certifications &amp; awards</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Skills &amp; Achievements</h2>

          {/* CERTS — carousel with photo container + pagination */}
          <div className="mt-8">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DCE8D8]">Featured highlights</div>
            <div className="mt-4 overflow-x-auto pb-2">
              <div className="flex min-w-max gap-4 md:gap-6">
                {pagedCerts.map((item) => (
                  <article key={item.title} className="relative min-w-[280px] max-w-[280px] rounded-[1.5rem] border border-white/15 bg-white/10 p-6 backdrop-blur md:min-w-[320px] md:max-w-[320px]">
                    <div className="absolute left-5 top-6 h-3 w-3 rounded-full bg-[#F7FCEB]" />
                    <div className="ml-4">
                      {/* PHOTO CONTAINER — drop actual certificate image here */}
                      <div className="h-36 w-full overflow-hidden rounded-[1rem] bg-white/15">
                        <div className="flex h-full w-full items-center justify-center text-sm font-medium text-white/70">
                          📄 Add certificate photo
                        </div>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-[#F7FCEB]">{item.title}</h3>
                      <p className="mt-1 text-base text-[#DCE8D8]">{item.issuer}</p>
                      <span className="mt-2 block text-sm font-medium uppercase tracking-[0.2em] text-[#c3d4bd]">{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* PAGINATION DOTS */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCertPage((p) => Math.max(0, p - 1))}
                disabled={certPage === 0}
                className="rounded-full border border-white/20 bg-white/10 p-2 text-sm text-white transition hover:border-white/40 hover:bg-white/20 disabled:opacity-30"
                aria-label="Previous"
              >
                ←
              </button>
              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCertPage(i)}
                    className={`h-2.5 rounded-full transition-all ${certPage === i ? "w-6 bg-white" : "w-2.5 bg-white/30"}`}
                    aria-label={`Page ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCertPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={certPage === totalPages - 1}
                className="rounded-full border border-white/20 bg-white/10 p-2 text-sm text-white transition hover:border-white/40 hover:bg-white/20 disabled:opacity-30"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>

          {/* SKILL CAROUSELS */}
          <div className="mt-10 space-y-8">

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DCE8D8]">Programming Languages</h3>
              <DraggableCarousel className="mt-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
                <div className="marquee-track flex w-max gap-4" style={{ animationDuration: "30s" }}>
                  {[...programmingSkillsData, ...programmingSkillsData].map((skill, i) => (
                    <div key={i} className="flex min-w-[140px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-3">
                      <span className="text-2xl">{skill.emoji}</span>
                      <span className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-white">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </DraggableCarousel>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DCE8D8]">Web &amp; Design Tools</h3>
              <DraggableCarousel className="mt-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
                <div className="marquee-track-reverse flex w-max gap-4" style={{ animationDuration: "28s" }}>
                  {[...webToolsData, ...webToolsData].map((skill, i) => (
                    <div key={i} className="flex min-w-[140px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-3">
                      <span className="text-2xl">{skill.emoji}</span>
                      <span className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-white">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </DraggableCarousel>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DCE8D8]">Design &amp; Creative</h3>
              <DraggableCarousel className="mt-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
                <div className="marquee-track flex w-max gap-4" style={{ animationDuration: "34s" }}>
                  {[...designSkillsData, ...designSkillsData].map((skill, i) => (
                    <div key={i} className="flex min-w-[160px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-3">
                      <span className="text-2xl">{skill.emoji}</span>
                      <span className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-white">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </DraggableCarousel>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#DCE8D8]">Soft Skills</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {softSkillsList.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT + FOOTER — joined into one full-width section so the Contact nav link scrolls to and highlights this whole block */}
      <section id="contact" className="mt-8 w-full px-6 pb-10 pt-12 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-white p-7 shadow-[0_0_40px_rgba(97,135,100,0.08)] backdrop-blur-xl dark:border-[#2f3b32] dark:bg-[#1f2320] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Let&apos;s connect</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-foreground dark:text-[#f5f5ef] sm:text-4xl">Get in touch</h2>
              <p className="mt-4 max-w-xl text-sm leading-8 text-muted dark:text-[#c7d2c3] sm:text-base">
                Interested in a polished website, a thoughtful visual identity, or a creative web build? I&apos;d love to hear about it.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "Email", value: "anzanoralex@gmail.com", href: "mailto:anzanoralex@gmail.com", icon: "✉️" },
                { label: "Facebook", value: "@izumi.uchiha.547", href: "https://www.facebook.com/izumi.uchiha.547/", icon: "f" },
                { label: "Instagram", value: "@lex_anzano", href: "https://www.instagram.com/lex_anzano/", icon: "📷" },
                { label: "GitHub", value: "@Rarexu15", href: "https://github.com/Rarexu15", icon: "⌘" },
                { label: "LinkedIn", value: "Ralex Anzano", href: "https://www.linkedin.com/in/ralex-anzano", icon: "in" },
                { label: "Phone", value: "Upon request", href: "#", icon: "📞" },
              ].map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined} className="rounded-[1.25rem] border border-surface-border/70 bg-[#F9FCF6] p-4 transition hover:-translate-y-1 hover:border-accent dark:border-[#3b493f] dark:bg-[#2a312b]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-lg font-semibold text-accent">{link.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-foreground dark:text-[#f5f5ef]">{link.label}</p>
                      <p className="text-sm text-muted dark:text-[#c7d2c3]">{link.value}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER — part of the contact section so scrolling to the bottom keeps "Contact" highlighted in the nav */}
        <footer className="mt-10 text-center text-sm text-muted dark:text-[#c7d2c3]">
          <p>© 2026 Ralex L. Anzano · Built with <span className="font-semibold text-accent">Next.js</span>, <span className="font-semibold text-accent">Tailwind CSS</span>, and <span className="font-semibold text-accent">Claude AI</span></p>
        </footer>
      </section>

      {/* BACK TO TOP */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#618764] text-2xl font-semibold text-white shadow-[0_10px_30px_rgba(97,135,100,0.28)] transition-all duration-300 hover:scale-105 ${showBackToTop ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      >
        ↑
      </button>

    </main>
  );
}