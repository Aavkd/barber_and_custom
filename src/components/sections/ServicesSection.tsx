"use client";

import { motion } from "framer-motion";
import { Scissors, Baby, Layers2, UserCheck, Slice, Wind, Leaf, ShoppingBag } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import SectionTitle from "@/components/SectionTitle";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

const services = [
  {
    name: "Coupe Homme",
    description: "Coupe ciseaux ou tondeuse, finition soignée.",
    price: "12 €",
    icon: <Scissors size={20} aria-hidden="true" />,
  },
  {
    name: "Coupe Enfant",
    description: "Pour les moins de 12 ans.",
    price: "10 €",
    icon: <Baby size={20} aria-hidden="true" />,
  },
  {
    name: "Dégradé",
    description: "Dégradé américain ou bas fondu, contours nets.",
    price: "15 €",
    icon: <Layers2 size={20} aria-hidden="true" />,
  },
  {
    name: "Coupe + Barbe",
    description: "Coupe complète + taille et mise en forme de la barbe.",
    price: "17 €",
    icon: <UserCheck size={20} aria-hidden="true" />,
  },
  {
    name: "Taille de Barbe",
    description: "Mise en forme, contours et finition à la tondeuse.",
    price: "8 €",
    icon: <Slice size={20} aria-hidden="true" />,
  },
  {
    name: "Rasage au Rasoir",
    description: "Rasage traditionnel au rasoir droit, mousse chaude.",
    price: "10 €",
    icon: <Wind size={20} aria-hidden="true" />,
  },
  {
    name: "Henné Barbe",
    description: "Coloration naturelle à base de henné, fixe et sublime la barbe.",
    price: "12 €",
    icon: <Leaf size={20} aria-hidden="true" />,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT, delay: i * 0.08 },
  }),
};

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-brique py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SectionTitle
          title="Nos Prestations"
          subtitle="Des coupes précises, des prix honnêtes."
          id="services-title"
        />

        {/* Service cards grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service, i) => (
            <motion.div key={service.name} variants={cardVariants} custom={i}>
              <ServiceCard
                name={service.name}
                description={service.description}
                price={service.price}
                icon={service.icon}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <p className="font-body text-sm text-anthracite/70 text-center mt-6">
          * Tarifs indicatifs — susceptibles de varier selon la longueur et la densité.
          Paiement en espèces ou par carte bancaire.
        </p>

        {/* Products block */}
        <div className="mt-12 border border-or/30 rounded-sm p-6 bg-white/60">
          <div className="flex items-start gap-3 mb-3">
            <ShoppingBag size={22} className="text-or mt-0.5 shrink-0" aria-hidden="true" />
            <h3 className="font-title text-lg font-semibold uppercase tracking-wide text-noir">
              Nos produits capillaires en vente
            </h3>
          </div>
          <p className="font-body text-sm text-anthracite leading-relaxed">
            Retrouvez en boutique une sélection de produits professionnels pour entretenir
            votre style au quotidien : cires <strong>RedOne</strong>, sprays <strong>Agiva</strong>,
            baumes after-shave et soins <strong>Impala</strong>. Demandez conseil à votre barbier.
          </p>
        </div>
      </div>
    </section>
  );
}
