"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Work" },
  { href: "/skills", label: "Skills" },
  { href: "/certifications", label: "Certifications" },
  { href: "/beyond-work", label: "Beyond Work" },
  { href: "/updates", label: "Journal" },
  { href: "/resume", label: "Resume" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [iconFailed, setIconFailed] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="group relative flex items-center gap-2.5 font-display text-lg font-bold tracking-tight" aria-label="Home">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-brand-gradient text-xs font-bold text-white"
          >
            {iconFailed ? (
              "AG"
            ) : (
              <img
                src="/mascot-icon.png"
                alt=""
                onError={() => setIconFailed(true)}
                className="h-full w-full scale-125 object-cover"
              />
            )}
          </span>
          <svg
            aria-hidden
            viewBox="0 0 120 24"
            className="pointer-events-none absolute -inset-x-2 -inset-y-2 hidden opacity-0 transition-opacity duration-700 group-hover:opacity-60 dark:block"
          >
            <circle cx="8" cy="4" r="1.2" className="fill-accent" />
            <circle cx="30" cy="20" r="1" className="fill-accent" />
            <circle cx="95" cy="3" r="1.1" className="fill-accent" />
            <circle cx="112" cy="18" r="1" className="fill-accent" />
            <path d="M8 4 L30 20 M95 3 L112 18" stroke="hsl(var(--accent))" strokeWidth="0.5" strokeOpacity="0.5" />
          </svg>
          Arul <span className="text-gradient">Gilbert</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-md px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors hover:text-foreground",
                pathname === l.href ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact">
            <Button size="sm" className="ml-2">Contact</Button>
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Open menu" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background md:hidden" aria-label="Mobile navigation">
          <div className="container flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="px-3 py-3">
              <Button size="sm" className="w-full">Contact</Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
