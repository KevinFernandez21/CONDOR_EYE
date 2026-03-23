"use client"

import Image from "next/image"
import Link from "next/link"

const cameras = [
  {
    title: "Electro-Optica",
    desc: "4K a 5,000m de altitud",
    image: "/images/cam-top.jpg",
    status: "EN LINEA",
  },
  {
    title: "Infrarroja FLIR",
    desc: "Vision nocturna avanzada",
    image: "/images/cam-thermal.jpg",
    status: "EN LINEA",
  },
  {
    title: "Multiespectral",
    desc: "5 bandas con NDVI en vivo",
    image: "/images/cam-angled.jpg",
    status: "CALIBRANDO",
  },
  {
    title: "Seguimiento IA",
    desc: "Tracking multi-objeto",
    image: "/images/cam-tracking.jpg",
    status: "EN LINEA",
  },
]

export function PreviewCameras() {
  return (
    <section id="camaras" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
              Sistema de Sensores
            </p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
              4 perspectivas. Un sistema unificado.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              Sensores intercambiables con procesamiento a bordo para cada escenario operativo.
            </p>
          </div>
          <Link
            href="/simulator"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 border border-primary/40 text-primary text-sm font-medium rounded-lg hover:bg-primary/10 transition-colors"
          >
            Explorar en Simulador
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* 2x2 bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cameras.map((cam) => (
            <div
              key={cam.title}
              className="group relative rounded-xl overflow-hidden border border-border bg-card aspect-[16/10] hover:border-primary/40 transition-colors"
            >
              <Image
                src={cam.image}
                alt={cam.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

              {/* Status badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded bg-background/60 backdrop-blur-sm border border-border/50">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    cam.status === "EN LINEA" ? "bg-primary animate-pulse" : "bg-amber-400 animate-pulse"
                  }`}
                />
                <span className="text-[10px] font-mono text-foreground tracking-wider uppercase">
                  {cam.status}
                </span>
              </div>

              {/* Crosshair center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <svg width="36" height="36" viewBox="0 0 48 48" fill="none" className="text-primary/60">
                  <line x1="24" y1="8" x2="24" y2="18" stroke="currentColor" strokeWidth="1" />
                  <line x1="24" y1="30" x2="24" y2="40" stroke="currentColor" strokeWidth="1" />
                  <line x1="8" y1="24" x2="18" y2="24" stroke="currentColor" strokeWidth="1" />
                  <line x1="30" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="1" />
                  <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>

              {/* Info bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-semibold text-foreground">{cam.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{cam.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
