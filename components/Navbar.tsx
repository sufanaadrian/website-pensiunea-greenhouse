"use client";

import { useRef } from "react";
import { business } from "@/config/business";

export default function Navbar() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  const isAccommodation = ["hotel", "pension", "cottage"].includes(business.businessType ?? "");
  const bookingUrl = business.bookingComUrl ?? business.airbnbUrl;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="font-bold text-xl text-gray-900">
          {business.name}
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#services" className="hover:text-gray-900 transition-colors">Servicii</a>
          {isAccommodation && <a href="#rooms" className="hover:text-gray-900 transition-colors">Camere</a>}
          <a href="#about" className="hover:text-gray-900 transition-colors">Despre noi</a>
          <a href="#contact" className="hover:text-gray-900 transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          {isAccommodation && bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-full transition-opacity hover:opacity-90"
              style={{ backgroundColor: business.primaryColor }}
            >
              Rezervă acum
            </a>
          ) : (
            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-full transition-opacity hover:opacity-90"
              style={{ backgroundColor: business.primaryColor }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z" />
              </svg>
              <span className="hidden sm:inline">{business.phone}</span>
              <span className="sm:hidden">Sună</span>
            </a>
          )}
          <details ref={detailsRef} className="md:hidden relative">
            <summary className="list-none flex items-center justify-center w-11 h-11 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer touch-manipulation select-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <nav className="absolute top-full right-0 mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 flex flex-col gap-3 text-sm font-medium text-gray-600">
              <a href="#services" onClick={closeMenu} className="hover:text-gray-900 transition-colors py-1">Servicii</a>
              {isAccommodation && <a href="#rooms" onClick={closeMenu} className="hover:text-gray-900 transition-colors py-1">Camere</a>}
              <a href="#about" onClick={closeMenu} className="hover:text-gray-900 transition-colors py-1">Despre noi</a>
              <a href="#contact" onClick={closeMenu} className="hover:text-gray-900 transition-colors py-1">Contact</a>
              {isAccommodation && bookingUrl && (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold py-1"
                  style={{ color: business.primaryColor }}
                  onClick={closeMenu}
                >
                  Rezervă acum →
                </a>
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
