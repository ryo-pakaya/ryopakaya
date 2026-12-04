"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articles";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export function Journal() {
  const featuredArticle = articles.find((article) => article.featured);
  const otherArticles = articles.filter((article) => !article.featured);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="border-border relative scroll-mt-24 border-t"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="mb-14 flex flex-col justify-between gap-8 sm:mb-20 sm:flex-row sm:items-end"
        >
          <div>
            <motion.span
              variants={itemVariants}
              className="text-accent text-xs font-medium tracking-[0.2em] uppercase"
            >
              04 / JOURNAL
            </motion.span>
            <motion.h2
              id="journal-heading"
              variants={itemVariants}
              className="font-display mt-5 text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.065em]"
            >
              Words,
              <br />
              <span className="text-accent">to come.</span>
            </motion.h2>
          </div>

          <motion.p
            variants={itemVariants}
            className="text-muted max-w-sm text-sm leading-7 sm:pb-2 sm:text-base"
          >
            A home for future writing. All article details shown here are
            temporary placeholders until verified content is ready.
          </motion.p>
        </motion.div>

        {featuredArticle && (
          <motion.article
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
            whileHover={{ y: -4 }}
            className="group border-border grid gap-8 border-y py-6 md:grid-cols-12 md:items-center md:gap-10 md:py-8"
          >
            <div
              role="img"
              aria-label="Featured article visual placeholder"
              className="bg-surface-secondary relative flex aspect-[1.2] items-center justify-center overflow-hidden rounded-[1.5rem] md:col-span-7"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              >
                <div className="bg-accent/15 absolute -top-[18%] -right-[8%] aspect-square w-[54%] rounded-full blur-2xl sm:blur-3xl" />
                <div className="border-accent/30 absolute top-[18%] right-[21%] aspect-square w-[42%] rounded-full border" />
                <div className="border-accent/45 absolute top-[26%] right-[29%] aspect-square w-[26%] rounded-full border" />
                <span className="font-display text-foreground/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(5rem,16vw,12rem)] leading-none font-bold tracking-[-0.1em]">
                  Aa<span className="text-accent">.</span>
                </span>
                <span className="bg-accent-secondary absolute bottom-[20%] left-[22%] size-3 rounded-full sm:size-5" />
                <span className="bg-accent absolute top-[19%] left-[23%] size-2 rounded-full sm:size-3" />
              </div>

              <span className="bg-background/85 text-muted absolute right-4 bottom-4 rounded-full px-3 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase backdrop-blur-sm sm:right-5 sm:bottom-5 sm:text-[10px]">
                Featured preview placeholder
              </span>
            </div>

            <div className="flex flex-col items-start md:col-span-5 md:py-4">
              <div className="flex w-full items-center justify-between gap-4">
                <span className="text-accent text-xs font-medium tracking-[0.15em] uppercase">
                  {featuredArticle.category}
                </span>
                <span className="text-muted font-mono text-xs">
                  {featuredArticle.date}
                </span>
              </div>

              <h3 className="font-display mt-6 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {featuredArticle.title}
              </h3>

              <p className="text-muted mt-5 max-w-lg text-sm leading-7 sm:text-base">
                {featuredArticle.excerpt}
              </p>

              <div className="text-muted mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase">
                Article link coming soon
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </div>
          </motion.article>
        )}

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="flex items-start justify-between gap-4 lg:flex-col">
            <div>
              <span className="text-muted text-xs font-medium tracking-[0.2em] uppercase">
                The reading list
              </span>
              <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                More notes.
              </h3>
            </div>
            <span className="text-muted font-mono text-xs">02 / DRAFTS</span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="divide-border border-border divide-y border-y"
          >
            {otherArticles.map((article, index) => (
              <motion.article
                key={article.slug}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                className="grid gap-3 py-6 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-6 sm:py-8"
              >
                <span className="text-muted font-mono text-xs">
                  / 0{index + 2}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-accent text-[10px] font-medium tracking-[0.15em] uppercase sm:text-xs">
                      {article.category}
                    </span>
                    <span className="text-muted text-xs">/</span>
                    <span className="text-muted font-mono text-[10px] sm:text-xs">
                      {article.date}
                    </span>
                  </div>
                  <h4 className="font-display mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    {article.title}
                  </h4>
                  <p className="text-muted mt-2 max-w-2xl text-sm leading-7">
                    {article.excerpt}
                  </p>
                </div>

                <span className="text-muted mt-1 inline-flex items-center gap-1.5 text-xs sm:justify-self-end">
                  Coming soon
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
