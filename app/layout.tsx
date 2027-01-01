import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import "./globals.css";

const sans = localFont({ src: "../fonts/sans.woff2", weight: "100 900", variable: "--font-sans" });
const serif = localFont({ src: "../fonts/serif.woff2", weight: "200 800", variable: "--font-serif" });

export const metadata: Metadata = {
  title: { default: "Kunal Koli, designer", template: "%s, Kunal Koli" },
  description:
    "I’m a UI/UX designer who started in frontend, so I know what my designs cost to build. I’ve shipped 30+ products and websites.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <noscript>
          <style>{".reveal .ch,.scrub .ch,.band{opacity:1!important}"}</style>
        </noscript>
        <div className="rule" aria-hidden="true" />
        <Motion>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </Motion>
      </body>
    </html>
  );
}
