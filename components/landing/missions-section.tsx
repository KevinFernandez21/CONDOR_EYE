"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "motion/react"

const missions = [
  {
    id: "maritime",
    tag: "Mision Maritima",
    title: "Vigilancia Costera",
    subtitle: "Protegiendo 2,237km de litoral",
    description:
      "Patrullaje autonomo de zona economica exclusiva, deteccion de embarcaciones no autorizadas y monitoreo de trafico maritimo en tiempo real.",
    image: "/images/mission-maritime.jpg",
    stats: [
      { value: "640km", label: "Alcance" },
      { value: "18h", label: "Autonomia" },
      { value: "24/7", label: "Cobertura" },
    ],
  },
  {
    id: "border",
    tag: "Mision Fronteriza",
    title: "Control de Fronteras",
    subtitle: "2,010km de frontera monitoreados",
    description:
      "Deteccion termica nocturna de cruces ilegales, rastreo de rutas de trafico y coordinacion con fuerzas terrestres mediante alertas automaticas.",
    image: "/images/mission-border.jpg",
    stats: [
      { value: "FLIR", label: "Sensor" },
      { value: "<5min", label: "Respuesta" },
      { value: "98.7%", label: "Deteccion" },
    ],
  },
  {
    id: "infrastructure",
    tag: "Mision Critica",
    title: "Infraestructura Critica",
    subtitle: "Oleoductos, presas y redes electricas",
    description:
      "Inspeccion automatizada de activos estrategicos, deteccion de anomalias termicas y vigilancia perimetral con IA para prevenir sabotaje.",
    image: "/images/mission-infrastructure.jpg",
    stats: [
      { value: "Multi", label: "Espectral" },
      { value: "IA", label: "Anomalias" },
      { value: "4K", label: "Resolucion" },
    ],
  },
]

// Smooth easing curve
const smoothEase = [0.16, 1, 0.3, 1] as const

function MissionCard({
  mission,
  index,
}: {
  mission: (typeof missions)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-15%" })

  return (
    <div
      ref={ref}
      className="relative flex items-center py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div
            className={index % 2 === 1 ? "lg:order-2" : ""}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: smoothEase }}
          >
            <motion.span
              className="inline-block px-3 py-1.5 rounded border border-primary/30 bg-primary/10 text-xs font-mono text-primary uppercase tracking-wider mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
            >
              {mission.tag}
            </motion.span>

            <motion.h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground leading-[1.05]"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: smoothEase }}
            >
              {mission.title}
            </motion.h2>

            <motion.p
              className="mt-4 text-xl md:text-2xl text-primary font-medium"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: smoothEase }}
            >
              {mission.subtitle}
            </motion.p>

            <motion.p
              className="mt-6 text-muted-foreground leading-relaxed text-lg max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: smoothEase }}
            >
              {mission.description}
            </motion.p>

            {/* Stats */}
            <motion.div
              className="mt-12 flex gap-10"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.4, ease: smoothEase }}
            >
              {mission.stats.map((stat, i) => (
                <motion.div 
                  key={stat.label} 
                  className="flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: smoothEase }}
                >
                  <span className="text-3xl md:text-4xl font-mono font-semibold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7, ease: smoothEase }}
              className="mt-12"
            >
              <Link
                href="/simulator"
                className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all duration-500 font-medium text-lg"
              >
                Ver en Simulador
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.4, ease: smoothEase }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/30 shadow-2xl">
              <Image
                src={mission.image}
                alt={mission.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />

              {/* HUD overlay */}
              <motion.div 
                className="absolute top-5 left-5 flex items-center gap-2 px-3 py-2 bg-background/70 backdrop-blur-md rounded-lg border border-border/50"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: smoothEase }}
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[11px] font-mono text-foreground uppercase tracking-wider">
                  EN VIVO
                </span>
              </motion.div>

              {/* Corner brackets */}
              <motion.div 
                className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/50 rounded-tr-lg"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8, ease: smoothEase }}
              />
              <motion.div 
                className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/50 rounded-bl-lg"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.9, ease: smoothEase }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export function MissionsSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })

  return (
    <section id="misiones" className="bg-background">
      {/* Section header */}
      <div ref={headerRef} className="py-32 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <motion.span 
            className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary uppercase tracking-wider mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: smoothEase }}
          >
            Cuando una mision llama
          </motion.span>

          <motion.h2 
            className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground leading-[1.1]"
            initial={{ opacity: 0, y: 40 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.1, ease: smoothEase }}
          >
            Condor Eye{" "}
            <span className="text-primary">responde</span>
          </motion.h2>

          <motion.p 
            className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: smoothEase }}
          >
            Sistemas aereos no tripulados orientados a misiones, proporcionando
            inteligencia y datos como servicio para operaciones criticas.
          </motion.p>
        </div>

        {/* Animated line */}
        <motion.div
          className="mt-16 mx-auto w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={headerInView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: smoothEase }}
        />
      </div>

      {/* Mission cards */}
      {missions.map((mission, i) => (
        <MissionCard key={mission.id} mission={mission} index={i} />
      ))}
    </section>
  )
}
