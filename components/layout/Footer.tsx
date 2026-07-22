import Link from "next/link";
import { QrCode } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-gray-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2">
            <QrCode className="h-7 w-7" />
            <span className="text-xl font-bold">QRNova</span>
          </div>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            QRNova is a free QR Code Generator that lets you create QR codes
            for websites, text, and PDF files in seconds. Your uploaded PDFs
            remain available for approximately 7 days before automatic removal.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-600">
            <li>
              <Link href="/" className="hover:text-black">
                Home
              </Link>
            </li>

            <li>
              <Link href="/qr-generator" className="hover:text-black">
                QR Generator
              </Link>
            </li>

            

            <li>
              <Link href="/contact" className="hover:text-black">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Legal
          </h3>

          <ul className="space-y-3 text-gray-600">
            <li>
              <Link href="/about" className="hover:text-black">
                About Us
              </Link>
            </li>

            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-black"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link href="/terms" className="hover:text-black">
                Terms & Conditions
              </Link>
            </li>

            <li>
              <Link href="/disclaimer" className="hover:text-black">
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} QRNova. All rights reserved.
      </div>
    </footer>
  );
}