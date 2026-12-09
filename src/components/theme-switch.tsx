"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

const options = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Auto" },
];

// Light / Dark / Auto switch at the bottom of menu.exe.
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="box label-mono flex text-[11px]" role="radiogroup" aria-label="Color theme">
      {options.map((o) => {
        const active = mounted && theme === o.value;
        return (
          <button
            key={o.value}
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(o.value)}
            className={cn(
              "flex-1 cursor-pointer py-1 transition-colors",
              active ? "bg-ink text-paper" : "hover:bg-paper-2"
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

// Small one-button version for the phone top bar: flips light ↔ dark.
export function ThemeFlip() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between day and night mode"
      className="grid size-7 cursor-pointer place-items-center"
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
    </button>
  );
}
