import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container py-24 text-center">
      <div className="text-xs uppercase tracking-wider text-ink-mute">404</div>
      <h1 className="mt-2 font-display text-4xl">Yeh page nahi mila</h1>
      <p className="mt-3 text-ink-dim max-w-md mx-auto">
        Looks like you wandered off-syllabus. Let's head back home.
      </p>
      <Link href="/" className="mt-6 inline-block">
        <Button><ArrowLeft size={14} /> Back to home</Button>
      </Link>
    </div>
  );
}
