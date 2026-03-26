"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;
const EASE_IN_OUT = [0.42, 0, 0.58, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE_OUT, delay },
  };
}

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/images/hero/hero-facade.webp"
        alt="Façade du salon Barber and Custom, 28 Avenue de la République à Nanterre"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-noir/70" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        <motion.p
          {...fadeUp(0)}
          className="font-title text-sm tracking-[0.3em] text-or uppercase mb-4"
        >
          Salon de Coiffure · Barbier · Accessoires Personnalisés
        </motion.p>

        <motion.h1
          {...fadeUp(0.15)}
          className="font-display text-5xl md:text-7xl text-white leading-tight mb-6"
        >
          Barber and Custom
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="font-body text-xl text-blanc/90 mb-10 max-w-xl mx-auto"
        >
          Le barbier de Nanterre qui ne vous ratera jamais.
          <br />
          Coupes, dégradés, barbes — sans rendez-vous, 7j/7.
        </motion.p>

        <motion.div
          {...fadeUp(0.45)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="tel:+33663021133"
            className="flex items-center gap-2 bg-or text-noir font-title font-semibold uppercase tracking-widest text-sm px-7 py-4 rounded-sm hover:bg-bois transition-colors duration-200 w-full sm:w-auto justify-center"
          >
            <Phone size={16} aria-hidden="true" />
            Appelez-nous — 06 63 02 11 33
          </a>
          <a
            href="#services"
            className="flex items-center gap-2 border border-blanc/50 text-blanc font-title font-semibold uppercase tracking-widest text-sm px-7 py-4 rounded-sm hover:border-or hover:text-or transition-colors duration-200 w-full sm:w-auto justify-center"
          >
            Voir nos services →
          </a>
        </motion.div>
      </div>

      {/* Walk-in badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="absolute bottom-8 right-6 sm:right-8 bg-or text-noir font-title font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded-sm rotate-[-3deg] shadow-lg"
        aria-label="Walk-in bienvenu"
      >
        Sans rendez-vous
        <br />
        Walk-in welcome ✓
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-blanc/50"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: EASE_IN_OUT }}
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
