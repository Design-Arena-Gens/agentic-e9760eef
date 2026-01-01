import type { Metadata } from "next";
import { Shrikhand, Work_Sans } from "next/font/google";
import "./globals.css";

const headline = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
});

const body = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Morries Wig Shop",
  description:
    "Step into a glam 70s-inspired experience at Morries Wig Shop. Discover statement wigs, Dunks pick of the week, and must-have accessories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headline.variable} ${body.variable}`}>
        {children}
      </body>
    </html>
  );
}
