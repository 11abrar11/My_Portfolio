import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const hallrack = localFont({
  src: "./fonts/Hallrack.otf",
  variable: "--font-hallrack",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mohammedabrarhussain.com"),
  title: "Mohammed Abrar Hussain | AI & Software Engineer",
  description:
    "Portfolio of Mohammed Abrar Hussain — building end-to-end AI products from PRD to live deployment, combining product engineering, full-stack systems, and LLM orchestration.",
  keywords: [
    "AI Engineer",
    "Software Engineer",
    "Full Stack",
    "Next.js",
    "FastAPI",
    "Mohammed Abrar Hussain",
    "11abrar11",
    "LLM Orchestration",
    "Portfolio",
  ],
  authors: [{ name: "Mohammed Abrar Hussain" }],
  openGraph: {
    title: "Mohammed Abrar Hussain | AI & Software Engineer",
    description:
      "Building end-to-end AI products from PRD to live deployment—combining product engineering, full-stack systems, and LLM orchestration.",
    type: "website",
    url: "https://www.mohammedabrarhussain.com",
    siteName: "Mohammed Abrar Hussain Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Abrar Hussain | AI & Software Engineer",
    description:
      "Building end-to-end AI products from PRD to live deployment.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${hallrack.variable} antialiased dark`}
    >
      <body className="min-h-screen flex flex-col font-sans selection:bg-blue-500/30">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
