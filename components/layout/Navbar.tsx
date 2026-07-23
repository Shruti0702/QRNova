"use client";

import Link from "next/link";
import { useState } from "react";
import {
  QrCode,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <QrCode className="h-7 w-7" />

          <span className="text-xl font-bold">
            QRNova
          </span>
        </Link>


        {/* Desktop Navigation */}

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


        {/* Mobile Menu Button */}

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >

          {
            menuOpen
              ? <X size={26} />
              : <Menu size={26} />
          }

        </button>

      </div>


      {/* Mobile Navigation */}

      {
        menuOpen && (

          <div className="border-t bg-white md:hidden">

            <nav className="flex flex-col px-6 py-4">

              <Link
                href="/"
                className="py-3 transition hover:text-blue-600"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>

              <Link
                href="/about"
                className="py-3 transition hover:text-blue-600"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>

              <Link
                href="/contact"
                className="py-3 transition hover:text-blue-600"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>

            </nav>

          </div>

        )
      }

    </header>
  );
}