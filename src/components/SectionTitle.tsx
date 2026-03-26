"use client";

import { motion } from "framer-motion";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  /** true = light text for dark backgrounds */
  light?: boolean;
  /** id passed to the <h2> for aria-labelledby on the parent <section> */
  id?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  light = false,
  id,
}: SectionTitleProps) {
  return (
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <h2
        id={id}
        className={`font-title text-4xl font-semibold uppercase tracking-wide mb-3 ${
          light ? "text-blanc" : "text-noir"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-base mb-4 ${
            light ? "text-blanc/60" : "text-anthracite"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="mx-auto h-0.5 w-16 bg-or" aria-hidden="true" />
    </motion.div>
  );
}
