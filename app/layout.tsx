import type { Metadata } from "next";
import { Geist, Libre_Franklin } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const libre = Libre_Franklin({
  variable: "--font-libre",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "New York’s Budget, Explained | NY · FYI",
  description: "A visual guide to where New York State's money comes from, where it goes, and what the official outlook means.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${libre.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
