"use client";

import Image from "next/image";
import { useState } from "react";
import { experience } from "../src/data/experience";
import { projects } from "../src/data/projects";

export default function Home() {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const handleImageError = (index: number) => {
    setFailedImages((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden px-6 py-20 sm:px-8 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,31,61,0.16),_transparent_32%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:72px_72px]" />

      <section className="relative mx-auto w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-surface/70 p-8 shadow-[0_0_80px_rgba(255,31,61,0.16)] backdrop-blur-xl sm:p-12 lg:p-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-6 inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              Available for select product work
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-7xl">
              Hi, I’m{" "}
              <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
                Ralex L. Anzano
              </span>
              .
            </h1>

            <p className="mt-5 text-lg font-medium uppercase tracking-[0.25em] text-accent sm:text-xl">
              Web Developer
            </p>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl">
              BSIT student at World Citi Colleges Antipolo, Dean’s Lister since
              2022, building client-approved WordPress sites and blending UI/UX
              design with digital illustration.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-accent-soft focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-background"
              >
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center rounded-full border border-surface-border bg-background/70 px-6 py-3 text-sm font-semibold text-foreground transition duration-200 hover:border-accent/60 hover:text-accent"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-surface-border/70 bg-background/70 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted">
              Current focus
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-foreground/90">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                <span>WordPress development with PHP, UI/UX, and client-focused delivery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                <span>Web projects grounded in clean structure, usability, and functionality</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                <span>Visual design experience spanning illustration, branding, and interface work</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className="relative mx-auto mt-10 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-surface/70 p-8 shadow-[0_0_80px_rgba(255,31,61,0.10)] backdrop-blur-xl sm:p-12 lg:p-16">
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
            A sample of product and platform work built with performance, clarity,
            and long-term maintainability in mind.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border/70 bg-background/70"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-surface-border/70 bg-gradient-to-br from-accent/20 via-background to-surface">
                {!failedImages[index] ? (
                  <Image
                    src={project.imagePath}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    onError={() => handleImageError(index)}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-accent/30 via-surface to-background" />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <span className="text-sm uppercase tracking-[0.2em] text-accent">
                    {project.year}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {project.links && project.links.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-accent-soft"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="mt-6 inline-flex w-fit rounded-full border border-surface-border/70 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
                    Case Study
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="relative mx-auto mt-10 w-full max-w-6xl rounded-[2rem] border border-surface-border/80 bg-surface/70 p-8 shadow-[0_0_80px_rgba(255,31,61,0.10)] backdrop-blur-xl sm:p-12 lg:p-16">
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
            A track record of building product interfaces, shipping reliable web
            systems, and improving team velocity through thoughtful execution.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="rounded-2xl border border-surface-border/70 bg-background/70 p-6"
            >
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
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
