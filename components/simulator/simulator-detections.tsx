"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const detectionPool = [
  { type: "Vehiculo", class: "Camioneta", baseConf: 97.3, icon: "VH", color: "text-primary", bg: "bg-primary/15" },
  { type: "Persona", class: "Civil", baseConf: 94.1, icon: "PR", color: "text-primary", bg: "bg-primary/15" },
  { type: "Embarcacion", class: "Lancha rapida", baseConf: 89.7, icon: "EM", color: "text-amber-400", bg: "bg-amber-400/15" },
  { type: "Estructura", class: "Campamento", baseConf: 96.2, icon: "ES", color: "text-amber-400", bg: "bg-amber-400/15" },
  { type: "Vehiculo", class: "Motocicleta", baseConf: 91.5, icon: "VH", color: "text-primary", bg: "bg-primary/15" },
  { type: "Anomalia", class: "Foco de calor", baseConf: 85.3, icon: "AT", color: "text-red-400", bg: "bg-red-400/15" },
  { type: "Persona", class: "Grupo (4)", baseConf: 92.8, icon: "PR", color: "text-amber-400", bg: "bg-amber-400/15" },
  { type: "Vehiculo", class: "Camion cisterna", baseConf: 98.1, icon: "VH", color: "text-primary", bg: "bg-primary/15" },
  { type: "Estructura", class: "Pista clandestina", baseConf: 88.4, icon: "ES", color: "text-red-400", bg: "bg-red-400/15" },
  { type: "Embarcacion", class: "Canoa", baseConf: 82.1, icon: "EM", color: "text-muted-foreground", bg: "bg-secondary" },
]

interface Detection {
  type: string
  class: string
  confidence: number
  icon: string
  color: string
  bg: string
  time: string
  id: number
}

let detId = 0

export function SimulatorDetections({ confidenceThreshold }: { confidenceThreshold: number }) {
  const [detections, setDetections] = useState<Detection[]>([])

  useEffect(() => {
    // Seed initial detections
    const initial: Detection[] = detectionPool.slice(0, 5).map((d) => ({
      ...d,
      confidence: +(d.baseConf + (Math.random() - 0.5) * 4).toFixed(1),
      time: new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      id: ++detId,
    }))
    setDetections(initial)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const pool = detectionPool[Math.floor(Math.random() * detectionPool.length)]
      const newDet: Detection = {
        ...pool,
        confidence: +(pool.baseConf + (Math.random() - 0.5) * 6).toFixed(1),
        time: new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        id: ++detId,
      }
      setDetections((prev) => [newDet, ...prev.slice(0, 14)])
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const filtered = detections.filter((d) => d.confidence >= confidenceThreshold * 100)
  const totalCount = filtered.length
  const alertCount = filtered.filter((d) => d.color === "text-red-400").length

  return (
    <div className="p-4">
      {/* Stats bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-muted-foreground">{totalCount} objetos</span>
          {alertCount > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-red-400/15 text-[9px] font-mono text-red-400">
              {alertCount} alertas
            </span>
          )}
        </div>
        <span className="text-[9px] font-mono text-muted-foreground">
          {'>'}{(confidenceThreshold * 100).toFixed(0)}% conf
        </span>
      </div>

      {/* Detection list */}
      <div className="flex flex-col gap-1.5">
        {filtered.length === 0 && (
          <p className="text-center text-[10px] text-muted-foreground py-8">
            Sin detecciones sobre el umbral
          </p>
        )}
        {filtered.map((d, i) => (
          <div
            key={d.id}
            className={cn(
              "flex items-center justify-between p-2.5 rounded-lg border transition-all",
              i === 0 ? "border-primary/30 bg-primary/5" : "border-border bg-background"
            )}
          >
            <div className="flex items-center gap-2.5">
              <div className={cn("w-7 h-7 rounded flex items-center justify-center text-[9px] font-mono font-bold", d.bg, d.color)}>
                {d.icon}
              </div>
              <div>
                <p className="text-[11px] font-medium text-foreground">{d.type}</p>
                <p className="text-[9px] text-muted-foreground">{d.class}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={cn("text-[11px] font-mono font-semibold", d.color)}>
                {d.confidence}%
              </p>
              <p className="text-[8px] font-mono text-muted-foreground">{d.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
