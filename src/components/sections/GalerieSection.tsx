"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import SectionTitle from "@/components/SectionTitle";

function IconInstagram({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

const galleryImages = [
  {
    src: "/images/gallery/gallery-01-beard-trim.webp",
    alt: "Barbier taillant la barbe d'un client - Barber and Custom Nanterre",
  },
  {
    src: "/images/gallery/gallery-02-fade-cut.webp",
    alt: "Dégradé bas fondu sur cheveux blonds - Barber and Custom",
  },
  {
    src: "/images/gallery/gallery-03-scissor-cut.webp",
    alt: "Coupe aux ciseaux avec peigne, gants noirs - Barber and Custom",
  },
  {
    src: "/images/gallery/gallery-04-products-shelf.webp",
    alt: "Étagère de produits coiffure - Agiva, Impala, after-shave",
  },
  {
    src: "/images/gallery/gallery-05-barber-cape.webp",
    alt: "Cape de barbier rayée rouge blanc bleu avec illustration barbier",
  },
  {
    src: "/images/gallery/gallery-06-fade-back.webp",
    alt: "Dégradé vue de dos réalisé au Barber and Custom, Nanterre",
  },
  {
    src: "/images/gallery/gallery-07-interior-full.webp",
    alt: "Intérieur du salon Barber and Custom - miroirs ronds, plan de travail en chêne",
  },
  {
    src: "/images/gallery/gallery-08-afro-cut.webp",
    alt: "Coupe afro dégradé réalisée au Barber and Custom Nanterre",
  },
  {
    src: "/images/gallery/gallery-09-wax-products.webp",
    alt: "Cires capillaires RedOne aqua wax sur comptoir bois",
  },
  {
    src: "/images/gallery/gallery-10-facade-sign.webp",
    alt: "Enseigne Barber and Custom sur fond bois avec enseigne de barbier",
  },
  {
    src: "/images/gallery/gallery-11-logo-door.webp",
    alt: "Logo ornementé Barber and Custom sur vitrine avec tarifs en devanture",
  },
  {
    src: "/images/gallery/gallery-12-child-fade.webp",
    alt: "Coupe dégradé enfant, vue de dos - Barber and Custom Nanterre",
  },
  {
    src: "/images/gallery/gallery-13-scissor-detail.webp",
    alt: "Détail coupe aux ciseaux - Barber and Custom Nanterre",
  },
];

const lightboxSlides = galleryImages.map((img) => ({ src: img.src, alt: img.alt }));

export default function GalerieSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  return (
    <section id="galerie" aria-labelledby="galerie-title" className="bg-noir py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SectionTitle
          title="Notre Travail"
          subtitle="Chaque coupe est unique. Quelques réalisations récentes."
          light
          id="galerie-title"
        />

        {/* Masonry grid */}
        <motion.div
          className="columns-2 md:columns-3 gap-3 space-y-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          {galleryImages.map((image, i) => (
            <button
              key={i}
              type="button"
              onClick={() => openLightbox(i)}
              aria-label={`Agrandir : ${image.alt}`}
              className="relative group overflow-hidden rounded-sm break-inside-avoid mb-3 w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-or"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={800}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 bg-noir/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                aria-hidden="true"
              >
                <Search size={28} className="text-blanc" />
              </div>
            </button>
          ))}
        </motion.div>

        {/* Lightbox */}
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={lightboxSlides}
          index={lightboxIndex}
        />

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/barberandcustom"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Voir notre compte Instagram Barber and Custom"
            className="inline-flex items-center gap-3 border border-or/50 text-or font-title font-semibold uppercase tracking-widest text-sm px-8 py-4 rounded-sm hover:bg-or hover:text-noir transition-colors duration-200"
          >
            <IconInstagram size={18} />
            Voir notre Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
