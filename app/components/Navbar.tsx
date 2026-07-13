"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-blue-700"
        >
          Pôle Psychologique Rokia
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="hover:text-blue-700 transition">À propos</a>
          <a href="#services" className="hover:text-blue-700 transition">Services</a>
          <a href="#team" className="hover:text-blue-700 transition">Équipe</a>
          <a href="#booking" className="hover:text-blue-700 transition">Rendez-vous</a>
          <a href="#contact" className="hover:text-blue-700 transition">Contact</a>

          <a
            href="#booking"
            className="bg-blue-700 text-white px-5 py-2 rounded-xl hover:bg-cyan-600 transition"
          >
            Réserver
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-blue-700"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <a
            href="#about"
            className="block px-6 py-4 border-b hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            À propos
          </a>

          <a
            href="#services"
            className="block px-6 py-4 border-b hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#team"
            className="block px-6 py-4 border-b hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Équipe
          </a>

          <a
            href="#booking"
            className="block px-6 py-4 border-b hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Rendez-vous
          </a>

          <a
            href="#contact"
            className="block px-6 py-4 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}