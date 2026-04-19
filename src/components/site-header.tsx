"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Heart, Menu, Settings, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/session", label: "Study Session" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/interventions", label: "Interventions" },
  { href: "/about", label: "About" },
  { href: "/settings", label: "Settings" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-bg/70 backdrop-blur supports-[backdrop-filter]:bg-bg/60">
      <div className="container flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-base font-semibold text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/15 text-brand-300">
            <Heart size={14} fill="currentColor" />
          </span>
          ShantiMitra <span className="text-brand-300">AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm transition",
                  active ? "bg-white/5 text-ink" : "text-ink-dim hover:text-ink hover:bg-white/5",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link href="/session">
            <Button size="sm">
              <Sparkles size={14} /> Start Session
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-ink-dim"
          onClick={() => setOpen((s) => !s)}
          aria-label="Open menu"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-white/5">
          <div className="container flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink-dim hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/session" onClick={() => setOpen(false)}>
              <Button className="mt-2 w-full" size="md">
                <Activity size={14} /> Start a session
              </Button>
            </Link>
            <Link href="/settings" onClick={() => setOpen(false)} className="mt-2 text-xs text-ink-mute hover:text-ink">
              <Settings size={12} className="inline mr-1" /> API key settings
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
