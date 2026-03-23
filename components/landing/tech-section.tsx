"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, useInView } from "motion/react"

const smoothEase = [0.16, 1, 0.3, 1]

const capabilities = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4m0 14v4M4.22 4.22l2.83 2.83m9.9 9.9l2.83 2.83M1 12h4m14 0h4M4.22 19.78l2.83-2.83m9.9-9.9l2.83-2.83" />
      </svg>
    ),
    title: "Vision Electro-Optica",
    description: "Camara 4K estabilizada con zoom optico 40x para identificacion de alta precision a 5,000m de altitud.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10" />
        <path d="M12 12l8-8" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    title: "Infrarrojo Termico",
    description: "Sensor FLIR de alta sensibilidad para operaciones nocturnas y deteccion termica de objetivos ocultos.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="m6 10 4 2-4 2" />
        <path d="M14 12h4" />
      </svg>
    ),
    title: "IA Edge Computing",
    description: "Inferencia de modelos YOLO directamente en la plataforma para deteccion y clasificacion en tiempo real.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Comunicacion Segura",
    description: "Enlace de datos encriptado AES-256 con redundancia satelital para operaciones mas alla del horizonte.",
  },
]

export function TechSection() {
  const containerRef = useRef(null)
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-10%" })
  const imageRef = useRef(null)
  const imageInView = useInView(imageRef, { once: true, margin: "-10%" })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"])

  return (
    <section id="tecnologia" ref={containerRef} className="py-32 md:py-48 bg-card overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-24">
          <motion.span
            className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary uppercase tracking-wider mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: smoothEase }}
          >
            Tecnologia
          </motion.span>

          <motion.h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground"
            initial={{ opacity: 0, y: 50 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.1, ease: smoothEase }}
          >
            Sistemas Aereos{" "}
            <span className="text-primary">No Tripulados</span>
          </motion.h2>

          <motion.p
            className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: smoothEase }}
          >
            Condor Eye ofrece lineas de productos orientadas a misiones a traves
            de su unidad de negocios de sistemas aereos no tripulados.
          </motion.p>
        </div>

        {/* Ground station image with parallax */}
        <motion.div
          ref={imageRef}
          className="relative rounded-2xl overflow-hidden mb-24 aspect-[21/9] border border-border/30 shadow-2xl"
          initial={{ opacity: 0, y: 60 }}
          animate={imageInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: smoothEase }}
        >
          <motion.div className="absolute inset-0" style={{ y: imageY }}>
            <Image
              src="/images/ground-station.jpg"
              alt="Centro de control de operaciones"
              fill
              className="object-cover scale-110"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

          {/* Overlay content */}
          <div className="absolute inset-0 flex items-center">
            <div className="px-10 md:px-16 max-w-xl">
              <motion.h3
                className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground mb-6"
                initial={{ opacity: 0, x: -40 }}
                animate={imageInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.3, ease: smoothEase }}
              >
                Inteligencia en tiempo real como servicio
              </motion.h3>
              <motion.p
                className="text-muted-foreground text-lg leading-relaxed"
                initial={{ opacity: 0, x: -40 }}
                animate={imageInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.4, ease: smoothEase }}
              >
                Centro de operaciones con fusion de datos multi-sensor,
                analisis de IA y distribucion de inteligencia en tiempo real.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={imageInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.5, ease: smoothEase }}
              >
                <Link
                  href="/simulator"
                  className="mt-8 inline-flex items-center gap-2 text-primary hover:gap-4 transition-all duration-500 font-medium text-lg"
                >
                  Explorar ATLAS
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              className="group p-8 rounded-2xl border border-border/50 bg-background hover:border-primary/40 hover:shadow-lg transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: smoothEase }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                {cap.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {cap.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
