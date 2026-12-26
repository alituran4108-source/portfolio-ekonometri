import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ali Turan | Akademik ve Analitik Portfolyo",
  description: "R ile Ekonometri final ödevi kapsamında hazırlanan çift dilli (TR/EN) portfolyo sitesi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-white text-slate-800 antialiased font-sans">{children}</body>
    </html>
  );
}
