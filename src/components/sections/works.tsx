"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  year: string;
  href: string | null;
  preview: "browser" | "editorial" | "orbit";
};

const projects: Project[] = [
  {
    number: "01",
    category: "Category TBD",
    title: "Project title placeholder",
    description:
      "Temporary portfolio placeholder. Replace this copy with a verified project description.",
    technologies: ["Tech stack TBD"],
    year: "Year TBD",
    href: null,
    preview: "browser",
  },
  {
    number: "02",
    category: "Category TBD",
    title: "Project title placeholder",
    description:
      "Temporary portfolio placeholder. Replace this copy with a verified project description.",
    technologies: ["Tech stack TBD"],
    year: "Year TBD",
    href: null,
    preview: "editorial",
  },
  {
    number: "03",
    category: "Category TBD",
    title: "Project title placeholder",
    description:
      "Temporary portfolio placeholder. Replace this copy with a verified project description.",
    technologies: ["Tech stack TBD"],
    year: "Year TBD",
    href: null,
    preview: "orbit",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

function ProjectPreview({ variant }: { variant: Project["preview"] }) {
  return (
    <div
      role="img"
      aria-label="Temporary visual placeholder for a project preview"
      className="bg-surface-secondary relative flex aspect-[1.35] items-center justify-center overflow-hidden rounded-[1.5rem]"
    >
      <div
        aria-hidden="true"
        className="text-accent absolute inset-0 opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        {variant === "browser" && (
          <div className="border-border bg-surface shadow-foreground/5 absolute inset-[10%] flex flex-col overflow-hidden rounded-xl border shadow-2xl">
            <div className="border-border flex h-9 items-center gap-1.5 border-b px-4">
              <span className="bg-accent/70 size-2 rounded-full" />
              <span className="bg-muted/40 size-2 rounded-full" />
              <span className="bg-muted/25 size-2 rounded-full" />
              <span className="bg-surface-secondary ml-4 h-2 w-2/5 rounded-full" />
            </div>
            <div className="grid flex-1 grid-cols-[1.1fr_0.9fr] gap-4 p-5 sm:gap-8 sm:p-8">
              <div className="flex flex-col justify-center">
                <span className="bg-accent/20 h-2 w-1/3 rounded-full" />
                <span className="bg-foreground/75 mt-4 h-3 w-11/12 rounded-full" />
                <span className="bg-foreground/75 mt-2 h-3 w-3/4 rounded-full" />
                <span className="bg-muted/25 mt-5 h-2 w-full rounded-full" />
                <span className="bg-muted/25 mt-2 h-2 w-4/5 rounded-full" />
              </div>
              <div className="bg-accent/10 relative overflow-hidden rounded-lg">
                <div className="bg-accent/30 absolute -right-5 -bottom-8 size-28 rounded-full sm:size-40" />
                <div className="bg-accent/60 absolute top-1/4 left-1/4 size-12 rounded-full sm:size-16" />
              </div>
            </div>
          </div>
        )}

        {variant === "editorial" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="border-foreground/10 bg-background shadow-foreground/10 relative flex aspect-[1.45] w-[67%] rotate-[-5deg] items-center justify-center border shadow-xl">
              <span className="font-display text-foreground/80 text-[clamp(3rem,9vw,7rem)] leading-none font-bold tracking-[-0.09em]">
                Aa<span className="text-accent">.</span>
              </span>
              <span className="text-muted absolute top-[13%] left-[12%] font-mono text-[8px] tracking-[0.2em] sm:text-[10px]">
                TYPE / IMAGE
              </span>
              <span className="bg-accent absolute right-[12%] bottom-[14%] size-3 rounded-full sm:size-5" />
            </div>
            <div className="bg-accent/15 absolute top-[17%] right-[13%] size-12 rounded-full blur-xl sm:size-24" />
          </div>
        )}

        {variant === "orbit" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="border-accent/25 absolute aspect-square w-[56%] rounded-full border" />
            <div className="border-accent/40 absolute aspect-square w-[38%] rounded-full border" />
            <div className="bg-accent/15 absolute aspect-square w-[22%] rounded-full" />
            <div className="bg-accent absolute aspect-square w-[8%] rounded-full shadow-[0_0_40px_var(--accent)]" />
            <div className="bg-accent-secondary absolute top-[27%] right-[26%] size-3 rounded-full sm:size-5" />
            <div className="bg-accent/65 absolute bottom-[27%] left-[25%] size-2 rounded-full sm:size-3" />
          </div>
        )}
      </div>

      <span className="bg-background/85 text-muted absolute right-4 bottom-4 rounded-full px-3 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase backdrop-blur-sm sm:right-5 sm:bottom-5 sm:text-[10px]">
        Preview placeholder
      </span>
    </div>
  );
}

export function Works() {
  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="border-border relative scroll-mt-24 border-t"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="mb-14 flex flex-col justify-between gap-8 sm:mb-20 sm:flex-row sm:items-end">
          <div>
            <span className="text-accent text-xs font-medium tracking-[0.2em] uppercase">
              03 / Selected Works
            </span>
            <h2
              id="works-heading"
              className="font-display mt-5 text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.065em]"
            >
              Selected
              <br />
              <span className="text-accent">works.</span>
            </h2>
          </div>

          <p className="text-muted max-w-sm text-sm leading-7 sm:pb-2 sm:text-base">
            A space for selected projects. Project details and links are
            temporary placeholders until verified work is added.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-20"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`group ${
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                    ? "md:col-span-5 md:mt-24"
                    : "md:col-span-6"
              }`}
            >
              <ProjectPreview variant={project.preview} />

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-muted font-mono text-xs">
                  / {project.number}
                </span>
                <span className="text-muted text-[10px] font-medium tracking-[0.15em] uppercase sm:text-xs">
                  {project.category}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.title}
                </h3>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.title} (opens in a new tab)`}
                    className="border-border text-accent group-hover:border-accent group-hover:bg-accent inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:text-white"
                  >
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-muted inline-flex min-h-10 items-center gap-1.5 text-xs">
                    Link to be added
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                )}
              </div>

              <p className="text-muted mt-3 max-w-xl text-sm leading-7">
                {project.description}
              </p>

              <div className="border-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border-border text-muted rounded-full border px-3 py-1.5 text-[10px] tracking-wide sm:text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <span className="text-muted font-mono text-xs">
                  {project.year}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
