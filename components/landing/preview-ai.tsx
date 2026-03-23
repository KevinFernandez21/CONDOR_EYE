"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const detectionClasses = [
  { label: "Vehiculo", confidence: 97.3, color: "text-primary", bg: "bg-primary/15" },
  { label: "Persona", confidence: 94.1, color: "text-primary", bg: "bg-primary/15" },
  { label: "Embarcacion", confidence: 89.7, color: "text-amber-400", bg: "bg-amber-400/15" },
  { label: "Estructura", confidence: 96.2, color: "text-amber-400", bg: "bg-amber-400/15" },
  { label: "Anomalia", confidence: 85.3, color: "text-red-400", bg: "bg-red-400/15" },
]

export function PreviewAI() {
  const [activeDetection, setActiveDetection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDetection((prev) => (prev + 1) % detectionClasses.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="ia" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Procesamiento con IA
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Deteccion y clasificacion autonoma
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
            Modelos de vision artificial entrenados para identificar y rastrear objetivos en tiempo real,
            directamente desde la plataforma de vuelo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* AI visualization -- simulated video feed with bounding boxes */}
          <div className="lg:col-span-3 relative rounded-xl overflow-hidden border border-border bg-background aspect-video">
            <Image
              src="/images/cam-tracking.jpg"
              alt="Procesamiento de vision artificial con detecciones"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />

            {/* Animated bounding boxes */}
            <div className="absolute top-[18%] left-[22%] w-[14%] h-[18%] border-2 border-primary/80 rounded-sm animate-pulse">
              <span className="absolute -top-5 left-0 text-[9px] font-mono text-primary bg-background/70 px-1.5 py-0.5 rounded">
                Vehiculo 97.3%
              </span>
            </div>
            <div className="absolute top-[40%] left-[55%] w-[10%] h-[22%] border-2 border-amber-400/80 rounded-sm animate-pulse" style={{ animationDelay: "0.5s" }}>
              <span className="absolute -top-5 left-0 text-[9px] font-mono text-amber-400 bg-background/70 px-1.5 py-0.5 rounded">
                Persona 94.1%
              </span>
            </div>
            <div className="absolute top-[60%] left-[35%] w-[16%] h-[14%] border-2 border-primary/60 rounded-sm animate-pulse" style={{ animationDelay: "1s" }}>
              <span className="absolute -top-5 left-0 text-[9px] font-mono text-primary bg-background/70 px-1.5 py-0.5 rounded">
                Vehiculo 91.5%
              </span>
            </div>

            {/* HUD overlay */}
            <div className="absolute top-3 left-3 px-2 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-foreground">
              AI PROCESSING -- YOLO v8-ISR
            </div>
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-primary/20 backdrop-blur-sm rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-mono text-primary">3 OBJETIVOS</span>
            </div>
            <div className="absolute bottom-3 left-3 px-2 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-muted-foreground">
              INFERENCIA: 118ms | FPS: 24
            </div>
          </div>

          {/* Detection classes panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="p-5 rounded-xl border border-border bg-background flex-1">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-5">
                Clases de Deteccion
              </h3>
              <div className="flex flex-col gap-3">
                {detectionClasses.map((cls, i) => (
                  <div
                    key={cls.label}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border transition-all",
                      i === activeDetection
                        ? "border-primary/40 bg-primary/5"
                        : "border-border bg-card"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded-md flex items-center justify-center text-[10px] font-mono font-bold", cls.bg, cls.color)}>
                        {cls.label.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="text-sm text-foreground font-medium">{cls.label}</span>
                    </div>
                    <span className={cn("text-sm font-mono font-semibold", cls.color)}>
                      {cls.confidence}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-background">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Pipeline
                </span>
                <span className="text-[10px] font-mono text-primary">Activo</span>
              </div>
              <div className="flex items-center gap-2">
                {["Captura", "Pre-proc", "Inferencia", "NMS", "Alerta"].map((step, i) => (
                  <div key={step} className="flex items-center gap-2 flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div className={cn(
                        "w-full py-1.5 rounded text-[9px] font-mono text-center transition-colors",
                        i <= 3 ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"
                      )}>
                        {step}
                      </div>
                    </div>
                    {i < 4 && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-muted-foreground shrink-0">
                        <path d="M5 12h14m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
