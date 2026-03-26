"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Galerie", href: "#galerie" },
  { label: "Avis", href: "#avis" },
  { label: "Infos", href: "#infos" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-noir/90 backdrop-blur-sm shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
      >
        {/* Logo */}
        <a
          href="#accueil"
          className="font-display text-blanc text-lg leading-tight tracking-wide hover:text-or transition-colors duration-200"
          onClick={closeMenu}
        >
          Barber and Custom
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-title text-sm uppercase tracking-widest text-blanc/80 hover:text-or transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA tel — always visible */}
        <a
          href="tel:+33663021133"
          aria-label="Appeler le salon"
          className="hidden md:flex items-center gap-2 bg-or text-noir font-title font-semibold text-sm uppercase tracking-widest px-4 py-2 rounded-sm hover:bg-bois transition-colors duration-200"
        >
          <Phone size={14} aria-hidden="true" />
          Appeler
        </a>

        {/* Mobile: tel icon + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="tel:+33663021133"
            aria-label="Appeler le salon"
            className="flex items-center justify-center w-9 h-9 bg-or text-noir rounded-sm hover:bg-bois transition-colors duration-200"
          >
            <Phone size={16} aria-hidden="true" />
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            className="flex items-center justify-center w-9 h-9 text-blanc hover:text-or transition-colors duration-200"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.0, 0.0, 0.2, 1] }}
            className="md:hidden bg-noir/95 backdrop-blur-sm border-t border-blanc/10 overflow-hidden"
          >
            <ul className="flex flex-col items-center py-6 gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="font-title text-base uppercase tracking-widest text-blanc/80 hover:text-or transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="tel:+33663021133"
                  onClick={closeMenu}
                  className="flex items-center gap-2 bg-or text-noir font-title font-semibold text-sm uppercase tracking-widest px-6 py-3 rounded-sm hover:bg-bois transition-colors duration-200"
                >
                  <Phone size={14} aria-hidden="true" />
                  06 63 02 11 33
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
