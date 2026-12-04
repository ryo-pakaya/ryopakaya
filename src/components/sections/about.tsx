
"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  Code2,
  Compass,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const identities = [
  {
    number: "01",
    title: "The Engineer",
    description:
      "I turn ideas into digital experiences. Building applications, solving problems, and exploring how technology can make things better.",
    detail: "TECHNOLOGY / DEVELOPMENT",
    icon: Code2,
  },
  {
    number: "02",
    title: "The Creator",
    description:
      "I enjoy telling stories, creating content, and sharing perspectives through videos, visuals, and everyday experiences.",
    detail: "STORYTELLING / CONTENT",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "The Explorer",
    description:
      "Curiosity keeps me moving. I love learning new things, experimenting with ideas, and discovering possibilities beyond my comfort zone.",
    detail: "CURIOSITY / EXPERIMENTS",
    icon: Compass,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Section heading */}
        <div className="mb-20 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            02 / The Person Behind
          </span>

          <Sparkles size={19} className="text-accent" />
        </div>

        {/* Main statement */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]"
        >
          <div>
            <motion.h2
              variants={itemVariants}
              className="font-display text-[clamp(3rem,7vw,7rem)] font-bold leading-[0.95] tracking-[-0.065em]"
            >
              NOT JUST
              <br />
              WHAT I DO.
              <br />
              <span className="text-accent">WHO I AM</span>
              <br />
              BECOMING<span className="text-accent">.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-end lg:pb-3"
          >
            <span className="mb-5 text-xs uppercase tracking-[0.2em] text-muted">
              A little introduction
            </span>

            <p className="text-lg leading-8 text-foreground sm:text-xl">
              Hey, I&apos;m Ryo Pakaya. A Software Engineer and Content
              Creator based in Indonesia.
            </p>

            <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
              I spend my days building digital experiences, exploring
              creative ideas, and documenting little pieces of life
              along the way.
            </p>

            <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
              I believe life is more interesting when we keep learning,
              creating, and trying things we have never done before.
            </p>

            <div className="mt-8 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
              <span className="size-2 rounded-full bg-accent" />
              Always a work in progress
            </div>
          </motion.div>
        </motion.div>

        {/* Identity cards */}
        <div className="mt-32">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                Different sides, one person
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                A little bit of everything.
              </h3>
            </div>

            <span className="hidden font-mono text-xs text-muted sm:block">
              03 IDENTITIES
            </span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {identities.map((identity) => {
              const Icon = identity.icon;

              return (
                <motion.article
                  key={identity.number}
                  variants={itemVariants}
                  whileHover={{ y: -7 }}
                  className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-accent/50 sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-muted">
                      / {identity.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-accent transition-transform duration-300 group-hover:rotate-12"
                    />
                  </div>

                  <div>
                    <h4 className="font-display text-3xl font-bold tracking-tight">
                      {identity.title}
                    </h4>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      {identity.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-[10px] font-medium tracking-[0.15em] text-muted">
                      {identity.detail}
                    </span>

                    <ArrowDownRight
                      size={18}
                      className="text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    />
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Personal philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 border-y border-border py-12 sm:py-16"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted">
            A personal reminder
          </span>

          <p className="mt-6 max-w-5xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            &ldquo;Life is too interesting to be defined by just one
            thing.&rdquo;
          </p>

          <div className="mt-8 flex items-center justify-between">
            <span className="text-xs text-muted">
              — Ryo Pakaya
            </span>

            <span className="text-xs font-mono text-accent">
              KEEP EXPLORING.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
