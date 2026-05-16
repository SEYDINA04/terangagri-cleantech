import { Sprout, Heart, Microscope, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const valeurs = [
  {
    icon: Sprout,
    title: "Durabilité",
    desc: "Chaque solution déployée doit réduire l'empreinte environnementale.",
  },
  {
    icon: Heart,
    title: "Téranga",
    desc: "L'hospitalité sénégalaise au cœur de la relation client.",
  },
  {
    icon: Microscope,
    title: "Rigueur scientifique",
    desc: "Études techniques, données mesurables, ROI démontré.",
  },
  {
    icon: Globe,
    title: "Impact local",
    desc: "Privilégier les emplois et fournisseurs locaux.",
  },
]

const equipe = [
  {
    nom: "Mariama Diallo",
    role: "Co-fondatrice & CEO",
    bio: "Ingénieure agronome (ISRA, AgroParisTech)",
  },
  {
    nom: "Cheikh Anta Sow",
    role: "Co-fondateur & CTO",
    bio: "Ingénieur en énergies renouvelables (ESP Dakar)",
  },
  {
    nom: "Fatou Ndoye",
    role: "Responsable Hydraulique",
    bio: "Experte irrigation et gestion des ressources en eau",
  },
  {
    nom: "Ousmane Bâ",
    role: "Responsable Biomasse",
    bio: "Spécialiste économie circulaire et valorisation agricole",
  },
]

const certifications = ["ANER", "ASER", "ISRA", "ANCAR", "GIZ", "AFD"]

export default function APropos() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            À propos de TerangAgri Cleantech
          </h1>
          <p className="text-emerald-100 text-lg max-w-2xl">
            Cultiver l'avenir, préserver nos ressources.
          </p>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-stone-800 mb-6">
                Notre histoire
              </h2>
              <p className="text-stone-600 mb-4 leading-relaxed">
                Fondée en 2019 à Thiès par une équipe d'ingénieurs agronomes et
                énergéticiens sénégalais, TerangAgri Cleantech est née d'un constat
                simple : l'agriculture ouest-africaine subit de plein fouet le
                changement climatique, alors que les solutions techniques existent.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Notre mission est de rendre ces technologies accessibles aux
                producteurs locaux, en combinant expertise technique de pointe et
                connaissance approfondie du terrain.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-100 to-sky-100 rounded-2xl h-64 lg:h-80 flex items-center justify-center">
              <Sprout className="h-24 w-24 text-emerald-600/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border border-stone-200 hover:border-emerald-500 transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-4">
                  Notre mission
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  Démocratiser l'accès aux technologies propres pour bâtir une
                  agriculture résiliente, productive et respectueuse des
                  écosystèmes ouest-africains.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-stone-200 hover:border-emerald-500 transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-4">
                  Notre vision
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  Faire du Sénégal un hub régional de l'AgriTech durable d'ici
                  2030, en formant la prochaine génération d'agri-entrepreneurs
                  équipés des meilleures pratiques climato-intelligentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 text-center mb-12">
            Nos valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valeurs.map((v) => (
              <Card
                key={v.title}
                className="border border-stone-200 hover:border-emerald-500 transition-colors"
              >
                <CardContent className="pt-6 text-center">
                  <div className="bg-emerald-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                    <v.icon className="h-7 w-7 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-800 mb-2">
                    {v.title}
                  </h3>
                  <p className="text-stone-600 text-sm">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 text-center mb-12">
            Notre équipe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipe.map((m) => (
              <Card
                key={m.nom}
                className="border border-stone-200 hover:border-emerald-500 transition-colors"
              >
                <CardContent className="pt-6 text-center">
                  <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-emerald-700">
                      {m.nom
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-stone-800">
                    {m.nom}
                  </h3>
                  <p className="text-emerald-600 text-sm font-medium mb-2">
                    {m.role}
                  </p>
                  <p className="text-stone-500 text-sm">{m.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-800 mb-12">
            Nos certifications & partenaires
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {certifications.map((c) => (
              <Badge
                key={c}
                variant="outline"
                className="text-base px-6 py-2 border-stone-300 text-stone-700"
              >
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
