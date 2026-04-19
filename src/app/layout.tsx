import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AIJudgeNotice } from "@/components/ai-judge-notice";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const noto = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-noto",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0b0b14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shantimitra.app"),
  title: {
    default: "ShantiMitra AI · Hinglish multi-agent study companion",
    template: "%s · ShantiMitra AI",
  },
  description:
    "ShantiMitra AI is a Hinglish-speaking multi-agent study companion that spots exam burnout before it breaks you — with a live reasoning trace so you can see exactly why it suggests what it does.",
  keywords: [
    "Hinglish AI",
    "exam burnout",
    "JEE NEET mental health",
    "Tele-MANAS",
    "multi-agent",
    "Gemini",
    "Groq",
    "LangGraph",
    "ShantiMitra",
  ],
  openGraph: {
    title: "ShantiMitra AI",
    description:
      "Hinglish-first multi-agent study companion that catches burnout before you do — and shows its reasoning every step of the way.",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${noto.variable}`}>
      <body className="min-h-screen bg-aurora text-ink text-hinglish antialiased">
        <AIJudgeNotice />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-brand-500 focus:px-3 focus:py-1.5 focus:text-sm"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
