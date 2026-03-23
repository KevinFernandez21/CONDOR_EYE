"use client"

import { cn } from "@/lib/utils"
import Link from "next/link"

const metrics = [
  { label: "Accuracy", value: 98.7 },
  { label: "Precision", value: 97.2 },
  { label: "Recall", value: 96.8 },
  { label: "F1-Score", value: 97.0 },
  { label: "mAP@50", value: 96.5 },
]

const highlights = [
  {
    title: "YOLOv8-ISR",
    tag: "Produccion",
    tagColor: "bg-primary/15 text-primary",
    stat: "118ms",
    statLabel: "Latencia E2E",
  },
  {
    title: "YOLOv8-Thermal",
    tag: "Produccion",
    tagColor: "bg-primary/15 text-primary",
    stat: "135ms",
    statLabel: "Latencia E2E",
  },
  {
    title: "ResNet50-Classify",
    tag: "Staging",
    tagColor: "bg-amber-400/15 text-amber-400",
    stat: "89ms",
    statLabel: "Latencia E2E",
  },
]

export function PreviewMetrics() {
  return (
    <section id="metricas" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
              Rendimiento
            </p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
              Metricas que respaldan la precision
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              Modelos validados en escenarios reales con datos de vuelo ecuatorianos.
            </p>
          </div>
          <Link
            href="/simulator"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 border border-primary/40 text-primary text-sm font-medium rounded-lg hover:bg-primary/10 transition-colors"
          >
            Metricas en vivo
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Metric bars */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-6">
              YOLOv8-ISR -- Modelo Principal
            </h3>
            <div className="flex flex-col gap-5">
              {metrics.map((m) => {
                const pct = Math.min((m.value / 100) * 100, 100)
                return (
                  <div key={m.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-muted-foreground">{m.label}</span>
                      <span className="text-sm font-mono text-foreground">{m.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Model highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="p-5 rounded-xl border border-border bg-card flex items-center justify-between hover:border-primary/30 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base font-semibold text-foreground">{h.title}</span>
                    <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider", h.tagColor)}>
                      {h.tag}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{h.statLabel}</p>
                </div>
                <span className="text-3xl font-mono font-semibold text-primary">{h.stat}</span>
              </div>
            ))}

            {/* Production readiness mini cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "GPU Optimizado", ok: true },
                { label: "Edge Deploy", ok: true },
                { label: "Drift Monitor", ok: true },
                { label: "A/B Testing", ok: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-lg border border-border bg-card flex items-center gap-2"
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center shrink-0",
                      item.ok ? "bg-primary/20" : "bg-amber-400/20"
                    )}
                  >
                    {item.ok ? (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" className="text-amber-400">
                        <circle cx="12" cy="12" r="3" fill="currentColor" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
