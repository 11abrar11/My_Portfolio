import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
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
      className={`${spaceGrotesk.variable} ${manrope.variable} ${cormorant.variable} ${hallrack.variable} antialiased dark`}
    >
      <body className="min-h-screen flex flex-col font-sans selection:bg-blue-500/30">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
