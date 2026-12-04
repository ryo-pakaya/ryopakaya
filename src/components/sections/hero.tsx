"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Text content */}
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.12 }}
            className="relative z-10"
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <span className="border-border inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase">
                <span className="bg-accent size-2 rounded-full" />
                Software Engineer
              </span>

              <span className="text-muted text-xs">& Content Creator</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.84] font-bold tracking-[-0.075em]"
            >
              HELLO,
              <br />
              I&apos;M RYO<span className="text-accent">.</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="font-display mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-2xl font-semibold tracking-tight sm:text-4xl"
            >
              <span>I BUILD.</span>
              <span className="text-muted">I CREATE.</span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="text-muted mt-8 max-w-lg text-base leading-8 sm:text-lg"
            >
              I build digital experiences, create content, and explore ideas
              that connect technology with everyday life.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#works"
                className="group bg-accent focus-visible:ring-offset-background inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold text-[#17191d] transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#17191d] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Explore my works
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#about"
                className="border-border hover:bg-surface-secondary inline-flex items-center gap-2 rounded-full border px-6 py-4 text-sm font-semibold transition-colors"
              >
                More about me
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="bg-accent absolute -top-4 -right-4 z-10 hidden rounded-full px-5 py-3 text-xs font-bold tracking-wider text-white uppercase sm:block">
              THIS IS RYO!
            </div>

            <div className="bg-surface-secondary relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/profile/ryo-portrait.png"
                alt="Ryo Pakaya standing on a city street at night"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="text-muted flex items-center gap-2 text-sm">
                <MapPin size={15} className="text-accent" />
                Bekasi, Indonesia
              </div>

              <span className="text-muted font-mono text-xs">
                01 / INTRODUCTION
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="border-border mt-20 flex items-center justify-between border-t pt-6"
        >
          <span className="text-muted text-xs tracking-[0.2em] uppercase">
            A LITTLE BIT OF EVERYTHING
          </span>

          <a
            href="#about"
            aria-label="Scroll to about section"
            className="border-border hover:bg-accent flex size-11 items-center justify-center rounded-full border transition-colors hover:text-white"
          >
            <ArrowDown size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
