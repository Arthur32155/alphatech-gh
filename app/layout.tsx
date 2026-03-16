import type { Metadata } from "next";
import "../styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "AlphaTech — Intelligent Digital Solutions",
    template: "%s | AlphaTech",
  },
  description:
    "AlphaTech is a modern digital technology platform focused on intelligent digital solutions, automation systems, and modern web platforms.",
  keywords: [
    "digital solutions",
    "web development",
    "automation",
    "SaaS",
    "AlphaTech",
    "Isaac Arthur Fenyi",
    "technology platform",
  ],
  authors: [{ name: "Mr. Isaac Arthur Fenyi" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saint-hitchley.com",
    title: "AlphaTech",
    description: "Intelligent Digital Solutions & Modern Web Platforms",
    siteName: "AlphaTech",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaTech",
    description: "Intelligent Digital Solutions & Modern Web Platforms",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-brand-navy text-brand-text font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
