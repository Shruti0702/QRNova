import Link from "next/link";
import { QrCode } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2"
        >
          <QrCode className="h-7 w-7" />

          <span className="text-xl font-bold">
            QRNova
          </span>
        </Link>


        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">


          <Link
            href="/"
            className="transition hover:text-blue-600"
          >
            Home
          </Link>


          <Link
            href="/about"
            className="transition hover:text-blue-600"
          >
            About
          </Link>


          <Link
            href="/contact"
            className="transition hover:text-blue-600"
          >
            Contact
          </Link>


        </nav>

      </div>
    </header>
  );
}