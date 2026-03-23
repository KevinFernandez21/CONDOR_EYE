"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const pestelData = [
  {
    letter: "P",
    title: "Politico",
    status: "positive",
    summary: "Conflicto Armado Interno declarado desde enero 2024. Plan Fenix prioriza drones, radares e inteligencia tactica.",
    detail: "Gobierno de Noboa reelegido en 2025, alineamiento con EE.UU. ($13.5M en ayuda antidrogas). Riesgo: rotacion de mandos en fuerzas de seguridad puede generar retrasos.",
  },
  {
    letter: "E",
    title: "Economico",
    status: "positive",
    summary: "Economia dolarizada elimina riesgo cambiario. Presupuesto de seguridad 2026: $180M en 11 proyectos.",
    detail: "Presupuesto de seguridad y defensa base de $3,700M (2024). Petroecuador pierde millones anuales por robo. Riesgo: dificultades de pago del Estado sugieren diversificar hacia sector privado.",
  },
  {
    letter: "S",
    title: "Social",
    status: "positive",
    summary: "71% de la poblacion expuesta a violencia de bandas. Amplio consenso social para vigilancia aerea.",
    detail: "Percepcion de drones cambio de juguete recreativo a herramienta de salvacion. Preocupacion por privacidad exige marcos eticos de tratamiento de datos.",
  },
  {
    letter: "T",
    title: "Tecnologico",
    status: "positive",
    summary: "Ley de Transformacion Digital (2023) y Ley Fintech ofrecen incentivos para alta tecnologia.",
    detail: "Aerialoop demuestra base de talento local. 97 startups registradas en 2025 con exitos en ciberseguridad (Kriptos) y logistica.",
  },
  {
    letter: "E",
    title: "Ambiental",
    status: "neutral",
    summary: "Ecuador es megadiverso. Deforestacion por mineria ilegal es crisis severa. Misiones duales con alto potencial de financiamiento.",
    detail: "Acceso a fondos de CSR y subsidios de ONGs internacionales. Capacidad de dron para rescate y deteccion de incendios forestales.",
  },
  {
    letter: "L",
    title: "Legal",
    status: "neutral",
    summary: "DGAC actualizando RDAC 101 para UAS. Categorias para trabajos aereos permiten operacion comercial.",
    detail: "Reto: operacion BVLOS requiere autorizaciones especiales, mas agiles para entidades estatales o contratos de seguridad nacional.",
  },
]

export function PestelSection() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Analisis PESTEL
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Macroentorno favorable en 5 de 6 dimensiones
          </h2>
        </div>

        {/* PESTEL tabs */}
        <div className="mt-16 flex flex-col md:flex-row gap-6">
          {/* Letter tabs */}
          <div className="flex md:flex-col gap-2 md:w-56 shrink-0">
            {pestelData.map((item, i) => (
              <button
                key={item.title}
                onClick={() => setActive(i)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all flex-1 md:flex-initial",
                  active === i
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                )}
              >
                <span className="text-lg font-mono font-bold">{item.letter}</span>
                <span className="hidden sm:inline text-sm">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-8 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={cn(
                  "text-xs font-mono px-2 py-0.5 rounded-md",
                  pestelData[active].status === "positive"
                    ? "bg-primary/10 text-primary"
                    : "bg-chart-4/10 text-chart-4"
                )}
              >
                {pestelData[active].status === "positive" ? "Favorable" : "Neutral"}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              {pestelData[active].title}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {pestelData[active].summary}
            </p>
            <p className="text-sm text-muted-foreground/80 leading-relaxed border-t border-border pt-4">
              {pestelData[active].detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
