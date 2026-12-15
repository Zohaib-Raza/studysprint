import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Make flashcard decks and study the cards you know least first.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <main className="mx-auto max-w-xl px-4 py-10">
          <h1 className="mb-8 text-3xl font-bold">StudySprint</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
