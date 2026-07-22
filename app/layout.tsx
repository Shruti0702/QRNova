import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qrnova.in"),
  title: {
    default: "QRNova | Free QR Code Generator",
    template: "%s | QRNova",
  },
  description:
    "Generate beautiful QR Codes online for free. Create QR codes for websites, text and PDF files with QRNova.",
  keywords: [
    "QR Code Generator",
    "Free QR Code",
    "QRNova",
    "QR Generator",
    "Online QR Code",
  ],
  openGraph: {
    title: "QRNova",
    description: "Create beautiful QR Codes online for free.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}