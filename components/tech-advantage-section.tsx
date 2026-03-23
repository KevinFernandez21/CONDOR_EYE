const comparisonData = [
  {
    spec: "Autonomia Tipica",
    multirotor: "20 - 45 min",
    fixedWing: "3 - 10 horas",
    impact: "10x mas cobertura por vuelo",
  },
  {
    spec: "Radio de Operacion",
    multirotor: "5 - 15 km",
    fixedWing: "100 - 250+ km",
    impact: "Vigilancia de fronteras enteras",
  },
  {
    spec: "Velocidad de Crucero",
    multirotor: "40 - 60 km/h",
    fixedWing: "80 - 120 km/h",
    impact: "Respuesta rapida ante incidentes",
  },
  {
    spec: "Resiliencia al Viento",
    multirotor: "Baja",
    fixedWing: "Alta",
    impact: "Operatividad en Costa y Andes",
  },
  {
    spec: "Complejidad Mecanica",
    multirotor: "Alta",
    fixedWing: "Baja",
    impact: "Menor costo de mantenimiento",
  },
]

export function TechAdvantageSection() {
  return (
    <section id="ventaja" className="py-24 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Ventaja Tecnica
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Ala fija + catapulta: la fisica a nuestro favor
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            La decision tecnica de ala fija lanzada por catapulta maximiza el valor operativo en
            misiones ISR de larga distancia, eliminando la fase de despegue de alto consumo.
          </p>
        </div>

        {/* Formula callout */}
        <div className="mt-12 p-6 rounded-xl border border-primary/20 bg-primary/5 max-w-2xl">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
            Potencia de Crucero
          </p>
          <p className="text-2xl md:text-3xl font-mono text-primary tracking-wide text-center py-2">
            {'P = W \u00B7 v / (L/D)'}
          </p>
          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
            {'Donde W = peso total, v = velocidad, L/D = relacion sustentacion/resistencia. Un ala fija optimizada alcanza L/D de 15:1, permitiendo que la bateria se utilice hasta un 95% para la mision ISR de crucero.'}
          </p>
        </div>

        {/* Comparison table */}
        <div className="mt-12 rounded-xl border border-border bg-card overflow-hidden">
          {/* Table header */}
          <div className="hidden sm:grid sm:grid-cols-4 gap-4 p-4 bg-secondary/50 border-b border-border">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Especificacion</span>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Multirrotor / VTOL</span>
            <span className="text-xs font-mono text-primary uppercase tracking-wider">Ala Fija (Catapulta)</span>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Impacto en Mision</span>
          </div>
          {comparisonData.map((row, i) => (
            <div
              key={row.spec}
              className={`grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 p-4 ${
                i < comparisonData.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div>
                <span className="sm:hidden text-xs font-mono text-muted-foreground uppercase">Spec: </span>
                <span className="text-sm font-medium text-foreground">{row.spec}</span>
              </div>
              <div>
                <span className="sm:hidden text-xs font-mono text-muted-foreground uppercase">VTOL: </span>
                <span className="text-sm text-muted-foreground">{row.multirotor}</span>
              </div>
              <div>
                <span className="sm:hidden text-xs font-mono text-primary uppercase">Ala Fija: </span>
                <span className="text-sm text-primary font-medium">{row.fixedWing}</span>
              </div>
              <div>
                <span className="sm:hidden text-xs font-mono text-muted-foreground uppercase">Impacto: </span>
                <span className="text-xs font-mono text-muted-foreground">{row.impact}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Catapult advantage */}
        <div className="mt-12 p-6 rounded-xl border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground mb-3">El Factor Catapulta en Territorios Remotos</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Opera desde terrenos no preparados o con vegetacion densa donde no existe pista de
            aterrizaje. La simplicidad mecanica del ala fija se traduce en mayor confiabilidad en
            misiones criticas. Recuperacion mediante paracaidas o belly landing con materiales
            compuestos (fibra de carbono / Kevlar).
          </p>
        </div>
      </div>
    </section>
  )
}
