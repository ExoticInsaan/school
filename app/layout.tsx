import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Mushkan Residential Gyan Jyoti Public School",
  description:
    "Mushkan Residential Gyan Jyoti Public School, Baheliya Bigha, Tekari, Gaya, Bihar. Nursery to 8th, English & Hindi medium, with separate hostels for boys and girls. Admission is going on.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" />
      </head>
      <body className="bg-white font-sans text-slate-900 antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
