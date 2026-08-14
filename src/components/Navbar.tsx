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
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      {/* <div className={`bg-white text-sm py-2 px-4 transition-all duration-300 ${scrolled ? "hidden" : ""}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-peach-500">
            <i className="fas fa-phone-alt text-xs"></i>
            <span>UAN: 0311-1100546</span>
          </div>

          <div className="hidden sm:block font-semibold tracking-wide bg-gradient-to-r from-peach-500 to-pink-400 bg-clip-text text-transparent">
            Rosmatic Skin Clinic — Premium Aesthetic &amp; Dental Care
          </div>

          <div className="flex items-center gap-4 text-peach-500">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://wa.me/923111100546" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div> */}

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg"
            : "bg-white/10 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Rosmatic Skin Clinic"
                className="h-16 w-auto"
              />
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`hover:text-peach-500 transition-colors duration-300 text-[18px] font-black ${
                    scrolled ? "text-gray-700" : "text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/923204800368"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-peach-400 to-pink-400 hover:from-peach-500 hover:to-pink-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-peach-500/30"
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
            <div className="md:hidden bg-white rounded-2xl shadow-xl p-6 mb-4">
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
    </header>
  );
}
