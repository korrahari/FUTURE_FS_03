import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Toast from "../components/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurora Coffee Co. - AI-Powered Coffee Experience",
  description: "Reimagining coffee for the digital age. Experience AI-powered recommendations, instant mobile ordering, and premium rewards at Aurora Coffee Co.",
  keywords: ["coffee", "AI coffee", "premium coffee", "mobile ordering", "coffee shop"],
  authors: [{ name: "Aurora Coffee Co." }],
  openGraph: {
    title: "Aurora Coffee Co. - AI-Powered Coffee Experience",
    description: "Reimagining coffee for the digital age with AI technology",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toast />
      </body>
    </html>
  );
}
