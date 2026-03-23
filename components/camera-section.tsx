"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"

const cameras = [
  {
    id: "electro-optical",
    title: "Electro-Optica (EO)",
    subtitle: "Vista Superior",
    desc: "Camara diurna de alta resolucion con zoom optico 30x. Captura imagenes de hasta 4K a 5,000m de altitud para reconocimiento detallado del terreno.",
    image: "/images/cam-top.jpg",
    specs: ["4K Ultra HD", "Zoom 30x", "5,000m AGL"],
    status: "EN LINEA",
  },
  {
    id: "infrared",
    title: "Infrarroja (FLIR)",
    subtitle: "Vision Termica",
    desc: "Sensor termico no refrigerado de alto rendimiento. Detecta firmas de calor de vehiculos, personas y maquinaria a traves de vegetacion y en total oscuridad.",
    image: "/images/cam-thermal.jpg",
    specs: ["640x512px", "NETD <40mK", "Noche/Dia"],
    status: "EN LINEA",
  },
  {
    id: "oblique",
    title: "Multiespectral",
    subtitle: "Vista Oblicua",
    desc: "Sensor de 5 bandas para analisis de vegetacion, contaminacion hidrica y deteccion de cultivos ilicitos. Procesamiento a bordo con IA.",
    image: "/images/cam-angled.jpg",
    specs: ["5 Bandas", "NDVI en vivo", "IA a bordo"],
    status: "CALIBRANDO",
  },
  {
    id: "tracking",
    title: "Seguimiento IA",
    subtitle: "Tracking Automatico",
    desc: "Vision artificial con deteccion y seguimiento de multiples objetos en movimiento. Bounding boxes, clasificacion y prediccion de trayectoria en tiempo real.",
    image: "/images/cam-tracking.jpg",
    specs: ["12 Clases", "<120ms", "Multi-target"],
    status: "EN LINEA",
  },
]

export function CameraSection() {
  const [active, setActive] = useState(0)

  return (
    <section id="camaras" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Sistema de Sensores
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Perspectivas de camara multisensor
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Cada perspectiva demuestra como el sistema captura y procesa datos visuales
            en diferentes espectros y condiciones operativas.
          </p>
        </div>

        {/* Camera selector tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {cameras.map((cam, i) => (
            <button
              key={cam.id}
              onClick={() => setActive(i)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {cam.title}
            </button>
          ))}
        </div>

        {/* 2x2 grid: large active + 3 thumbnails */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Large active camera */}
          <div className="lg:col-span-2 relative rounded-xl overflow-hidden border border-border bg-card aspect-video">
            <Image
              src={cameras[active].image}
              alt={cameras[active].title}
              fill
              className="object-cover"
            />
            {/* HUD overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

            {/* Status indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded bg-background/70 backdrop-blur-sm border border-border/50">
              <span className={cn(
                "w-2 h-2 rounded-full",
                cameras[active].status === "EN LINEA" ? "bg-primary animate-pulse" : "bg-amber-400 animate-pulse"
              )} />
              <span className="text-[10px] font-mono text-foreground tracking-wider uppercase">
                {cameras[active].status}
              </span>
            </div>

            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-primary/50">
                <line x1="24" y1="4" x2="24" y2="16" stroke="currentColor" strokeWidth="1" />
                <line x1="24" y1="32" x2="24" y2="44" stroke="currentColor" strokeWidth="1" />
                <line x1="4" y1="24" x2="16" y2="24" stroke="currentColor" strokeWidth="1" />
                <line x1="32" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1" />
                <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            {/* Info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-primary uppercase tracking-wider mb-1">
                    {cameras[active].subtitle}
                  </p>
                  <h3 className="text-xl font-semibold text-foreground">
                    {cameras[active].title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-lg leading-relaxed">
                    {cameras[active].desc}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  {cameras[active].specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-1 text-[10px] font-mono bg-background/60 backdrop-blur-sm border border-border/50 rounded text-foreground text-center"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail grid */}
          <div className="grid grid-cols-1 gap-4">
            {cameras
              .filter((_, i) => i !== active)
              .map((cam, i) => {
                const originalIndex = cameras.findIndex((c) => c.id === cam.id)
                return (
                  <button
                    key={cam.id}
                    onClick={() => setActive(originalIndex)}
                    className="relative rounded-xl overflow-hidden border border-border bg-card aspect-video hover:border-primary/40 transition-colors group"
                  >
                    <Image
                      src={cam.image}
                      alt={cam.title}
                      fill
                      className="object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <p className="text-[10px] font-mono text-primary uppercase tracking-wider">
                        {cam.subtitle}
                      </p>
                      <p className="text-sm font-medium text-foreground">{cam.title}</p>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={cn(
                        "w-1.5 h-1.5 rounded-full block",
                        cam.status === "EN LINEA" ? "bg-primary" : "bg-amber-400"
                      )} />
                    </div>
                  </button>
                )
              })}
          </div>
        </div>
      </div>
    </section>
  )
}
