"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Check, ChevronDown, Laptop, Moon, Sun } from "lucide-react";

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
] as const;

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  if (!mounted) {
    return (
      <div
        className="border-border size-10 rounded-full border"
        aria-hidden="true"
      />
    );
  }

  const currentTheme = themes.find((item) => item.value === theme) ?? themes[2];

  const Icon = currentTheme.icon;

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Color theme: ${currentTheme.label}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls="theme-menu"
        onClick={() => setMenuOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setMenuOpen(true);
          }
        }}
        className="border-border bg-surface text-foreground hover:bg-surface-secondary focus-visible:ring-accent flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <Icon size={15} aria-hidden="true" />
        <span>{currentTheme.label}</span>
        <ChevronDown
          size={14}
          className={`text-muted transition-transform ${menuOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {menuOpen && (
        <div
          id="theme-menu"
          role="menu"
          aria-label="Theme options"
          onKeyDown={(event) => {
            const items = Array.from(
              event.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role="menuitemradio"]',
              ),
            );
            const currentIndex = items.indexOf(
              document.activeElement as HTMLButtonElement,
            );

            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const offset = event.key === "ArrowDown" ? 1 : -1;
              const nextIndex =
                (currentIndex + offset + items.length) % items.length;
              items[nextIndex]?.focus();
            } else if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              const nextIndex = event.key === "Home" ? 0 : items.length - 1;
              items[nextIndex]?.focus();
            }
          }}
          className="border-border bg-surface text-foreground shadow-foreground/10 absolute top-full right-0 z-[60] mt-2 w-40 max-w-[calc(100vw-2rem)] origin-top-right rounded-xl border p-1.5 shadow-xl"
        >
          {themes.map((item) => {
            const ThemeIcon = item.icon;
            const isSelected = item.value === theme;

            return (
              <button
                key={item.value}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                autoFocus={isSelected}
                onClick={() => {
                  setTheme(item.value);
                  setMenuOpen(false);
                  triggerRef.current?.focus();
                }}
                className="hover:bg-surface-secondary focus-visible:bg-surface-secondary focus-visible:ring-accent flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <ThemeIcon size={16} aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
                {isSelected && <Check size={15} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
