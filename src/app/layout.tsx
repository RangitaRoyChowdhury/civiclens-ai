import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "CivicLens AI — Civic Intelligence Platform",
  description: "AI-powered civic issue reporting and management platform with computer vision, geospatial mapping, and intelligent work order generation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="antialiased min-h-screen text-[#1f2937]">
        <Navbar />
        <main className="min-h-[calc(100vh-64px)] transition-all duration-300">
          {/* Unified maximum layout grid container with generous margins and padding */}
          <div className="max-w-[1440px] mx-auto px-8 md:px-12 lg:px-16 py-10 md:py-16">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
