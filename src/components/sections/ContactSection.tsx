"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;

const contactSchema = z.object({
  prenom: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères.")
    .max(80, "Prénom trop long."),
  email: z.string().email("Adresse email invalide."),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(2000, "Message trop long (2000 caractères max)."),
  rgpd: z.literal(true, "Vous devez accepter la politique de confidentialité."),
  _hp: z.string().max(0),
});

type ContactFormData = z.infer<typeof contactSchema>;

type SubmitState = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { _hp: "" },
  });

  async function onSubmit(data: ContactFormData) {
    setSubmitState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error ?? "Erreur inconnue.");
      }
      setSubmitState("success");
      reset();
    } catch (err) {
      setSubmitState("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Une erreur est survenue. Veuillez réessayer."
      );
    }
  }

  const inputBase =
    "w-full bg-noir/60 border border-blanc/20 rounded-sm px-4 py-3 font-body text-sm text-blanc placeholder:text-blanc/30 transition-colors duration-200 focus:border-or focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-brique py-20 px-4 sm:px-6"
    >
      <div className="max-w-2xl mx-auto">
        <SectionTitle
          title="Une question ?"
          subtitle="Nous vous répondons dans la journée."
          id="contact-title"
        />

        {submitState === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="flex flex-col items-center gap-4 text-center py-10"
            role="status"
            aria-live="polite"
          >
            <CheckCircle size={48} className="text-or" aria-hidden="true" />
            <p className="font-title text-xl font-semibold uppercase tracking-wide text-noir">
              Message envoyé !
            </p>
            <p className="font-body text-sm text-anthracite">
              Merci pour votre message. Nous vous répondrons rapidement.
            </p>
            <button
              onClick={() => setSubmitState("idle")}
              className="mt-4 font-title text-xs font-semibold uppercase tracking-widest px-6 py-3 border border-noir/30 text-noir hover:bg-noir hover:text-blanc transition-colors duration-200 rounded-sm"
            >
              Envoyer un autre message
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            noValidate
            aria-label="Formulaire de contact"
            className="bg-anthracite rounded-sm p-8 flex flex-col gap-6"
          >
            {/* Honeypot — hidden from humans, traps bots */}
            <input
              {...register("_hp")}
              type="text"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="absolute opacity-0 w-0 h-0 pointer-events-none"
            />

            {/* Prénom */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-prenom"
                className="font-title text-xs font-semibold uppercase tracking-widest text-blanc/70"
              >
                Prénom <span className="text-or" aria-hidden="true">*</span>
              </label>
              <input
                {...register("prenom")}
                id="contact-prenom"
                type="text"
                autoComplete="given-name"
                placeholder="Votre prénom"
                aria-required="true"
                aria-describedby={errors.prenom ? "err-prenom" : undefined}
                aria-invalid={!!errors.prenom}
                className={inputBase}
              />
              {errors.prenom && (
                <p id="err-prenom" role="alert" className="font-body text-xs text-red-400 mt-0.5">
                  {errors.prenom.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-title text-xs font-semibold uppercase tracking-widest text-blanc/70"
              >
                Email <span className="text-or" aria-hidden="true">*</span>
              </label>
              <input
                {...register("email")}
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="votre@email.com"
                aria-required="true"
                aria-describedby={errors.email ? "err-email" : undefined}
                aria-invalid={!!errors.email}
                className={inputBase}
              />
              {errors.email && (
                <p id="err-email" role="alert" className="font-body text-xs text-red-400 mt-0.5">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-title text-xs font-semibold uppercase tracking-widest text-blanc/70"
              >
                Message <span className="text-or" aria-hidden="true">*</span>
              </label>
              <textarea
                {...register("message")}
                id="contact-message"
                rows={5}
                placeholder="Votre message..."
                aria-required="true"
                aria-describedby={errors.message ? "err-message" : undefined}
                aria-invalid={!!errors.message}
                className={`${inputBase} resize-none`}
              />
              {errors.message && (
                <p id="err-message" role="alert" className="font-body text-xs text-red-400 mt-0.5">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* RGPD checkbox */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  {...register("rgpd")}
                  id="contact-rgpd"
                  type="checkbox"
                  aria-required="true"
                  aria-describedby={errors.rgpd ? "err-rgpd" : undefined}
                  aria-invalid={!!errors.rgpd}
                  className="mt-0.5 accent-or shrink-0 w-4 h-4 cursor-pointer"
                />
                <span className="font-body text-sm text-blanc/60 group-hover:text-blanc/80 transition-colors duration-200">
                  J&apos;accepte que mes données soient utilisées pour traiter ma demande.{" "}
                  <a
                    href="/politique-cookies"
                    className="text-or underline hover:text-bois transition-colors duration-200"
                  >
                    Voir notre politique de confidentialité
                  </a>
                  .
                </span>
              </label>
              {errors.rgpd && (
                <p id="err-rgpd" role="alert" className="font-body text-xs text-red-400 mt-0.5">
                  {errors.rgpd.message}
                </p>
              )}
            </div>

            {/* Global error */}
            {submitState === "error" && (
              <div
                role="alert"
                aria-live="assertive"
                className="flex items-center gap-2 bg-red-900/20 border border-red-500/30 rounded-sm px-4 py-3"
              >
                <AlertCircle size={16} className="text-red-400 shrink-0" aria-hidden="true" />
                <p className="font-body text-sm text-red-400">{errorMsg}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitState === "loading"}
              aria-busy={submitState === "loading"}
              className="flex items-center justify-center gap-2 bg-or text-noir font-title font-semibold uppercase tracking-widest text-sm px-8 py-4 rounded-sm hover:bg-bois transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitState === "loading" ? (
                <>
                  <span
                    className="w-4 h-4 border-2 border-noir/30 border-t-noir rounded-full animate-spin"
                    aria-hidden="true"
                  />
                  Envoi en cours…
                </>
              ) : (
                <>
                  <Send size={15} aria-hidden="true" />
                  Envoyer le message
                </>
              )}
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
