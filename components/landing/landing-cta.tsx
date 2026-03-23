"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "motion/react"

const smoothEase = [0.16, 1, 0.3, 1]

export function LandingCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-15%" })

  return (
    <section ref={ref} className="py-40 md:py-56 bg-background relative overflow-hidden">
      {/* Animated grid background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.02 } : {}}
        transition={{ duration: 2, ease: smoothEase }}
        style={{
          backgroundImage:
            "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full pointer-events-none"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
        transition={{ duration: 2, ease: smoothEase }}
        style={{
          background: "radial-gradient(circle, var(--primary) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: smoothEase }}
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-mono text-primary tracking-wider uppercase">
            Experiencia interactiva
          </span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight text-foreground"
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: smoothEase }}
          >
            Experimenta el poder del
          </motion.h2>
        </div>
        <div className="overflow-hidden mt-2">
          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight text-primary"
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: smoothEase }}
          >
            ISR autonomo
          </motion.h2>
        </div>

        <motion.p
          className="mt-10 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto text-pretty"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: smoothEase }}
        >
          Accede al simulador completo: camaras en tiempo real, detecciones de IA,
          telemetria de vuelo y metricas de modelo, todo en una sola interfaz inmersiva.
        </motion.p>

        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: smoothEase }}
        >
          <Link
            href="/simulator"
            className="group relative inline-flex items-center gap-3 px-14 py-5 bg-primary text-primary-foreground font-semibold rounded-xl text-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(56,189,248,0.4)] hover:scale-[1.03]"
          >
            {/* Animated shine effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary-foreground relative z-10">
              <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
            </svg>
            <span className="relative z-10">Iniciar Simulador</span>
          </Link>
        </motion.div>

        <motion.p
          className="mt-8 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9, ease: smoothEase }}
        >
          Sin registro. Acceso inmediato a la demo interactiva.
        </motion.p>
      </div>
    </section>
  )
}
