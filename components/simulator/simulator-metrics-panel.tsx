"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const models = [
  { name: "YOLOv8-ISR", tag: "Prod", accuracy: 98.7, precision: 97.2, recall: 96.8, f1: 97.0, latency: 118, fps: 24 },
  { name: "YOLOv8-Thermal", tag: "Prod", accuracy: 95.4, precision: 94.8, recall: 93.1, f1: 93.9, latency: 135, fps: 20 },
  { name: "ResNet50", tag: "Stg", accuracy: 99.1, precision: 98.5, recall: 97.9, f1: 98.2, latency: 89, fps: 32 },
]

export function SimulatorMetricsPanel() {
  const [activeModel, setActiveModel] = useState(0)
  const [liveLatency, setLiveLatency] = useState(models[0].latency)
  const [liveFps, setLiveFps] = useState(models[0].fps)

  const model = models[activeModel]

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLatency(model.latency + Math.round((Math.random() - 0.5) * 20))
      setLiveFps(model.fps + Math.round((Math.random() - 0.5) * 4))
    }, 1500)
    return () => clearInterval(interval)
  }, [model])

  return (
    <div className="p-4">
      {/* Model selector */}
      <div className="flex flex-col gap-1 mb-4">
        {models.map((m, i) => (
          <button
            key={m.name}
            onClick={() => setActiveModel(i)}
            className={cn(
              "flex items-center justify-between px-2.5 py-2 rounded-md text-[10px] transition-all border",
              activeModel === i
                ? "bg-primary/10 text-primary border-primary/40"
                : "bg-background text-muted-foreground border-border hover:text-foreground"
            )}
          >
            <span className="font-medium">{m.name}</span>
            <span className={cn(
              "px-1 py-0.5 rounded text-[8px] font-mono uppercase",
              m.tag === "Prod" ? "bg-primary/15 text-primary" : "bg-amber-400/15 text-amber-400"
            )}>
              {m.tag}
            </span>
          </button>
        ))}
      </div>

      {/* Live performance */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="p-2.5 rounded-lg border border-border bg-background text-center">
          <p className="text-[9px] text-muted-foreground mb-0.5">Latencia</p>
          <p className="text-lg font-mono font-semibold text-primary">
            {liveLatency}<span className="text-[9px] text-muted-foreground">ms</span>
          </p>
        </div>
        <div className="p-2.5 rounded-lg border border-border bg-background text-center">
          <p className="text-[9px] text-muted-foreground mb-0.5">FPS</p>
          <p className="text-lg font-mono font-semibold text-primary">
            {liveFps}<span className="text-[9px] text-muted-foreground">fps</span>
          </p>
        </div>
      </div>

      {/* Metric bars */}
      <div className="flex flex-col gap-3">
        {[
          { label: "Accuracy", value: model.accuracy },
          { label: "Precision", value: model.precision },
          { label: "Recall", value: model.recall },
          { label: "F1-Score", value: model.f1 },
        ].map((m) => (
          <div key={m.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-muted-foreground">{m.label}</span>
              <span className="text-[10px] font-mono text-foreground">{m.value}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${m.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline status */}
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
          Pipeline
        </p>
        <div className="flex flex-col gap-1.5">
          {[
            { step: "Captura", status: "ok" },
            { step: "Pre-procesamiento", status: "ok" },
            { step: "Inferencia", status: "ok" },
            { step: "NMS", status: "ok" },
            { step: "Post-procesamiento", status: "ok" },
            { step: "Alerta", status: "ok" },
          ].map((s) => (
            <div key={s.step} className="flex items-center justify-between py-1">
              <span className="text-[10px] text-muted-foreground">{s.step}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-[9px] font-mono text-primary">OK</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hardware */}
      <div className="mt-4 border-t border-border pt-4">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
          Hardware
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">GPU</span>
            <span className="text-[10px] font-mono text-foreground">Jetson Orin NX</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">Runtime</span>
            <span className="text-[10px] font-mono text-foreground">TensorRT 8.6</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">VRAM</span>
            <span className="text-[10px] font-mono text-foreground">4.2 / 8.0 GB</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">GPU Temp</span>
            <span className="text-[10px] font-mono text-foreground">62 C</span>
          </div>
        </div>
      </div>
    </div>
  )
}
