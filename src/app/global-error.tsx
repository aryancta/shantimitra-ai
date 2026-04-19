"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body className="min-h-screen bg-aurora text-ink grid place-items-center">
        <div className="container py-24 text-center">
          <div className="text-xs uppercase tracking-wider text-ink-mute">Something broke</div>
          <h1 className="mt-2 font-display text-3xl">Hum thoda confused ho gaye.</h1>
          <p className="mt-3 text-ink-dim max-w-md mx-auto">{error.message || "Unknown error."}</p>
          <div className="mt-6 flex justify-center gap-2">
            <Button onClick={reset}><RotateCcw size={14} /> Try again</Button>
            <Link href="/"><Button variant="secondary">Home</Button></Link>
          </div>
        </div>
      </body>
    </html>
  );
}
