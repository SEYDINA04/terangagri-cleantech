import { useState, type FormEvent } from "react"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const typesProjet = [
  "Irrigation",
  "Solaire",
  "Biomasse",
  "Audit énergétique",
  "Conseil",
  "Autre",
]

const regions = [
  "Dakar",
  "Thiès",
  "Saint-Louis",
  "Kaolack",
  "Ziguinchor",
  "Tambacounda",
  "Matam",
  "Kolda",
  "Diourbel",
  "Fatick",
  "Sédhiou",
  "Kaffrine",
  "Louga",
  "Kédougou",
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Parlons de votre projet
          </h1>
          <p className="text-emerald-100 text-lg">
            Notre équipe vous répond sous 48h ouvrées.
          </p>
        </div>
      </section>

      {/* Formulaire + Infos */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Formulaire */}
            <div className="lg:col-span-2">
              {submitted ? (
                <Card className="border border-emerald-200 bg-emerald-50">
                  <CardContent className="pt-6 text-center py-16">
                    <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-stone-800 mb-2">
                      Merci pour votre message !
                    </h3>
                    <p className="text-stone-600">
                      Notre équipe vous contactera dans les 48h ouvrées.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom complet *</Label>
                      <Input id="nom" required placeholder="Votre nom complet" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="telephone">Téléphone</Label>
                      <Input
                        id="telephone"
                        type="tel"
                        placeholder="+221 7X XXX XX XX"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organisation">
                        Organisation / Exploitation
                      </Label>
                      <Input
                        id="organisation"
                        placeholder="Nom de votre structure"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type de projet</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type" />
                        </SelectTrigger>
                        <SelectContent>
                          {typesProjet.map((t) => (
                            <SelectItem key={t} value={t.toLowerCase()}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Région concernée</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une région" />
                        </SelectTrigger>
                        <SelectContent>
                          {regions.map((r) => (
                            <SelectItem key={r} value={r.toLowerCase()}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Décrivez votre projet, vos besoins, votre calendrier..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="bg-emerald-600 hover:bg-emerald-700 w-full md:w-auto"
                  >
                    Envoyer ma demande
                  </Button>
                </form>
              )}
            </div>

            {/* Infos contact */}
            <div className="space-y-6">
              <Card className="border border-stone-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-stone-800 mb-1">
                        Siège social
                      </h3>
                      <p className="text-sm text-stone-600">
                        Cité Keur Gorgui, Lot 245
                        <br />
                        Dakar, Sénégal
                      </p>
                      <h3 className="font-semibold text-stone-800 mt-3 mb-1">
                        Antenne technique
                      </h3>
                      <p className="text-sm text-stone-600">
                        Zone industrielle, Thiès
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-stone-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-stone-800 mb-1">
                        Téléphone
                      </h3>
                      <p className="text-sm text-stone-600">
                        +221 33 XXX XX XX
                      </p>
                      <h3 className="font-semibold text-stone-800 mt-3 mb-1">
                        Mobile / WhatsApp
                      </h3>
                      <p className="text-sm text-stone-600">
                        +221 77 XXX XX XX
                      </p>
                      <h3 className="font-semibold text-stone-800 mt-3 mb-1">
                        Email
                      </h3>
                      <p className="text-sm text-stone-600">
                        contact@terangagri-cleantech.sn
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-stone-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-stone-800 mb-1">
                        Horaires
                      </h3>
                      <p className="text-sm text-stone-600">
                        Lundi - Vendredi : 8h - 18h
                        <br />
                        Samedi : 9h - 13h
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Carte placeholder */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-stone-800 text-center mb-8">
            Nous trouver
          </h2>
          <div className="bg-gradient-to-br from-emerald-100 to-sky-100 rounded-2xl h-64 md:h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-emerald-600/40 mx-auto mb-2" />
              <p className="text-stone-500 text-sm">
                Carte interactive — à venir
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
