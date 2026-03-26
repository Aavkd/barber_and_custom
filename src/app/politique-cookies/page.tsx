import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Politique de cookies — Barber and Custom",
  description:
    "Politique de cookies et de confidentialité du site Barber and Custom, salon de coiffure à Nanterre.",
  robots: { index: false, follow: true },
};

export default function PolitiqueCookiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-noir min-h-screen pt-24 pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-body text-sm text-blanc/50 hover:text-or transition-colors duration-200 mb-10"
          >
            ← Retour à l&apos;accueil
          </a>

          <article className="prose prose-invert max-w-none prose-headings:font-title prose-headings:uppercase prose-headings:tracking-wide prose-h1:text-3xl prose-h2:text-xl prose-h2:text-or prose-p:text-blanc/75 prose-p:leading-relaxed prose-a:text-or prose-a:no-underline hover:prose-a:underline">
            <h1>Politique de Cookies &amp; Confidentialité</h1>

            <h2>1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
            <p>
              Un cookie est un petit fichier texte déposé sur votre terminal
              (ordinateur, smartphone, tablette) lors de votre visite sur un
              site web. Il permet au site de mémoriser des informations sur
              votre visite afin de vous proposer une meilleure expérience.
            </p>

            <h2>2. Cookies utilisés sur ce site</h2>
            <p>
              Ce site utilise deux catégories de cookies&nbsp;:
            </p>
            <p>
              <strong>Cookies techniques (obligatoires)</strong> — nécessaires
              au bon fonctionnement du site (navigation, mémorisation de vos
              préférences cookies). Ils ne nécessitent pas de consentement.
            </p>
            <p>
              <strong>Cookies tiers (Google Maps)</strong> — lorsque vous
              acceptez d&apos;afficher la carte intégrée, Google peut déposer
              des cookies sur votre terminal conformément à sa propre politique
              de confidentialité. Ces cookies ne sont activés qu&apos;avec votre
              consentement explicite.
            </p>

            <h2>3. Gestion de vos préférences</h2>
            <p>
              Lors de votre première visite, un bandeau vous permet d&apos;accepter
              ou de refuser les cookies tiers. Votre choix est enregistré
              localement sur votre appareil (clé <code>cookie_consent</code>
              dans le localStorage de votre navigateur).
            </p>
            <p>
              Vous pouvez modifier votre choix à tout moment en effaçant les
              données de navigation de votre navigateur, ou en contactant :{" "}
              <a href="mailto:barberandcustom@gmail.com">
                barberandcustom@gmail.com
              </a>
            </p>

            <h2>4. Données personnelles</h2>
            <p>
              Conformément au RGPD (UE 2016/679), vous disposez d&apos;un droit
              d&apos;accès, de rectification, d&apos;effacement et de portabilité de vos
              données. Pour exercer ces droits, contactez&nbsp;:{" "}
              <a href="mailto:barberandcustom@gmail.com">
                barberandcustom@gmail.com
              </a>
            </p>
            <p>
              Pour plus d&apos;informations, consultez les{" "}
              <a href="/mentions-legales">Mentions légales</a>.
            </p>

            <h2>5. Contact</h2>
            <p>
              Barber and Custom — 28 Avenue de la République, 92000 Nanterre
              <br />
              Email :{" "}
              <a href="mailto:barberandcustom@gmail.com">
                barberandcustom@gmail.com
              </a>
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
