import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-border border-t px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#top"
          className="font-display focus-visible:ring-accent focus-visible:ring-offset-background w-fit text-xl font-bold tracking-tight focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:outline-none"
        >
          RYO PAKAYA<span className="text-accent">®</span>
        </a>

        <p className="text-muted text-sm">
          Made with curiosity. © {currentYear} Ryo Pakaya.
        </p>

        <a
          href="#top"
          className="group hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-background inline-flex w-fit items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:outline-none"
        >
          Back to top
          <ArrowUp
            size={16}
            className="transition-transform group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
