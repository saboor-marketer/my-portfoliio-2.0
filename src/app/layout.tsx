import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Abdul Saboor Younas | Frontend AI Engineer & Founder @SKA Community",
    template: "%s | Abdul Saboor Younas — Frontend AI Engineer",
  },
  description:
    "Portfolio of Abdul Saboor Younas — Frontend AI Engineer, Frontend Developer, and Founder & CEO of SKA Community. Building web experiences that drive real impact with React and AI.",
  keywords: [
    "Abdul Saboor Younas",
    "Frontend AI Engineer",
    "Frontend Developer",
    "SKA Community",
    "React Developer",
    "Next.js Developer",
    "Anthropic Claude Certified",
    "Web Performance",
    "TypeScript",
  ],
  authors: [{ name: "Abdul Saboor Younas" }],
  creator: "Abdul Saboor Younas",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abdulsabooryounas.com",
    title: "Abdul Saboor Younas | Frontend AI Engineer",
    description:
      "Building web experiences that drive real impact with REACT & AI. Founder & CEO of SKA Community.",
    siteName: "Abdul Saboor Younas Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Saboor Younas | Frontend AI Engineer",
    description: "Building web experiences that drive real impact with REACT & AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#111111] text-[#ffffff] min-h-screen flex flex-col antialiased selection:bg-[#c22908] selection:text-white">
        <Navbar />
        <main className="flex-grow pt-[72px] sm:pt-[76px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
