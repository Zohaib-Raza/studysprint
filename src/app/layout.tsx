import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

// Designed for easy reading, which is most of what people do here.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  // Next.js has no size data for this font, so it can't make a matched fallback.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Make flashcard decks and study the cards you know least first.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={atkinson.variable}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <main className="mx-auto max-w-xl px-4 py-6 sm:py-10">
          <h1 className="mb-4 text-xl font-bold text-accent">StudySprint</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
