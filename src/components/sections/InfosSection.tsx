"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink, Map } from "lucide-react";
import { getConsent, setConsent } from "@/lib/cookies";
import HoraireTable from "@/components/HoraireTable";
import SectionTitle from "@/components/SectionTitle";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

export default function InfosSection() {
  const [mapsConsent, setMapsConsent] = useState(false);

  useEffect(() => {
    setMapsConsent(getConsent() === "accepted");

    function onAccepted() {
      setMapsConsent(true);
    }
    window.addEventListener("cookie-consent-accepted", onAccepted);
    return () => window.removeEventListener("cookie-consent-accepted", onAccepted);
  }, []);

  function handleAcceptForMaps() {
    setConsent("accepted");
    setMapsConsent(true);
    window.dispatchEvent(new Event("cookie-consent-accepted"));
  }

  return (
    <section id="infos" aria-labelledby="infos-title" className="bg-anthracite py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <SectionTitle title="Nous Trouver" light id="infos-title" />

        {/* Grid: address + hours */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          {/* Left — Address & contact */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <h3 className="font-title text-lg font-semibold uppercase tracking-wide text-or mb-6">
              Adresse & Contact
            </h3>

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-or mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <address className="font-body text-sm text-blanc/80 not-italic leading-relaxed">
                  28 Avenue de la République
                  <br />
                  92000 Nanterre
                </address>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-or shrink-0" aria-hidden="true" />
                <a
                  href="tel:+33663021133"
                  className="font-body text-sm text-blanc/80 hover:text-or transition-colors duration-200"
                >
                  06 63 02 11 33
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="text-or shrink-0" aria-hidden="true" />
                <a
                  href="mailto:barberandcustom@gmail.com"
                  className="font-body text-sm text-blanc/80 hover:text-or transition-colors duration-200"
                >
                  barberandcustom@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock size={18} className="text-or mt-0.5 shrink-0" aria-hidden="true" />
                <p className="font-body text-sm text-blanc/60 italic">
                  Sans rendez-vous — venez directement au salon.
                </p>
              </li>
            </ul>

            <a
              href="https://maps.google.com/?q=28+Avenue+de+la+République+92000+Nanterre"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Obtenir l'itinéraire vers Barber and Custom sur Google Maps"
              className="inline-flex items-center gap-2 mt-8 border border-or/50 text-or font-title font-semibold uppercase tracking-widest text-sm px-6 py-3 rounded-sm hover:bg-or hover:text-noir transition-colors duration-200"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Itinéraire
            </a>
          </motion.div>

          {/* Right — Schedule */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
          >
            <h3 className="font-title text-lg font-semibold uppercase tracking-wide text-or mb-6">
              Horaires d&apos;ouverture
            </h3>
            <HoraireTable />
          </motion.div>
        </div>

        {/* Google Maps — conditionnel selon consentement cookies */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 }}
          className="rounded-sm overflow-hidden border border-blanc/10"
        >
          {mapsConsent ? (
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.6!2d2.2046!3d48.8924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e664bb4c7a9f1b%3A0x0!2s28+Avenue+de+la+R%C3%A9publique%2C+92000+Nanterre!5e0!3m2!1sfr!2sfr!4v1000000000000"
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation de Barber and Custom — 28 Avenue de la République, Nanterre"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 h-[380px] bg-noir/50 px-6 text-center">
              <Map size={32} className="text-or/60" aria-hidden="true" />
              <p className="font-body text-sm text-blanc/60">
                La carte Google Maps est disponible après acceptation des cookies.
              </p>
              <button
                onClick={handleAcceptForMaps}
                className="font-title text-xs font-semibold uppercase tracking-widest px-6 py-2.5 bg-or text-noir hover:bg-bois transition-all duration-200 rounded-sm"
              >
                Afficher la carte
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
