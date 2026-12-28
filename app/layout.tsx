import type { Metadata } from "next";
import { Salsa } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const salsa = Salsa({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-salsa",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muazalmuttaki.vercel.app"),
  title: {
    default: "Muaz Al Muttaki | Frontend Web Developer",
    template: "%s | Muaz Al Muttaki",
  },
  description:
    "Portfolio of Muaz Al Muttaki — Frontend Web Developer building fast, responsive web applications with Next.js, React, TypeScript, and Tailwind CSS.",
  keywords: [
    "Muaz Al Muttaki",
    "Frontend Web Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer Bangladesh",
  ],
  authors: [{ name: "Muaz Al Muttaki", url: "https://muazalmuttaki.vercel.app" }],
  creator: "Muaz Al Muttaki",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muazalmuttaki.vercel.app",
    siteName: "Muaz Al Muttaki",
    title: "Muaz Al Muttaki | Frontend Web Developer",
    description:
      "Frontend Web Developer building modern, responsive web experiences with Next.js, React, TypeScript, and Tailwind CSS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muaz Al Muttaki | Frontend Web Developer",
    description:
      "Frontend Web Developer building modern, responsive web experiences with Next.js, React, TypeScript, and Tailwind CSS.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={salsa.variable}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
