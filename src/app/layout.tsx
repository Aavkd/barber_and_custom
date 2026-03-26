import type { Metadata } from "next";
import { Cinzel_Decorative, Oswald, Inter } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

const cinzel = Cinzel_Decorative({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const oswald = Oswald({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Barber and Custom",
  description:
    "Salon de coiffure et barbier à Nanterre. Coupes homme, dégradés, taille de barbe, accessoires personnalisés.",
  url: "https://barberandcustom.fr",
  telephone: "+33663021133",
  email: "barberandcustom@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "28 Avenue de la République",
    addressLocality: "Nanterre",
    postalCode: "92000",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.8924,
    longitude: 2.2071,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"],
      opens: "10:30",
      closes: "19:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "10:30",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "16:00",
      closes: "19:30",
    },
  ],
  priceRange: "€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Carte bancaire",
  image: "https://barberandcustom.fr/images/og-barber-and-custom.jpg",
  sameAs: ["https://www.instagram.com/barberandcustom"],
};

export const metadata: Metadata = {
  title: "Barber and Custom — Coiffeur & Barbier à Nanterre (92)",
  description:
    "Salon de coiffure et barbier à Nanterre. Coupes homme dès 12€, dégradés, taille de barbe. Sans rendez-vous — 28 Av. de la République. Ouvert du mardi au dimanche.",
  keywords:
    "coiffeur nanterre, barbier nanterre, salon coiffure homme 92, dégradé nanterre, taille barbe nanterre",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Barber and Custom",
    title: "Barber and Custom — Coiffeur & Barbier à Nanterre",
    description:
      "Votre barbier de confiance à Nanterre. Coupes, dégradés, barbes — sans rendez-vous, 7j/7 sauf lundi.",
    images: [{ url: "/images/og-barber-and-custom.jpg" }],
  },
  alternates: {
    canonical: "https://barberandcustom.fr",
  },
  manifest: "/icons/site.webmanifest",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Acceptez-vous les clients sans rendez-vous ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui ! Barber and Custom fonctionne entièrement en walk-in. Venez directement au salon selon nos horaires d'ouverture, sans réservation préalable.",
      },
    },
    {
      "@type": "Question",
      name: "Combien coûte une coupe ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La coupe homme est à partir de 12 €. Le dégradé est à 15 €, et le combo coupe + barbe revient à 17 €.",
      },
    },
    {
      "@type": "Question",
      name: "Vendez-vous des produits capillaires ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, nous proposons cires RedOne, sprays Agiva, soins Impala et baumes after-shave. Demandez conseil à votre barbier.",
      },
    },
    {
      "@type": "Question",
      name: "Êtes-vous ouverts le week-end ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, nous sommes ouverts le samedi et le dimanche de 10h30 à 19h30. Seul le lundi est notre jour de fermeture.",
      },
    },
    {
      "@type": "Question",
      name: "Comment venir ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "28 Avenue de la République, 92000 Nanterre. Accessible en transports en commun (RER A — Nanterre-Ville, Bus 157 / 258). Parking à proximité.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cinzel.variable} ${oswald.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-body antialiased">
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
