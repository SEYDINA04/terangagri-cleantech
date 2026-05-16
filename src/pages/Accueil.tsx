import { Link } from "react-router"
import { Droplets, Sun, Zap, Leaf, Globe, Microscope, Handshake } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const piliers = [
  {
    icon: Droplets,
    title: "Gestion de l'eau",
    desc: "Irrigation goutte-à-goutte solaire, forages, récupération des eaux pluviales.",
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: Sun,
    title: "Énergie solaire",
    desc: "Centrales photovoltaïques, pompage solaire, électrification rurale.",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Zap,
    title: "Efficacité énergétique",
    desc: "Audits, optimisation, équipements basse consommation.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Leaf,
    title: "Valorisation biomasse",
    desc: "Compostage, biogaz, briquettes de balle de riz.",
    color: "text-lime-600",
    bg: "bg-lime-50",
  },
]

const avantages = [
  {
    icon: Globe,
    title: "Ancrage local",
    desc: "100% sénégalais, équipes terrain dans 8 régions.",
  },
  {
    icon: Microscope,
    title: "Solutions sur-mesure",
    desc: "Études adaptées au climat sahélien et soudanien.",
  },
  {
    icon: Handshake,
    title: "Accompagnement complet",
    desc: "De l'audit à la maintenance post-installation.",
  },
]

const chiffres = [
  { value: "350+", label: "hectares irrigués durablement" },
  { value: "2 500+", label: "producteurs accompagnés" },
  { value: "1,2 MW", label: "de capacité solaire installée" },
  { value: "40%", label: "d'économies d'eau moyennes" },
  { value: "6 ans", label: "d'expertise terrain" },
]

const partenaires = [
  "Coopérative CGER",
  "ONG Vert Afrique",
  "Ministère de l'Agriculture",
  "GIZ Sénégal",
  "Fondation Sahel",
]

export default function Accueil() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              L'innovation au service d'une agriculture durable
            </h1>
            <p className="text-lg md:text-xl text-emerald-50 mb-8 leading-relaxed">
              Solutions intégrées d'irrigation intelligente, d'énergie solaire et
              de valorisation de la biomasse pour les producteurs et collectivités
              du Sénégal et de l'Afrique de l'Ouest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-emerald-700 hover:bg-emerald-50"
                )}
              >
                Découvrir nos solutions
              </Link>
              <Link
                to="/contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white text-white hover:bg-white/10"
                )}
              >
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
      </section>

      {/* Piliers */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 mb-4">
              Nos 4 piliers d'expertise
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Une approche intégrée pour accompagner la transition écologique des
              exploitations agricoles ouest-africaines.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {piliers.map((p) => (
              <Card
                key={p.title}
                className="border border-stone-200 hover:border-emerald-500 transition-colors"
              >
                <CardContent className="pt-6">
                  <div
                    className={`${p.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                  >
                    <p.icon className={`h-6 w-6 ${p.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-800 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-stone-600 text-sm">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 mb-4">
              Pourquoi TerangAgri Cleantech
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {avantages.map((a) => (
              <Card
                key={a.title}
                className="border border-stone-200 hover:border-emerald-500 transition-colors"
              >
                <CardContent className="pt-6 text-center">
                  <div className="bg-emerald-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                    <a.icon className="h-7 w-7 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-800 mb-2">
                    {a.title}
                  </h3>
                  <p className="text-stone-600 text-sm">{a.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="py-16 md:py-24 bg-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">
            Notre impact en chiffres
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {chiffres.map((c) => (
              <div key={c.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">
                  {c.value}
                </div>
                <p className="text-emerald-100 text-sm">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 text-center mb-12">
            Ils nous font confiance
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {partenaires.map((nom) => (
              <div
                key={nom}
                className="bg-stone-100 rounded-lg h-20 flex items-center justify-center text-stone-500 font-medium text-sm"
              >
                {nom}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 mb-4">
            Prêt à transformer votre exploitation ?
          </h2>
          <p className="text-stone-600 mb-8">
            Contactez notre équipe pour une étude personnalisée de vos besoins en
            irrigation, énergie solaire ou valorisation de biomasse.
          </p>
          <Link
            to="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-emerald-600 hover:bg-emerald-700"
            )}
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  )
}
