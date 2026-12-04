import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section
          id="about"
          className="border-border border-t px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <span className="text-accent text-xs tracking-[0.2em] uppercase">
              02 / About
            </span>
            <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              More than just a job title.
            </h2>
          </div>
        </section>

        <section
          id="works"
          className="border-border border-t px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <span className="text-accent text-xs tracking-[0.2em] uppercase">
              03 / Selected Works
            </span>
            <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Things I&apos;ve built.
            </h2>
          </div>
        </section>

        <section
          id="journal"
          className="border-border border-t px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <span className="text-accent text-xs tracking-[0.2em] uppercase">
              04 / Journal
            </span>
            <h2 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Thoughts & stories.
            </h2>
          </div>
        </section>

        <footer
          id="contact"
          className="border-border border-t px-5 py-16 sm:px-8 lg:px-12"
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <span className="font-display text-xl font-bold">RYO PAKAYA®</span>

            <p className="text-muted text-sm">
              Made with curiosity. © 2026 Ryo Pakaya.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
