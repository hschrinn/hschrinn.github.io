"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Home,
  User,
  Briefcase,
  FolderOpen,
  Radar,
  Mail,
  Moon,
  Sun,
  Layers,
} from "lucide-react";
import { useTheme } from "next-themes";

const pages = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Expertise", href: "/expertise", icon: Layers },
  { name: "Career", href: "/career", icon: Briefcase },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Technology Radar", href: "/technology-radar", icon: Radar },
  { name: "Contact", href: "/contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function navigate(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] shadow-2xl">
            <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted-foreground)]">
              <Command.Input
                placeholder="Navigate to..."
                className="h-12 w-full border-b border-[var(--border)] bg-transparent px-4 text-sm outline-none placeholder:text-[var(--muted-foreground)]"
              />
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-[var(--muted-foreground)]">
                  No results found.
                </Command.Empty>
                <Command.Group heading="Pages">
                  {pages.map((page) => (
                    <Command.Item
                      key={page.href}
                      value={page.name}
                      onSelect={() => navigate(page.href)}
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--foreground)] aria-selected:bg-[var(--muted)]"
                    >
                      <page.icon className="h-4 w-4 text-[var(--muted-foreground)]" />
                      {page.name}
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Actions">
                  <Command.Item
                    value="Toggle theme"
                    onSelect={() => {
                      setTheme(resolvedTheme === "dark" ? "light" : "dark");
                      setOpen(false);
                    }}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--foreground)] aria-selected:bg-[var(--muted)]"
                  >
                    {resolvedTheme === "dark" ? (
                      <Sun className="h-4 w-4 text-[var(--muted-foreground)]" />
                    ) : (
                      <Moon className="h-4 w-4 text-[var(--muted-foreground)]" />
                    )}
                    Toggle theme
                  </Command.Item>
                </Command.Group>
              </Command.List>
              <div className="border-t border-[var(--border)] px-4 py-2 text-xs text-[var(--muted-foreground)]">
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px]">
                  esc
                </kbd>{" "}
                to close
              </div>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}
