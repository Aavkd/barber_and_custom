import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mentions Légales — Barber and Custom",
  description:
    "Mentions légales du site Barber and Custom, salon de coiffure à Nanterre.",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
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
            <h1>Mentions Légales — Barber and Custom</h1>

            <h2>Éditeur du site</h2>
            <p>
              Barber and Custom
              <br />
              Salon de coiffure et barbier
              <br />
              28 Avenue de la République, 92000 Nanterre
              <br />
              Téléphone :{" "}
              <a href="tel:+33663021133">06 63 02 11 33</a>
              <br />
              Email :{" "}
              <a href="mailto:barberandcustom@gmail.com">
                barberandcustom@gmail.com
              </a>
            </p>
            <p>
              Forme juridique : [à compléter par le client — ex&nbsp;: EI, SARL]
              <br />
              SIRET : [à compléter par le client]
            </p>

            <h2>Directeur de la publication</h2>
            <p>[Nom du gérant — à compléter]</p>

            <h2>Hébergement</h2>
            <p>
              Vercel Inc.
              <br />
              340 Pine Street, Suite 701
              <br />
              San Francisco, CA 94104 — États-Unis
              <br />
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://vercel.com
              </a>
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus présents sur ce site (textes, images, logo,
              design) sont la propriété exclusive de Barber and Custom. Toute
              reproduction, représentation ou diffusion sans autorisation écrite
              est interdite.
            </p>

            <h2>Données personnelles</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD — UE 2016/679), vous disposez d&apos;un droit d&apos;accès, de
              rectification, d&apos;effacement et de portabilité de vos données
              personnelles.
            </p>
            <p>
              Les données collectées via le formulaire de contact (prénom, email,
              message) sont utilisées uniquement pour répondre à votre demande.
              Elles ne sont pas cédées à des tiers.
            </p>
            <p>
              Pour exercer vos droits :{" "}
              <a href="mailto:barberandcustom@gmail.com">
                barberandcustom@gmail.com
              </a>
            </p>

            <h2>Cookies</h2>
            <p>
              Ce site utilise des cookies techniques nécessaires à son
              fonctionnement et, avec votre consentement, des cookies tiers
              (Google Maps). Vous pouvez paramétrer vos préférences via le
              bandeau de consentement.
            </p>
            <p>Pour en savoir plus, consultez notre politique de confidentialité.</p>

            <h2>Litiges</h2>
            <p>
              En cas de litige, une solution amiable sera recherchée avant tout
              recours judiciaire. La Commission Européenne met à disposition une
              plateforme de résolution des litiges en ligne :{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
