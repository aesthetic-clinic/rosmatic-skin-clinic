"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Before & After", href: "#before-after" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <span className="text-2xl font-[var(--font-playfair)] font-bold text-peach-500">
              Rosmatic
            </span>
            <span className={`text-sm hidden sm:block ${scrolled ? "text-gray-600" : "text-white/80"}`}>
              Skin Clinic
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`hover:text-peach-500 transition-colors duration-300 text-[20px] font-boldRemove logo a ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/923204800368"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-peach-400 to-pink-400 hover:from-peach-500 hover:to-pink-500 text-white px-6 py-2.5 rounded-full text-md font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-peach-500/30"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 ${scrolled ? "text-gray-700" : "text-white"}`}
            aria-label="Toggle menu"
          >
            <i className={`fas ${mobileOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-4 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-gray-700 hover:text-peach-500 transition-colors border-b border-peach-100 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/923204800368"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 bg-gradient-to-r from-peach-400 to-pink-400 text-white text-center py-3 rounded-full font-medium"
            >
              Book Appointment
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
