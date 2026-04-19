import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "brand" | "calm" | "warn" | "danger" | "info";
}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  const tones: Record<string, string> = {
    neutral: "bg-white/5 text-ink-dim border-white/10",
    brand: "bg-brand-500/10 text-brand-200 border-brand-400/30",
    calm: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
    warn: "bg-amber-400/10 text-amber-300 border-amber-400/30",
    danger: "bg-rose-500/10 text-rose-300 border-rose-400/40",
    info: "bg-sky-400/10 text-sky-300 border-sky-400/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] uppercase tracking-wider",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
