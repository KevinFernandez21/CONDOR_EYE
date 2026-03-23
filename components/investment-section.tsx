import { DollarSign, Globe, Building2, Landmark } from "lucide-react"

const investmentSources = [
  {
    icon: Landmark,
    source: "Plan Fenix (Gobierno Central)",
    amount: "US$ 180 Millones",
    focus: "Helicopteros, radares, drones fronterizos",
  },
  {
    icon: Building2,
    source: "Petroecuador",
    amount: "US$ 886K (Piloto inicial)",
    focus: "Monitoreo de poliductos y SOTE",
  },
  {
    icon: Globe,
    source: "Ayuda Militar EE.UU. (INL/DOD)",
    amount: "US$ 13.5 - 64 Millones",
    focus: "Equipamiento tactico y drones de vigilancia",
  },
  {
    icon: DollarSign,
    source: "GADs y Municipios",
    amount: "US$ 10 - 20 Millones",
    focus: "Videovigilancia y drones urbanos/ambientales",
  },
]

const incentives = [
  {
    title: "Exoneracion de Impuesto a la Renta",
    desc: "Hasta 12 anios de exencion para nuevas inversiones productivas en tecnologia fuera de Quito y Guayaquil.",
  },
  {
    title: "Deduccion por Innovacion",
    desc: "Hasta 150% adicional en base imponible por gastos de promocion de innovacion.",
  },
  {
    title: "Preferencia en Contratacion Publica",
    desc: "Puntajes preferenciales en licitaciones del Estado como startup innovadora registrada en el RNE.",
  },
]

export function InvestmentSection() {
  return (
    <section id="inversion" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Panorama de Inversion
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            $180M+ en inversion estatal disponible para 2026
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Ecuador se encuentra en un ciclo de inversion defensiva forzada. La incapacidad
            de patrullar el territorio mediante metodos tradicionales ha llevado al Estado a buscar
            multiplicadores tecnologicos.
          </p>
        </div>

        {/* Investment sources */}
        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          {investmentSources.map((item) => (
            <div
              key={item.source}
              className="p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{item.source}</p>
                  <p className="mt-1 text-2xl font-mono text-primary font-semibold">{item.amount}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{item.focus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Incentives */}
        <div className="mt-16">
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
            Incentivos Fiscales (Ley de Emprendimiento e Innovacion)
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {incentives.map((item) => (
              <div key={item.title} className="p-5 rounded-xl border border-primary/20 bg-primary/5">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dollarized economy advantage */}
        <div className="mt-12 p-6 rounded-xl border border-border bg-card">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Ventaja de Economia Dolarizada</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                La economia ecuatoriana, al estar dolarizada, elimina el riesgo de devaluacion monetaria
                para inversores deep-tech, facilitando la importacion de componentes electronicos y la
                planificacion financiera a largo plazo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
