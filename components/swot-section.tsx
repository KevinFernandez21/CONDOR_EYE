import { Shield, AlertTriangle, TrendingUp, Zap } from "lucide-react"

const swotData = [
  {
    title: "Fortalezas",
    icon: Shield,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
    items: [
      "Eficiencia superior: ala fija + catapulta con ventaja competitiva en duracion de vuelo frente a cualquier solucion multirrotor en LATAM",
      "Enfoque dual: misiones de combate al crimen y rescate/emergencia, diversificando el riesgo de mercado",
      "Talento local con costos de operacion bajos: prototipado a costos menores que mercados desarrollados",
    ],
  },
  {
    title: "Debilidades",
    icon: AlertTriangle,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    borderColor: "border-chart-4/20",
    items: [
      "Dependencia de componentes importados: motores, sensores y baterias generan vulnerabilidad en cadena de suministro",
      "Barrera de certificacion: permisos DGAC para vuelos autonomos de largo alcance son burocraticos y costosos",
      "Falta de capital de riesgo especializado en hardware/defensa en Ecuador",
    ],
  },
  {
    title: "Oportunidades",
    icon: TrendingUp,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
    items: [
      "$180M asignados para tecnologia en 2026: mayor mercado objetivo para una startup del sector en la historia del pais",
      "Cooperacion internacional: fondos INL (EE.UU.) y UE para vigilancia de carceles y fronteras",
      "Escalabilidad regional: el problema es identico en Colombia y Peru, expansion rapida tras validacion local",
    ],
  },
  {
    title: "Amenazas",
    icon: Zap,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/20",
    items: [
      "Competencia de gigantes de defensa: empresas israelies (IAI/Elbit) con decadas de relacion con FF.AA. ecuatorianas",
      "Inestabilidad fiscal del Estado: riesgo de impagos por crisis economica y deficit presupuestario",
      "Sabotaje por grupos criminales: interferencia (jamming) de comunicaciones para proteger sus rutas",
    ],
  },
]

export function SwotSection() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Analisis Estrategico
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            SWOT: Posicion competitiva clara
          </h2>
        </div>

        {/* SWOT Grid */}
        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          {swotData.map((quadrant) => (
            <div
              key={quadrant.title}
              className={`p-6 rounded-xl border bg-card ${quadrant.borderColor}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-lg ${quadrant.bgColor} flex items-center justify-center`}>
                  <quadrant.icon className={`w-5 h-5 ${quadrant.color}`} />
                </div>
                <h3 className="font-semibold text-foreground">{quadrant.title}</h3>
              </div>
              <ul className="space-y-3">
                {quadrant.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${quadrant.bgColor} shrink-0`} />
                    <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
