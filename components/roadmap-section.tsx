"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Rocket, FileCheck, Briefcase, Factory } from "lucide-react"

const phases = [
  {
    id: 0,
    icon: Rocket,
    label: "Fase 0",
    title: "El Impulso Inicial",
    period: "Meses 1-3",
    objective: "Ganar el Ideacamp y construir el MVP (Minimum Viable Product).",
    milestones: [
      "Adquisicion de componentes de grado industrial: Controladora Orange Cube, sensores termicos FLIR Vue Pro, enlaces Herelink",
      "Construccion del fuselaje en materiales compuestos (fibra de vidrio y carbono) y pruebas de lanzamiento con catapulta",
      "Registro de la startup bajo SAS y registro en el RNE para beneficios fiscales",
    ],
  },
  {
    id: 1,
    icon: FileCheck,
    label: "Fase 1",
    title: "Validacion Operativa y Certificacion",
    period: "Meses 4-9",
    objective: "Obtener certificaciones de la DGAC y demostrar autonomia de vuelo.",
    milestones: [
      "Completar autorizacion de piloto a distancia y registro del UAS ante la DGAC",
      "Prueba piloto de monitoreo ambiental en zona de mineria ilegal o reserva ecologica",
      "Aplicar para registro como proveedor de Bienes Estrategicos en el Ministerio de Defensa",
    ],
  },
  {
    id: 2,
    icon: Briefcase,
    label: "Fase 2",
    title: "Entrada al Mercado B2B / B2G",
    period: "Meses 10-18",
    objective: "Asegurar el primer contrato de servicio (DaaS).",
    milestones: [
      "Propuesta de patrullaje preventivo a Petroecuador para el tramo critico de poliductos (Esmeraldas - Quito)",
      "Integrar software de analisis de IA para deteccion automatica de personas y vehiculos",
      "Participar en licitaciones del Plan Fenix 2026 para control de fronteras",
    ],
  },
  {
    id: 3,
    icon: Factory,
    label: "Fase 3",
    title: "Escalamiento e Industrializacion",
    period: "Anios 2-3",
    objective: "Establecer linea de montaje local y expandir servicios.",
    milestones: [
      "Inaugurar fabrica en Ecuador (ZEDE o parque industrial) para producir 2-3 aeronaves/mes",
      "Desarrollar red mesh para coordinacion autonoma de multiples drones (Swarm ISR)",
      "Iniciar exportaciones a Peru y Colombia usando Ecuador como hub regional",
    ],
  },
]

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(0)
  const current = phases[activePhase]

  return (
    <section id="roadmap" className="py-24 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Roadmap
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Del Ideacamp a lider regional en 3 anios
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Una ruta critica probada para transformar $8,000 de capital semilla en una empresa de
            inteligencia aerea con alcance regional.
          </p>
        </div>

        {/* Phase selector */}
        <div className="mt-16 flex flex-wrap gap-3">
          {phases.map((phase) => (
            <button
              key={phase.id}
              onClick={() => setActivePhase(phase.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                activePhase === phase.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              )}
            >
              <phase.icon className="w-4 h-4" />
              <span>{phase.label}</span>
              <span className="hidden sm:inline text-xs opacity-70">({phase.period})</span>
            </button>
          ))}
        </div>

        {/* Active phase detail */}
        <div className="mt-8 p-8 rounded-xl border border-border bg-card">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <current.icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">{current.title}</h3>
              <p className="text-sm text-primary font-mono">{current.period}</p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">{current.objective}</p>

          <div className="space-y-4">
            {current.milestones.map((milestone, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-xs font-mono text-primary font-semibold">{i + 1}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{milestone}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline progress bar */}
        <div className="mt-8 hidden md:block">
          <div className="relative h-1 bg-border rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${((activePhase + 1) / phases.length) * 100}%` }}
            />
            {phases.map((phase, i) => (
              <button
                key={phase.id}
                onClick={() => setActivePhase(i)}
                className={cn(
                  "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transition-all",
                  i <= activePhase
                    ? "bg-primary border-primary"
                    : "bg-card border-border"
                )}
                style={{ left: `${((i + 0.5) / phases.length) * 100}%` }}
                aria-label={`Ir a ${phase.label}`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-3">
            {phases.map((phase) => (
              <span key={phase.id} className="text-xs text-muted-foreground font-mono">{phase.period}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
