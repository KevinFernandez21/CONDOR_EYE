import { Target, Flame, Droplets, Anchor, Factory } from "lucide-react"

const threats = [
  {
    icon: Target,
    sector: "Narcotrafico",
    problem: "Rutas de transbordo en Manabi y Esmeraldas",
    requirement: "Autonomia > 4 horas, vision termica nocturna",
  },
  {
    icon: Factory,
    sector: "Mineria Ilegal",
    problem: "Expansion en 17 provincias y contaminacion",
    requirement: "Mapeo multiespectral, deteccion de maquinaria",
  },
  {
    icon: Droplets,
    sector: "Seguridad Energetica",
    problem: "1,419 pinchazos en poliductos (2023-2025)",
    requirement: "Patrullaje autonomo de corredores de largo alcance",
  },
  {
    icon: Flame,
    sector: "Incendios Forestales",
    problem: "Respuesta tardia en zonas de dificil acceso",
    requirement: "Alertas tempranas mediante sensores de calor",
  },
  {
    icon: Anchor,
    sector: "Vigilancia Costera",
    problem: "Pesca ilegal y contrabando maritimo",
    requirement: "Resistencia a vientos marinos, largo alcance",
  },
]

export function ProblemSection() {
  return (
    <section id="problema" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            El Problema
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Ecuador enfrenta una crisis de seguridad sin precedentes
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Con una tasa de 50 homicidios por cada 100,000 habitantes en 2025 y violencia
            expandida a mas de 150 de 222 municipios, los metodos tradicionales de vigilancia
            son insuficientes. El 71% de la poblacion ha sido expuesta a la violencia de bandas.
          </p>
        </div>

        {/* Key crisis numbers */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { number: "~9,100", desc: "Muertes violentas proyectadas en 2025" },
            { number: "150+", desc: "Municipios afectados por violencia" },
            { number: "71%", desc: "Poblacion expuesta a violencia de bandas" },
          ].map((item) => (
            <div
              key={item.desc}
              className="p-6 rounded-xl border border-border bg-card"
            >
              <p className="text-3xl md:text-4xl font-mono font-semibold text-primary">
                {item.number}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Threat table */}
        <div className="mt-16">
          <h3 className="text-sm font-mono text-muted-foreground mb-6 uppercase tracking-wider">
            Amenazas Territoriales & Casos de Uso ISR
          </h3>
          <div className="grid gap-4">
            {threats.map((threat) => (
              <div
                key={threat.sector}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3 sm:w-48 shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <threat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground text-sm">{threat.sector}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{threat.problem}</p>
                </div>
                <div className="sm:w-72 shrink-0">
                  <p className="text-xs font-mono text-primary/80 bg-primary/5 px-3 py-1.5 rounded-md inline-block">
                    {threat.requirement}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
