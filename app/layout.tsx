import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gyan Jyoti Public School | Mushkan Residential",
  description:
    "Mushkan Residential Gyan Jyoti Public School, Nursery to 8th, English & Hindi medium. Admission is going on.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
