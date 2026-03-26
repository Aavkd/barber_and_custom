import { Phone, Mail, MapPin } from "lucide-react";

function IconInstagram({ size = 20 }: { size?: number }) {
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

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-noir border-t border-blanc/10 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display text-blanc text-base leading-tight tracking-wide mb-3">
              Barber and Custom
            </p>
            <address className="font-body text-sm text-blanc/50 not-italic leading-relaxed">
              28 Av. de la République
              <br />
              92000 Nanterre
            </address>
            <a
              href="tel:+33663021133"
              aria-label="Appeler le salon au 06 63 02 11 33"
              className="inline-flex items-center gap-1.5 font-body text-sm text-blanc/50 hover:text-or transition-colors duration-200 mt-2"
            >
              <Phone size={13} aria-hidden="true" />
              06 63 02 11 33
            </a>
          </div>

          {/* Social links */}
          <div>
            <p className="font-title text-xs uppercase tracking-widest text-blanc/40 mb-4">
              Retrouvez-nous
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/barberandcustom"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Page Instagram Barber and Custom"
                className="text-blanc/50 hover:text-or transition-colors duration-200"
              >
                <IconInstagram size={20} />
              </a>
              <a
                href="https://maps.google.com/?q=28+Avenue+de+la+République+92000+Nanterre"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Barber and Custom sur Google Maps"
                className="text-blanc/50 hover:text-or transition-colors duration-200"
              >
                <MapPin size={20} aria-hidden="true" />
              </a>
              <a
                href="mailto:barberandcustom@gmail.com"
                aria-label="Envoyer un email à Barber and Custom"
                className="text-blanc/50 hover:text-or transition-colors duration-200"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="font-title text-xs uppercase tracking-widest text-blanc/40 mb-4">
              Informations légales
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="/mentions-legales"
                  className="font-body text-sm text-blanc/50 hover:text-or transition-colors duration-200"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="/politique-cookies"
                  className="font-body text-sm text-blanc/50 hover:text-or transition-colors duration-200"
                >
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a
                  href="/politique-cookies"
                  className="font-body text-sm text-blanc/50 hover:text-or transition-colors duration-200"
                >
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-blanc/10 pt-6 text-center">
          <p className="font-body text-xs text-blanc/30">
            © {year} Barber and Custom — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
