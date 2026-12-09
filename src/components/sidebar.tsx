"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { nav } from "@/components/nav";
import { LinkIcon } from "@/components/icons";
import { Window, WindowButtons } from "@/components/window";
import { ThemeFlip, ThemeSwitch } from "@/components/theme-switch";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

// Which section is on screen right now (home page only).
function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : null;
}

// Keyboard shortcuts: press 1–6 to jump to a section.
function useShortcuts() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      const item = nav.find((n) => n.key === e.key);
      if (!item) return;
      if (pathname === "/") {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${item.id}`);
      } else {
        router.push(`/#${item.id}`);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname, router]);
}

// What's inside menu.exe. Used on desktop (sidebar) and phone (slide-out menu).
function MenuContent({ onNavigate }: { onNavigate?: () => void }) {
  const active = useActiveSection();
  const findMe = portfolio.links.filter(
    (l) => ["github", "linkedin", "email"].includes(l.type) && l.url.trim() !== ""
  );

  return (
    <div className="flex h-full flex-col gap-1 p-3">
      <Link href="/" onClick={onNavigate} className="font-sig px-1 pb-3 text-3xl leading-none">
        {portfolio.nickname ?? portfolio.name.split(" ")[0]} {portfolio.name.split(" ").slice(-1)}
      </Link>

      <nav aria-label="Main" className="flex flex-col gap-0.5">
        {nav.map((item) => {
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "label-mono flex items-center justify-between px-2 py-1.5 text-xs transition-colors",
                isActive ? "bg-ink text-paper" : "hover:bg-paper-2"
              )}
            >
              <span>
                <span className="inline-block w-3">{isActive ? "▸" : ""}</span>
                {item.label}
              </span>
              <span className={cn("text-[10px]", !isActive && "text-muted-foreground")}>{item.key}</span>
            </Link>
          );
        })}
      </nav>

      <p className="label-mono text-muted-foreground mt-5 px-2 text-[10px]">Find me</p>
      <ul className="flex flex-col gap-0.5">
        {findMe.map((l) => {
          const external = l.url.startsWith("http");
          return (
            <li key={l.type}>
              <a
                href={l.url}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="label-mono hover:bg-paper-2 flex items-center gap-2 px-2 py-1.5 text-xs underline-offset-4 hover:underline"
              >
                <LinkIcon type={l.type} className="size-3.5" />
                {l.label}
                {external && <span aria-hidden="true">↗</span>}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <p className="label-mono text-muted-foreground hidden px-1 text-[10px] md:block">
          Tip: press 1–6 to jump
        </p>
        <ThemeSwitch />
      </div>
    </div>
  );
}

// Desktop and tablet: menu.exe window on the left.
export function Sidebar() {
  useShortcuts();
  return (
    <aside className="sticky top-0 hidden h-dvh p-4 pr-0 md:block">
      <Window title="menu.exe" className="h-full" shadow>
        <MenuContent />
      </Window>
    </aside>
  );
}

// Phone: sasha_israel.exe title bar at the top, menu slides in from the right.
export function MobileBar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-paper sticky top-0 z-40 p-3 md:hidden">
      <div className="box shadow-hard titlebar !py-1">
        <Link href="/" className="truncate">
          {(portfolio.nickname ?? "me").toLowerCase()}_{portfolio.name.split(" ").slice(-1)[0].toLowerCase()}.exe
        </Link>
        <div className="flex items-center gap-1">
          <ThemeFlip />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className="grid size-7 cursor-pointer place-items-center">
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-paper w-[85%] gap-0 border-l-2 p-0 [&>button]:hidden">
              <div className="titlebar">
                <SheetTitle className="text-paper label-mono text-[11px] font-normal">menu.exe</SheetTitle>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="cursor-pointer">
                  <WindowButtons />
                </button>
              </div>
              <MenuContent onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
