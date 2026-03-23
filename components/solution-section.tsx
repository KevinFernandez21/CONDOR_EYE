import { Cpu, Eye, Cloud } from "lucide-react"

const offerings = [
  {
    icon: Cpu,
    title: "Hardware (El Activo)",
    desc: "Dron de ala fija con autonomia de 5-8 horas, resistente a condiciones climaticas extremas, con sensores intercambiables: termicos, multiespectrales, LiDAR.",
  },
  {
    icon: Eye,
    title: "Software (El Cerebro)",
    desc: "Algoritmos de vision artificial que identifican automaticamente patrones sospechosos: pistas clandestinas, dragas de mineria, pinchazos en oleoductos. Alertas en tiempo real via satelite.",
  },
  {
    icon: Cloud,
    title: "Servicio DaaS (La Solucion)",
    desc: "Modelo Drone-as-a-Service: el cliente paga por horas de vigilancia o kilometros patrullados. Sin gestion de pilotos ni mantenimiento tecnico.",
  },
]

const customers = [
  {
    segment: "Gobierno (FF.AA. / Policia)",
    revenue: "Venta directa + Contrato mantenimiento",
    value: "Soberania tecnologica e ISR masiva",
  },
  {
    segment: "Empresas Petroleras",
    revenue: "Pago por servicio de patrullaje",
    value: "Reduccion de perdidas por robo",
  },
  {
    segment: "Sector Minero Legal",
    revenue: "Suscripcion seguridad perimetral",
    value: "Prevencion de extorsiones",
  },
  {
    segment: "Gobiernos Locales (GADs)",
    revenue: "Contratos monitoreo ambiental",
    value: "Gestion eficiente de desastres",
  },
]

export function SolutionSection() {
  return (
    <section id="solucion" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            La Solucion
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            No vendemos drones. Proveemos soberania territorial.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Modelo de negocio dual Hardware + Servicio. Inteligencia aerea como plataforma,
            no como producto.
          </p>
        </div>

        {/* Three pillars */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {offerings.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Customer segments */}
        <div className="mt-20">
          <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
            Segmentos de Cliente & Flujos de Ingresos
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {customers.map((c) => (
              <div key={c.segment} className="p-5 rounded-xl border border-border bg-card">
                <p className="font-medium text-foreground text-sm">{c.segment}</p>
                <div className="mt-3 flex flex-col gap-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-muted-foreground mt-0.5 shrink-0 w-16">Ingreso</span>
                    <span className="text-xs text-foreground/80">{c.revenue}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-muted-foreground mt-0.5 shrink-0 w-16">Valor</span>
                    <span className="text-xs text-primary">{c.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
