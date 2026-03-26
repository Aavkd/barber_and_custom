"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

const faqs = [
  {
    question: "Acceptez-vous les clients sans rendez-vous ?",
    answer:
      "Oui ! Barber and Custom fonctionne entièrement en walk-in. Venez directement au salon selon nos horaires d'ouverture, sans réservation préalable.",
  },
  {
    question: "Combien coûte une coupe ?",
    answer:
      "La coupe homme est à partir de 12 €. Le dégradé est à 15 €, et le combo coupe + barbe revient à 17 €. Consultez notre tarif complet dans la section Services.",
  },
  {
    question: "Vendez-vous des produits capillaires ?",
    answer:
      "Oui, nous proposons à la vente une sélection de produits professionnels : cires RedOne, sprays Agiva, soins Impala et baumes after-shave. Demandez conseil à votre barbier.",
  },
  {
    question: "Êtes-vous ouverts le week-end ?",
    answer:
      "Oui, nous sommes ouverts le samedi et le dimanche de 10h30 à 19h30. Seul le lundi est notre jour de fermeture hebdomadaire.",
  },
  {
    question: "Comment venir ?",
    answer:
      "Le salon est situé au 28 Avenue de la République, 92000 Nanterre. Accessible en transports en commun (RER A — Nanterre-Ville, Bus 157 / 258). Parking à proximité.",
  },
];

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FaqItem({ question, answer, isOpen, onToggle, index }: FaqItemProps) {
  const headingId = `faq-q-${index}`;
  const panelId = `faq-a-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: EASE_OUT, delay: index * 0.07 }}
      className="border border-blanc/10 rounded-sm overflow-hidden"
    >
      <h3 id={headingId}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-noir/60 hover:bg-noir/80 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-or focus-visible:ring-inset"
        >
          <span className="font-title text-sm font-semibold uppercase tracking-wide text-blanc">
            {question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="shrink-0 text-or"
            aria-hidden="true"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headingId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-blanc/70 leading-relaxed px-6 py-5 border-t border-blanc/10 bg-anthracite/60">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-noir py-20 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          title="Questions fréquentes"
          subtitle="Tout ce que vous voulez savoir avant de venir."
          light
          id="faq-title"
        />

        <div className="flex flex-col gap-3" role="list">
          {faqs.map((faq, i) => (
            <div key={i} role="listitem">
              <FaqItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
                index={i}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
