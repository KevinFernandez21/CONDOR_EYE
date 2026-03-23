"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts"

const models = [
  {
    name: "YOLOv8-ISR",
    tag: "Produccion",
    accuracy: 98.7,
    precision: 97.2,
    recall: 96.8,
    f1: 97.0,
    latency: 118,
    inference: 45,
    mAP50: 96.5,
    mAP50_95: 82.3,
  },
  {
    name: "YOLOv8-Thermal",
    tag: "Produccion",
    accuracy: 95.4,
    precision: 94.8,
    recall: 93.1,
    f1: 93.9,
    latency: 135,
    inference: 52,
    mAP50: 93.2,
    mAP50_95: 78.1,
  },
  {
    name: "ResNet50-Classify",
    tag: "Staging",
    accuracy: 99.1,
    precision: 98.5,
    recall: 97.9,
    f1: 98.2,
    latency: 89,
    inference: 32,
    mAP50: 98.0,
    mAP50_95: 85.6,
  },
]

function MetricBar({ label, value, max = 100, unit = "%" }: { label: string; value: number; max?: number; unit?: string }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-mono text-foreground">
          {value}{unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function MetricsSection() {
  const [activeModel, setActiveModel] = useState(0)
  const model = models[activeModel]

  const radarData = [
    { metric: "Accuracy", value: model.accuracy },
    { metric: "Precision", value: model.precision },
    { metric: "Recall", value: model.recall },
    { metric: "F1-Score", value: model.f1 },
    { metric: "mAP@50", value: model.mAP50 },
    { metric: "mAP@50-95", value: model.mAP50_95 },
  ]

  const comparisonData = models.map((m) => ({
    name: m.name.split("-")[1] || m.name,
    Accuracy: m.accuracy,
    Precision: m.precision,
    Recall: m.recall,
    F1: m.f1,
  }))

  return (
    <section id="metricas" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Rendimiento del Modelo
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Metricas del Modelo
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Indicadores clave de rendimiento que demuestran la fiabilidad, robustez y disponibilidad
            para produccion de nuestros modelos de IA.
          </p>
        </div>

        {/* Model selector */}
        <div className="flex flex-wrap gap-3 mb-12">
          {models.map((m, i) => (
            <button
              key={m.name}
              onClick={() => setActiveModel(i)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all border",
                activeModel === i
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary text-secondary-foreground border-border hover:border-primary/30"
              )}
            >
              {m.name}
              <span className={cn(
                "px-1.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider",
                m.tag === "Produccion"
                  ? "bg-primary/20 text-primary"
                  : "bg-amber-400/20 text-amber-400"
              )}>
                {m.tag}
              </span>
            </button>
          ))}
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Primary metrics card */}
          <div className="lg:col-span-1 p-6 rounded-xl border border-border bg-background">
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
              Metricas Principales
            </h3>
            <div className="flex flex-col gap-5">
              <MetricBar label="Accuracy" value={model.accuracy} />
              <MetricBar label="Precision" value={model.precision} />
              <MetricBar label="Recall" value={model.recall} />
              <MetricBar label="F1-Score" value={model.f1} />
              <MetricBar label="mAP@50" value={model.mAP50} />
              <MetricBar label="mAP@50-95" value={model.mAP50_95} />
            </div>

            {/* Latency cards */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-lg border border-border bg-card text-center">
                <p className="text-2xl font-mono font-semibold text-primary">{model.latency}<span className="text-sm text-muted-foreground ml-0.5">ms</span></p>
                <p className="text-xs text-muted-foreground mt-1">Latencia E2E</p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-card text-center">
                <p className="text-2xl font-mono font-semibold text-primary">{model.inference}<span className="text-sm text-muted-foreground ml-0.5">ms</span></p>
                <p className="text-xs text-muted-foreground mt-1">Inferencia</p>
              </div>
            </div>
          </div>

          {/* Radar chart */}
          <div className="p-6 rounded-xl border border-border bg-background">
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
              Perfil de Rendimiento
            </h3>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[60, 100]}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                    axisLine={false}
                  />
                  <Radar
                    name={model.name}
                    dataKey="value"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "var(--foreground)"
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Comparison bar chart */}
          <div className="p-6 rounded-xl border border-border bg-background">
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
              Comparacion de Modelos
            </h3>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData} layout="vertical" barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" domain={[80, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "var(--foreground)"
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                  <Bar dataKey="Accuracy" fill="var(--chart-1)" radius={[0, 4, 4, 0]} barSize={10} />
                  <Bar dataKey="Precision" fill="var(--chart-2)" radius={[0, 4, 4, 0]} barSize={10} />
                  <Bar dataKey="Recall" fill="var(--chart-3)" radius={[0, 4, 4, 0]} barSize={10} />
                  <Bar dataKey="F1" fill="var(--chart-4)" radius={[0, 4, 4, 0]} barSize={10} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Production readiness badges */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "GPU Optimizado", detail: "NVIDIA Jetson Orin NX", ok: true },
            { label: "Edge Deploy", detail: "TensorRT / ONNX Runtime", ok: true },
            { label: "Drift Monitor", detail: "Deteccion automatica de degradacion", ok: true },
            { label: "A/B Testing", detail: "Despliegue canary integrado", ok: false },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl border border-border bg-background flex items-start gap-3"
            >
              <div className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                item.ok ? "bg-primary/20" : "bg-amber-400/20"
              )}>
                {item.ok ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-primary">
                    <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-amber-400">
                    <circle cx="12" cy="12" r="1" fill="currentColor" />
                    <circle cx="12" cy="7" r="1" fill="currentColor" />
                    <circle cx="12" cy="17" r="1" fill="currentColor" />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
