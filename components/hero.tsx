"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function Hero() {
  const [loaded, setLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section id="demo" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background with fallback image */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/images/hero-drone.jpg"
        >
          <source
            src="https://videos.pexels.com/video-files/6010489/6010489-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <Image
          src="/images/hero-drone.jpg"
          alt="Vista aerea ISR del territorio ecuatoriano"
          fill
          className="object-cover"
          priority
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        {/* Scanline effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
          }}
        />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 mx-auto max-w-5xl px-6 pt-32 pb-20 text-center transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-mono text-primary tracking-wider uppercase">
            Plataforma ISR v2.0 -- en vivo
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-foreground text-balance">
          Inteligencia Aerea
          <br />
          <span className="text-primary">en Tiempo Real</span>
        </h1>

        <p className="mt-8 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed text-pretty">
          Vision artificial de grado militar para vigilancia territorial, control de fronteras
          y proteccion de infraestructura critica. Deteccion, clasificacion y alerta autonoma.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#dashboard"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity text-sm"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
              <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
            </svg>
            Probar el Software
          </a>
          <a
            href="#camaras"
            className="px-8 py-4 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors text-sm"
          >
            Ver Capacidades
          </a>
        </div>

        {/* HUD-style stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "98.7%", label: "Precision de Deteccion" },
            { value: "<120ms", label: "Tiempo de Inferencia" },
            { value: "24/7", label: "Monitoreo Continuo" },
            { value: "12+", label: "Clases de Objetos" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-semibold text-primary font-mono">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-8 border-2 border-muted-foreground/40 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-muted-foreground/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
