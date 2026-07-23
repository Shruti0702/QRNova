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
    default: "QRNova - Free QR Code Generator",
    template: "%s | QRNova",
  },

  description:
    "Generate free QR Codes online for URLs, text and PDF files. Customize colors, upload logos, and download high-quality QR codes instantly with QRNova.",

  keywords: [
    "QR Code Generator",
    "Free QR Code Generator",
    "QRNova",
    "QR Code Maker",
    "Website QR Code",
    "Text QR Code",
    "PDF QR Code",
    "Custom QR Code",
    "Online QR Generator",
    "QR Code with Logo",
  ],

  authors: [
    {
      name: "QRNova",
    },
  ],

  creator: "QRNova",

  publisher: "QRNova",

  alternates: {
    canonical: "https://qrnova.in",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "QRNova - Free QR Code Generator",
    description:
      "Generate free QR Codes online with logo support, color customization and instant download.",

    url: "https://qrnova.in",

    siteName: "QRNova",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QRNova",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "QRNova - Free QR Code Generator",
    description:
      "Create beautiful QR Codes for websites, text and PDF files.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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