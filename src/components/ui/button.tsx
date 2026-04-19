import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref,
) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";
  const variants: Record<string, string> = {
    primary:
      "bg-brand-500 text-white hover:bg-brand-400 shadow-[0_8px_24px_-12px_rgba(131,71,255,0.7)]",
    secondary:
      "bg-bg-card text-ink border border-white/10 hover:border-brand-400/50 hover:bg-bg-soft",
    ghost: "text-ink-dim hover:text-ink hover:bg-white/5",
    danger: "bg-accent-danger text-white hover:bg-rose-500",
    outline: "border border-white/15 text-ink hover:border-brand-400/50 hover:bg-white/5",
  };
  const sizes: Record<string, string> = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
    icon: "h-9 w-9 p-0",
  };
  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
});
