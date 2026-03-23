"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion, useInView, useScroll, useTransform } from "motion/react"

const smoothEase = [0.16, 1, 0.3, 1]

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

const stats = [
  { value: 640, suffix: "km", label: "Alcance Maximo", description: "Radio de operacion sin repostaje" },
  { value: 18, suffix: "h", label: "Autonomia de Vuelo", description: "Tiempo en mision continua" },
  { value: 98, suffix: "%", label: "Tasa de Exito", description: "Misiones completadas con exito" },
  { value: 120, suffix: "ms", label: "Latencia IA", description: "Tiempo de inferencia por frame" },
]

const features = [
  {
    title: "Deteccion Multi-Clase",
    description: "Identificacion simultanea de vehiculos, embarcaciones, personas y anomalias termicas con un solo modelo unificado.",
    image: "/images/cam-tracking.jpg",
  },
  {
    title: "Fusion de Sensores",
    description: "Combinacion inteligente de datos EO, IR y multiespectral para maximizar la deteccion en cualquier condicion.",
    image: "/images/cam-thermal.jpg",
  },
  {
    title: "Telemetria en Tiempo Real",
    description: "Transmision cifrada de datos de vuelo, posicion y alertas a traves de enlace satelital redundante.",
    image: "/images/ground-station.jpg",
  },
]

export function CapabilitiesSection() {
  const containerRef = useRef(null)
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-10%" })
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])

  return (
    <section id="capacidades" ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src="/images/hero-drone.jpg"
          alt="Fondo de capacidades"
          fill
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/98 to-background" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Stats row */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 mb-40">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 60 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.15, ease: smoothEase }}
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-mono font-bold text-primary">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-4 text-base md:text-lg font-semibold text-foreground">
                {stat.label}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: smoothEase }}
        >
          <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary uppercase tracking-wider mb-10">
            Capacidades
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
            Inteligencia que{" "}
            <span className="text-primary">trasciende</span>
          </h2>
        </motion.div>

        {/* Feature cards with alternating layout */}
        <div className="space-y-32 md:space-y-40">
          {features.map((feature, i) => {
            const featureRef = useRef(null)
            const featureInView = useInView(featureRef, { once: true, margin: "-10%" })
            
            return (
              <div
                key={feature.title}
                ref={featureRef}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}
              >
                {/* Image */}
                <motion.div
                  className={`relative aspect-[16/10] rounded-2xl overflow-hidden border border-border/30 shadow-2xl ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  initial={{ opacity: 0, scale: 0.9, x: i % 2 === 0 ? -60 : 60 }}
                  animate={featureInView ? { opacity: 1, scale: 1, x: 0 } : {}}
                  transition={{ duration: 1.3, ease: smoothEase }}
                >
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />

                  {/* Corner HUD elements */}
                  <motion.div 
                    className="absolute top-5 left-5 flex items-center gap-2 px-3 py-2 bg-background/70 backdrop-blur-md rounded-lg border border-border/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={featureInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4, ease: smoothEase }}
                  >
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[11px] font-mono text-foreground uppercase tracking-wider">
                      ACTIVO
                    </span>
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div 
                  className={i % 2 === 1 ? "lg:order-1" : ""}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 60 : -60 }}
                  animate={featureInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.1, ease: smoothEase }}
                >
                  <motion.div
                    className="w-16 h-1 bg-primary mb-8"
                    initial={{ scaleX: 0 }}
                    animate={featureInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.3, ease: smoothEase }}
                    style={{ transformOrigin: "left" }}
                  />
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
                    {feature.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                    {feature.description}
                  </p>
                  <motion.div
                    className="mt-10 inline-flex items-center gap-2 text-primary font-medium text-lg cursor-pointer group"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.4, ease: smoothEase }}
                  >
                    Explorar mas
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
                  </motion.div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
