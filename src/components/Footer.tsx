import { Link } from "react-router"
import { Sprout, Globe, Briefcase, Play } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sprout className="h-7 w-7 text-emerald-500" />
              <span className="text-lg font-bold text-white">
                TerangAgri <span className="text-emerald-500">Cleantech</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 mb-4">
              Solutions intégrées d'agriculture intelligente et de technologies
              propres pour l'Afrique de l'Ouest.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="text-stone-400 hover:text-emerald-500 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-stone-400 hover:text-emerald-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Briefcase className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-stone-400 hover:text-emerald-500 transition-colors"
                aria-label="YouTube"
              >
                <Play className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Irrigation solaire
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Hydraulique villageoise
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Centrales solaires
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Efficacité énergétique
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Valorisation biomasse
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Entreprise</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/a-propos"
                  className="hover:text-emerald-500 transition-colors"
                >
                  À propos
                </Link>
              </li>
              <li>
                <Link
                  to="/a-propos"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Équipe
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Carrières
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Cité Keur Gorgui, Lot 245</li>
              <li>Dakar, Sénégal</li>
              <li>+221 33 XXX XX XX</li>
              <li>contact@terangagri-cleantech.sn</li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-stone-700" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <p>© 2026 TerangAgri Cleantech — Tous droits réservés</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-emerald-500 transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="#"
              className="hover:text-emerald-500 transition-colors"
            >
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
