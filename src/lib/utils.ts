import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(totalSec: number) {
  const mm = Math.floor(totalSec / 60).toString().padStart(2, "0");
  const ss = Math.floor(totalSec % 60).toString().padStart(2, "0");
  return `${mm}:${ss}`;
}

export function shortDate(d: Date | string | number) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function shortTime(d: Date | string | number) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}
