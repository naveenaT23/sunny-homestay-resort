"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Sun, ArrowLeft } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav
      id="navbar"
      className={`fixed w-full z-50 transition-all duration-500 py-6 ${
        isScrolled || !isHome ? "glass py-4 shadow-md" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-12 h-12 rounded-full"
            />
          </div>
          <Link
            href="/"
            id="navLogo"
            className={`text-2xl font-bold tracking-tight uppercase transition-colors ${
              isScrolled || !isHome ? "text-stone-900" : "text-white"
            }`}
          >
            SUNNY{" "}
            <span className="text-amber-500 font-medium text-lg italic serif capitalize">
              Homestay
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {isHome ? (
            <>
              {[
                ["Home", "/#home"],
                ["Rooms", "/#rooms"],
                ["Amenities", "/amenities"],
                ["Experience", "/#experience"],
                ["Testimonials", "/#testimonials"],
                ["Gallery", "/gallery"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className={`nav-link text-sm font-semibold transition-colors hover:text-amber-500 ${
                    isScrolled ? "text-stone-600" : "text-white/90"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2 text-stone-600 hover:text-amber-500 font-bold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" /> Back to Home
            </Link>
          )}

          <a
            href="tel:09000462221"
            className="bg-amber-500 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-amber-600 transition-all shadow-lg flex items-center gap-2 active:scale-95"
          >
            <Phone className="w-4 h-4" /> 090004 62221
          </a>
        </div>

        <button
          className={`md:hidden ${
            isScrolled || !isHome ? "text-stone-900" : "text-white"
          }`}
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobileMenu"
        className={`${
          isMenuOpen ? "flex" : "hidden"
        } absolute top-full left-0 w-full bg-white shadow-xl border-t p-6 flex-col gap-4 md:hidden`}
      >
        {[
          ["Home", "/"],
          ["Rooms", "/#rooms"],
          ["Amenities", "/amenities"],
          ["Gallery", "/gallery"],
          ["Contact", "/#contact"],
        ].map(([label, href]) => (
          <Link
            key={label}
            href={href}
            onClick={toggleMenu}
            className="text-lg font-bold text-stone-800"
          >
            {label}
          </Link>
        ))}
        <a
          href="tel:09000462221"
          className="bg-amber-500 text-white w-full py-4 rounded-xl font-bold text-center"
        >
          Call Now
        </a>
      </div>
    </nav>
  );
}
