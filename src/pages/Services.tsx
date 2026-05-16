import { Droplets, Waves, Sun, Zap, Sprout, LineChart, ClipboardCheck, Cog, Rocket, Headphones } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    icon: Droplets,
    title: "Irrigation solaire intelligente",
    desc: "Systèmes goutte-à-goutte alimentés par panneaux solaires pour une agriculture productive et économe en eau.",
    features: [
      "Systèmes goutte-à-goutte alimentés par panneaux solaires",
      "Pilotage automatisé via capteurs d'humidité du sol",
      "Réduction de 40 à 60% de la consommation d'eau",
    ],
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: Waves,
    title: "Hydraulique villageoise & forages",
    desc: "Accès à l'eau potable et au maraîchage grâce à des forages solaires performants.",
    features: [
      "Forages solaires pour eau potable et maraîchage",
      "Châteaux d'eau et réseaux de distribution",
      "Maintenance préventive sur 5 ans",
    ],
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
  {
    icon: Sun,
    title: "Centrales solaires & pompage",
    desc: "Solutions photovoltaïques adaptées aux exploitations agricoles et zones rurales.",
    features: [
      "Mini-centrales PV pour exploitations agricoles",
      "Pompage solaire haute capacité (jusqu'à 50 m³/h)",
      "Solutions hybrides solaire-diesel avec batteries lithium",
    ],
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Zap,
    title: "Audits & efficacité énergétique",
    desc: "Optimisation de la consommation énergétique des PME agro-industrielles.",
    features: [
      "Audits énergétiques pour PME agro-industrielles",
      "Optimisation des chaînes du froid",
      "Éclairage LED et équipements à haut rendement",
    ],
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Sprout,
    title: "Valorisation de la biomasse",
    desc: "Transformation des résidus agricoles en énergie et engrais organiques.",
    features: [
      "Unités de biogaz à partir de déjections animales",
      "Production de briquettes combustibles (balle de riz, coques d'arachide)",
      "Plateformes de compostage à grande échelle",
    ],
    color: "text-lime-600",
    bg: "bg-lime-50",
  },
  {
    icon: LineChart,
    title: "Conseil & ingénierie climato-intelligente",
    desc: "Accompagnement stratégique et technique pour vos projets agricoles durables.",
    features: [
      "Études de faisabilité technique et financière",
      "Montage de dossiers de financement (climat, FONSIS, AFD)",
      "Formation des producteurs et techniciens",
    ],
    color: "text-emerald-700",
    bg: "bg-emerald-50",
  },
]

const processus = [
  {
    icon: ClipboardCheck,
    step: "01",
    title: "Diagnostic terrain",
    desc: "Visite, mesures, écoute des besoins.",
  },
  {
    icon: Cog,
    step: "02",
    title: "Étude technique",
    desc: "Dimensionnement, simulation, devis détaillé.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Déploiement",
    desc: "Installation par équipes certifiées.",
  },
  {
    icon: Headphones,
    step: "04",
    title: "Suivi & maintenance",
    desc: "Contrats SAV, télésurveillance, formation continue.",
  },
]

const secteurs = [
  "Exploitations maraîchères et arboricoles",
  "Coopératives agricoles et GIE",
  "Élevage et aviculture",
  "Collectivités locales et communes",
  "ONG et projets de développement",
  "Agro-industries",
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Nos services
          </h1>
          <p className="text-emerald-100 text-lg max-w-2xl">
            Quatre domaines d'expertise complémentaires, une approche intégrée
            pour la transition écologique de votre exploitation ou territoire.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <Card
                key={s.title}
                className="border border-stone-200 hover:border-emerald-500 transition-colors"
              >
                <CardContent className="pt-6">
                  <div
                    className={`${s.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                  >
                    <s.icon className={`h-6 w-6 ${s.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-stone-800 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-stone-600 text-sm mb-4">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className="text-sm text-stone-600 flex items-start gap-2"
                      >
                        <span className="text-emerald-500 mt-1">•</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Processus */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 text-center mb-12">
            Notre processus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processus.map((p, i) => (
              <div key={p.step} className="text-center relative">
                <div className="bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {p.step}
                </div>
                {i < processus.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[60%] w-[80%] h-0.5 bg-emerald-200" />
                )}
                <h3 className="text-lg font-semibold text-stone-800 mb-2">
                  {p.title}
                </h3>
                <p className="text-stone-600 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 mb-12">
            Secteurs d'intervention
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {secteurs.map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="text-sm px-4 py-2 border-emerald-300 text-emerald-700 bg-emerald-50"
              >
                {s}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
