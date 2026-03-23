"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "motion/react"

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (hasAnimated) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true)
          const duration = 2500
          const steps = 80
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current * 10) / 10)
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasAnimated, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count.toFixed(suffix === "%" ? 1 : 0)}{suffix}
    </span>
  )
}

export function LandingHero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"])

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      {/* Sticky hero container */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Video background with parallax */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center bg-zinc-950" 
          style={{ y, scale }}
        >
          {/* Fallback background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
          
          <video
            src="/Video_Sin_Letras_Generado.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
            poster="/images/hero-drone.jpg"
          />
        </motion.div>

        {/* Dark overlays for text readability */}
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

        {/* Content */}
        <motion.div
          className="relative z-10 h-full flex flex-col items-center justify-center px-6"
          style={{ opacity, y: textY }}
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-primary tracking-wider uppercase">
              Plataforma ISR v2.0
            </span>
          </motion.div>

          {/* Main headline - cinematic reveal */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ 
                duration: 1.4, 
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.9] text-foreground text-center"
            >
              Tus ojos en lo
            </motion.h1>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ 
                duration: 1.4, 
                delay: 0.7,
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.9] text-primary text-center"
            >
              desconocido
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 1.1,
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="mt-12 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed text-center text-pretty"
          >
            Liderando el futuro de la autonomia impulsada por IA
            en misiones civiles y de defensa.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 1.4,
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="/simulator"
              className="group relative inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-semibold rounded-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] hover:scale-[1.02]"
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Iniciar Simulador
              </span>
              {/* Shine effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
            <a
              href="#misiones"
              className="px-10 py-4 border border-foreground/20 text-foreground font-medium rounded-lg hover:bg-foreground/5 hover:border-foreground/30 transition-all duration-300"
            >
              Ver Misiones
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div style={{ opacity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
              Scroll
            </span>
            <div className="w-6 h-10 rounded-full border border-muted-foreground/30 flex justify-center pt-2">
              <motion.div
                className="w-1 h-2 bg-primary rounded-full"
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
          </motion.div>
        </motion.div>

        {/* Corner stats HUD */}
        <motion.div style={{ opacity }} className="absolute bottom-10 right-10 hidden lg:flex flex-col gap-5 text-right">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
          {[
            { value: 98.7, suffix: "%", label: "Precision IA" },
            { value: 120, suffix: "ms", label: "Latencia" },
            { value: 24, suffix: "/7", label: "Monitoreo" },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label} 
              className="flex flex-col"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-2xl font-mono font-semibold text-primary">
                {i === 2 ? "24/7" : <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
