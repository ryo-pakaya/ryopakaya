
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Laptop, Moon, Sun } from "lucide-react";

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

  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  if (!mounted) {
    return (
      <div
        className="size-10 rounded-full border border-border"
        aria-hidden="true"
      />
    );
  }

  const currentTheme =
    themes.find((item) => item.value === theme) ?? themes[2];

  const Icon = currentTheme.icon;

  return (
    <div className="relative">
      <select
        aria-label="Choose color theme"
        value={theme ?? "system"}
        onChange={(event) => setTheme(event.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-full border border-border bg-surface pl-3 pr-9 text-sm text-foreground outline-none transition-colors hover:bg-surface-secondary focus-visible:ring-2 focus-visible:ring-accent"
      >
        {themes.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <Icon
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
      />
    </div>
  );
}
