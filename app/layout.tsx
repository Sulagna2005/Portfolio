import type { Metadata } from "next";

import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";

import SmoothScroll from "./SmoothScroll";

import "./style.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sulagna Bhattacharya • Portfolio",

  description:
    "Computer Science Undergraduate & Aspiring Software Developer. Explore my projects, technical skills, experience and engineering journey.",

  authors: [
    {
      name: "Sulagna Bhattacharya",
    },
  ],

  keywords: [
    "Sulagna Bhattacharya",
    "Portfolio",
    "Computer Science",
    "Software Development",
    "Full Stack Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Brainware University",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${bodoni.variable}
        ${cormorant.variable}
        ${manrope.variable}
        ${jetbrainsMono.variable}
      `}
    >
      <body>
        {/* Universal smooth scrolling */}

        <SmoothScroll />

        {/* Animated galaxy background */}

        <div
          className="galaxy-background"
          aria-hidden="true"
        >
          <div className="nebula nebula-primary" />

          <div className="nebula nebula-secondary" />

          <div className="stars stars-small" />

          <div className="stars stars-medium" />

          <div className="stars stars-large" />
        </div>

        {/* Portfolio */}

        <div className="portfolio-container">
          {children}
        </div>
      </body>
    </html>
  );
}