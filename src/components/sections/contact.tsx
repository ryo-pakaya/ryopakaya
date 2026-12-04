"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { SiFacebook, SiInstagram, SiThreads, SiTiktok } from "react-icons/si";
import type { IconType } from "react-icons";

type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: IconType;
};

const personalLinks: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@ryo.pakaya",
    href: "https://www.instagram.com/ryo.pakaya/",
    icon: SiInstagram,
  },
  {
    label: "Threads",
    handle: "@ryo.pakaya",
    href: "https://www.threads.net/@ryo.pakaya",
    icon: SiThreads,
  },
  {
    label: "TikTok",
    handle: "@ryo.pakaya",
    href: "https://www.tiktok.com/@ryo.pakaya",
    icon: SiTiktok,
  },
];

const storytellingLinks: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@ceritaryo",
    href: "https://www.instagram.com/ceritaryo/",
    icon: SiInstagram,
  },
  {
    label: "TikTok",
    handle: "@ceritaryo",
    href: "https://www.tiktok.com/@ceritaryo",
    icon: SiTiktok,
  },
  {
    label: "Facebook",
    handle: "ceritaryo",
    href: "https://www.facebook.com/ceritaryo",
    icon: SiFacebook,
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

function SocialGroup({ title, links }: { title: string; links: SocialLink[] }) {
  return (
    <motion.div variants={itemVariants}>
      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h3>

      <ul className="mt-4">
        {links.map(({ label, handle, href, icon: Icon }) => (
          <li key={href} className="border-border border-t">
            <motion.a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} ${handle} (opens in a new tab)`}
              whileHover={{ x: 4 }}
              className="group hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-background flex min-h-14 items-center justify-between gap-3 py-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span className="flex items-center gap-3">
                <Icon size={17} className="shrink-0" aria-hidden="true" />
                <span className="font-medium">{label}</span>
                <span className="text-muted text-xs">{handle}</span>
              </span>
              <ArrowUpRight
                size={16}
                className="text-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </li>
        ))}
        <li className="border-border border-t" aria-hidden="true" />
      </ul>
    </motion.div>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-border relative scroll-mt-24 overflow-hidden border-t"
    >
      <div
        aria-hidden="true"
        className="bg-accent/10 pointer-events-none absolute -top-32 -right-32 size-80 rounded-full blur-3xl sm:size-[30rem]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20"
        >
          <div>
            <motion.span
              variants={itemVariants}
              className="text-accent text-xs font-medium tracking-[0.2em] uppercase"
            >
              05 / GET IN TOUCH
            </motion.span>

            <motion.h2
              id="contact-heading"
              variants={itemVariants}
              className="font-display mt-6 text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.065em]"
            >
              Have something
              <br />
              in mind?
              <br />
              <span className="text-accent">Let&apos;s talk.</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-muted mt-7 max-w-lg text-base leading-8 sm:text-lg"
            >
              For projects, collaborations, conversations, or just to say hello.
            </motion.p>

            <motion.a
              variants={itemVariants}
              href="mailto:hello@ryopakaya.com"
              className="group border-accent hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-background mt-10 inline-flex max-w-full items-center gap-3 border-b pb-3 text-base font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:outline-none sm:text-xl"
            >
              <Mail
                size={19}
                className="text-accent shrink-0"
                aria-hidden="true"
              />
              <span className="break-all">hello@ryopakaya.com</span>
              <ArrowUpRight
                size={18}
                className="text-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>

          <motion.div
            variants={itemVariants}
            className="grid content-end gap-10 sm:grid-cols-2 sm:gap-8 lg:pb-2"
          >
            <SocialGroup title="Personal" links={personalLinks} />
            <SocialGroup title="Storytelling" links={storytellingLinks} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
