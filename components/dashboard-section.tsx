"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

/* ── Simulated live telemetry data ── */
function useTelemetry() {
  const [data, setData] = useState({
    altitude: 4200,
    speed: 85,
    heading: 142,
    battery: 73,
    gpsLat: -0.1807,
    gpsLng: -78.4678,
    signalStrength: 94,
    temp: 22,
    windSpeed: 12,
    flightTime: "02:14:32",
    distanceCovered: 187.4,
    fuelRate: 2.1,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        altitude: prev.altitude + Math.round((Math.random() - 0.5) * 20),
        speed: Math.max(60, Math.min(120, prev.speed + Math.round((Math.random() - 0.5) * 6))),
        heading: (prev.heading + Math.round((Math.random() - 0.5) * 4) + 360) % 360,
        battery: Math.max(0, prev.battery - 0.01),
        signalStrength: Math.max(80, Math.min(100, prev.signalStrength + Math.round((Math.random() - 0.5) * 3))),
        temp: prev.temp + Math.round((Math.random() - 0.5) * 2),
        windSpeed: Math.max(5, Math.min(25, prev.windSpeed + Math.round((Math.random() - 0.5) * 3))),
        distanceCovered: +(prev.distanceCovered + 0.1).toFixed(1),
        fuelRate: +(Math.max(1.5, Math.min(3.0, prev.fuelRate + (Math.random() - 0.5) * 0.2))).toFixed(1),
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return data
}

/* ── Simulated detection log ── */
const detectionTypes = [
  { type: "Vehiculo", confidence: 97.3, class: "Camioneta", color: "text-primary" },
  { type: "Persona", confidence: 94.1, class: "Civil", color: "text-primary" },
  { type: "Embarcacion", confidence: 89.7, class: "Lancha rapida", color: "text-amber-400" },
  { type: "Estructura", confidence: 96.2, class: "Campamento temporal", color: "text-amber-400" },
  { type: "Vehiculo", confidence: 91.5, class: "Motocicleta", color: "text-primary" },
  { type: "Anomalia termica", confidence: 85.3, class: "Foco de calor", color: "text-red-400" },
  { type: "Persona", confidence: 92.8, class: "Grupo (4)", color: "text-amber-400" },
  { type: "Vehiculo", confidence: 98.1, class: "Camion cisterna", color: "text-primary" },
]

function useDetections() {
  const [detections, setDetections] = useState(detectionTypes.slice(0, 5))

  useEffect(() => {
    const interval = setInterval(() => {
      const newDetection = detectionTypes[Math.floor(Math.random() * detectionTypes.length)]
      const withTimestamp = {
        ...newDetection,
        confidence: +(newDetection.confidence + (Math.random() - 0.5) * 4).toFixed(1),
        time: new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      }
      setDetections((prev) => [withTimestamp, ...prev.slice(0, 6)])
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return detections
}

/* ── Telemetry Row ── */
function TelRow({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-mono text-foreground">
        {value}
        {unit && <span className="text-xs text-muted-foreground ml-1">{unit}</span>}
      </span>
    </div>
  )
}

export function DashboardSection() {
  const tel = useTelemetry()
  const detections = useDetections()

  return (
    <section id="dashboard" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Centro de Operaciones
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Dashboard en tiempo real
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Interfaz operativa con telemetria en vivo, feed de video, registro de detecciones
            e informacion de consumo del sistema.
          </p>
        </div>

        {/* Dashboard container */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-secondary/50">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono text-primary tracking-wider uppercase">Mision activa</span>
              <span className="text-xs font-mono text-muted-foreground">-- ISR-EC-2026-047</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-muted-foreground">
                {tel.flightTime}
              </span>
              <div className="flex items-center gap-1.5">
                <div className={cn(
                  "w-4 h-2 rounded-sm border",
                  tel.battery > 50
                    ? "border-primary bg-primary/40"
                    : tel.battery > 20
                    ? "border-amber-400 bg-amber-400/40"
                    : "border-red-400 bg-red-400/40"
                )}>
                  <div
                    className={cn(
                      "h-full rounded-sm",
                      tel.battery > 50 ? "bg-primary" : tel.battery > 20 ? "bg-amber-400" : "bg-red-400"
                    )}
                    style={{ width: `${tel.battery}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">{Math.round(tel.battery)}%</span>
              </div>
            </div>
          </div>

          {/* Main grid: 2 cols top, 2 cols bottom -- matching wireframe */}
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Top left: Informacion Consumo */}
            <div className="p-5 border-b border-border lg:border-r">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
                Informacion de Consumo
              </h3>
              <div className="flex flex-col">
                <TelRow label="Tiempo de vuelo" value={tel.flightTime} />
                <TelRow label="Distancia cubierta" value={tel.distanceCovered} unit="km" />
                <TelRow label="Consumo energetico" value={tel.fuelRate} unit="kW/h" />
                <TelRow label="Bateria restante" value={Math.round(tel.battery)} unit="%" />
                <TelRow label="Velocidad crucero" value={tel.speed} unit="km/h" />
                <TelRow label="Senal de enlace" value={tel.signalStrength} unit="%" />
                <TelRow label="Temperatura ext." value={tel.temp} unit="C" />
                <TelRow label="Viento" value={tel.windSpeed} unit="km/h" />
              </div>
            </div>

            {/* Top right: Video Feed */}
            <div className="p-5 border-b border-border">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
                Video en Vivo
              </h3>
              <div className="relative rounded-lg overflow-hidden aspect-video bg-background border border-border">
                <Image
                  src="/images/cam-tracking.jpg"
                  alt="Feed de video en vivo con detecciones IA"
                  fill
                  className="object-cover"
                />
                {/* HUD overlay */}
                <div className="absolute inset-0">
                  {/* Timestamp */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-foreground">
                    LIVE -- CAM 01 -- EO/IR
                  </div>
                  {/* Coords */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-muted-foreground">
                    {tel.gpsLat.toFixed(4)}, {tel.gpsLng.toFixed(4)}
                  </div>
                  {/* Altitude bar */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3">
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2 py-1 rounded">
                      ALT {tel.altitude}m
                    </span>
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2 py-1 rounded">
                      HDG {tel.heading}deg
                    </span>
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2 py-1 rounded">
                      SPD {tel.speed}km/h
                    </span>
                  </div>
                  {/* REC indicator */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-red-500/80 backdrop-blur-sm rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
                    <span className="text-[10px] font-mono text-foreground font-semibold">REC</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom left: Detecciones */}
            <div className="p-5 lg:border-r border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Detecciones
                </h3>
                <span className="px-2 py-0.5 rounded bg-primary/10 text-[10px] font-mono text-primary">
                  {detections.length} activas
                </span>
              </div>
              <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto">
                {detections.map((d, i) => (
                  <div
                    key={`${d.type}-${i}`}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border bg-background transition-all",
                      i === 0 ? "border-primary/30 bg-primary/5" : "border-border"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-md flex items-center justify-center text-[10px] font-mono font-bold",
                        d.type === "Vehiculo" ? "bg-primary/15 text-primary" :
                        d.type === "Persona" ? "bg-primary/15 text-primary" :
                        d.type === "Anomalia termica" ? "bg-red-400/15 text-red-400" :
                        "bg-amber-400/15 text-amber-400"
                      )}>
                        {d.type === "Vehiculo" ? "VH" :
                         d.type === "Persona" ? "PR" :
                         d.type === "Embarcacion" ? "EM" :
                         d.type === "Estructura" ? "ES" :
                         d.type === "Anomalia termica" ? "AT" : "??"}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{d.type}</p>
                        <p className="text-xs text-muted-foreground">{'class' in d ? (d as { class: string }).class : ''}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn("text-sm font-mono font-semibold", d.color)}>
                        {d.confidence}%
                      </p>
                      {'time' in d && (
                        <p className="text-[10px] font-mono text-muted-foreground">{(d as { time: string }).time}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom right: Telemetria */}
            <div className="p-5">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
                Telemetria de Vuelo
              </h3>

              {/* Compass / heading display */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32">
                  <svg viewBox="0 0 128 128" className="w-full h-full">
                    <circle cx="64" cy="64" r="58" stroke="var(--border)" strokeWidth="1" fill="none" />
                    <circle cx="64" cy="64" r="48" stroke="var(--border)" strokeWidth="0.5" fill="none" strokeDasharray="2 4" />
                    {/* Cardinal directions */}
                    <text x="64" y="16" textAnchor="middle" className="fill-foreground text-[10px] font-mono">N</text>
                    <text x="116" y="68" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">E</text>
                    <text x="64" y="120" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">S</text>
                    <text x="12" y="68" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">W</text>
                    {/* Heading needle */}
                    <line
                      x1="64" y1="64"
                      x2={64 + 38 * Math.sin((tel.heading * Math.PI) / 180)}
                      y2={64 - 38 * Math.cos((tel.heading * Math.PI) / 180)}
                      stroke="var(--primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="64" cy="64" r="3" fill="var(--primary)" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-mono font-semibold text-primary mt-8">{tel.heading}{'°'}</span>
                  </div>
                </div>
              </div>

              {/* Telemetry grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Altitud", value: `${tel.altitude}`, unit: "m" },
                  { label: "Velocidad", value: `${tel.speed}`, unit: "km/h" },
                  { label: "Lat", value: tel.gpsLat.toFixed(4), unit: "" },
                  { label: "Lng", value: tel.gpsLng.toFixed(4), unit: "" },
                  { label: "Senal", value: `${tel.signalStrength}`, unit: "%" },
                  { label: "Viento", value: `${tel.windSpeed}`, unit: "km/h" },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-lg border border-border bg-background text-center">
                    <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-lg font-mono font-semibold text-foreground">
                      {item.value}
                      {item.unit && <span className="text-xs text-muted-foreground ml-0.5">{item.unit}</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
