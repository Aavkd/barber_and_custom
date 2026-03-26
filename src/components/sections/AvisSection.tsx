"use client";

import { motion } from "framer-motion";
import AvisCard from "@/components/AvisCard";
import SectionTitle from "@/components/SectionTitle";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

const avis = [
  {
    author: "Client Google",
    date: "Décembre 2019",
    rating: 4,
    text: "C'est un bon shop, la qualité est au rendez-vous pour un prix défiant toute concurrence. On en ressort rafraîchi ! On peut y aller sans rendez-vous, c'est pratique.",
  },
  {
    author: "Walter F.",
    date: "Avril 2023",
    rating: 5,
    text: "J'y vais depuis maintenant 4 ans, j'ai testé 5 autres coiffeurs sur Nanterre et n'ai jamais été autant satisfait qu'ici. Meilleur coiffeur, rapide, pas cher et très accueillant — ils ne m'ont jamais raté une seule coupe.",
  },
  {
    author: "Ghanassi Khader",
    date: "2023",
    rating: 5,
    text: "Les professionnels sont à l'écoute de leurs clients et donnent le meilleur d'eux-mêmes. Bravo !",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT, delay: i * 0.12 },
  }),
};

export default function AvisSection() {
  return (
    <section id="avis" aria-labelledby="avis-title" className="bg-noir py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SectionTitle
          title="Ce que disent nos clients"
          subtitle="Plus de 4,5 ★ de moyenne — des habitués depuis des années."
          light
          id="avis-title"
        />

        {/* Reviews grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {avis.map((item, i) => (
            <motion.div key={i} variants={cardVariants} custom={i}>
              <AvisCard
                author={item.author}
                date={item.date}
                rating={item.rating}
                text={item.text}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Google review CTA */}
        <div className="text-center mt-12">
          <p className="font-body text-sm text-blanc/50 mb-4">Vous êtes satisfait ?</p>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Laisser un avis sur Google My Business"
            className="inline-flex items-center gap-2 bg-or text-noir font-title font-semibold uppercase tracking-widest text-sm px-8 py-4 rounded-sm hover:bg-bois transition-colors duration-200"
          >
            Laisser un avis sur Google →
          </a>
        </div>
      </div>
    </section>
  );
}
