"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type Toast = { id: string; title: string; body?: string; tone?: "info" | "ok" | "warn" | "error" };

let pushFn: ((t: Omit<Toast, "id">) => void) | null = null;

export function toast(t: Omit<Toast, "id">) {
  pushFn?.(t);
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);

  useEffect(() => {
    pushFn = (t) => {
      const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setItems((prev) => [...prev, { id, ...t }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((x) => x.id !== id));
      }, 4000);
    };
    return () => {
      pushFn = null;
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4">
      {items.map((it) => (
        <div
          key={it.id}
          className={cn(
            "pointer-events-auto w-full max-w-sm rounded-xl border p-3 shadow-soft animate-fade-in surface",
            it.tone === "ok" && "border-emerald-400/30",
            it.tone === "warn" && "border-amber-400/30",
            it.tone === "error" && "border-rose-400/30",
          )}
        >
          <div className="text-sm font-medium text-ink">{it.title}</div>
          {it.body ? <div className="mt-1 text-xs text-ink-dim">{it.body}</div> : null}
        </div>
      ))}
    </div>
  );
}
