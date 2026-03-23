"use client"

import { cn } from "@/lib/utils"

interface TelemetryData {
  altitude: number
  speed: number
  heading: number
  battery: number
  gpsLat: number
  gpsLng: number
  signalStrength: number
  temp: number
  windSpeed: number
  flightTime: number
  distanceCovered: number
  fuelRate: number
  pitch: number
  roll: number
  yaw: number
}

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export function SimulatorTelemetry({ telemetry }: { telemetry: TelemetryData }) {
  const tel = telemetry

  return (
    <div className="p-4">
      {/* Compass */}
      <div className="flex items-center justify-center mb-5">
        <div className="relative w-28 h-28">
          <svg viewBox="0 0 128 128" className="w-full h-full">
            <circle cx="64" cy="64" r="56" stroke="var(--border)" strokeWidth="1" fill="none" />
            <circle cx="64" cy="64" r="44" stroke="var(--border)" strokeWidth="0.5" fill="none" strokeDasharray="2 4" />
            <text x="64" y="18" textAnchor="middle" className="fill-foreground text-[10px] font-mono">N</text>
            <text x="112" y="68" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">E</text>
            <text x="64" y="118" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">S</text>
            <text x="16" y="68" textAnchor="middle" className="fill-muted-foreground text-[10px] font-mono">W</text>
            <line
              x1="64" y1="64"
              x2={64 + 36 * Math.sin((tel.heading * Math.PI) / 180)}
              y2={64 - 36 * Math.cos((tel.heading * Math.PI) / 180)}
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="64" cy="64" r="3" fill="var(--primary)" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-base font-mono font-semibold text-primary mt-7">{tel.heading}{'°'}</span>
          </div>
        </div>
      </div>

      {/* Telemetry grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { label: "Altitud", value: `${tel.altitude}`, unit: "m" },
          { label: "Velocidad", value: `${tel.speed}`, unit: "km/h" },
          { label: "Pitch", value: `${tel.pitch}`, unit: "deg" },
          { label: "Roll", value: `${tel.roll}`, unit: "deg" },
          { label: "Lat", value: tel.gpsLat.toFixed(4), unit: "" },
          { label: "Lng", value: tel.gpsLng.toFixed(4), unit: "" },
        ].map((item) => (
          <div key={item.label} className="p-2.5 rounded-lg border border-border bg-background text-center">
            <p className="text-[9px] text-muted-foreground mb-0.5">{item.label}</p>
            <p className="text-sm font-mono font-semibold text-foreground">
              {item.value}
              {item.unit && <span className="text-[9px] text-muted-foreground ml-0.5">{item.unit}</span>}
            </p>
          </div>
        ))}
      </div>

      {/* Consumption info */}
      <div className="border-t border-border pt-4">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
          Consumo
        </p>
        <div className="flex flex-col gap-2">
          {[
            { label: "Tiempo de vuelo", value: formatTime(tel.flightTime) },
            { label: "Distancia", value: `${tel.distanceCovered} km` },
            { label: "Consumo", value: `${tel.fuelRate} kW/h` },
            { label: "Senal", value: `${tel.signalStrength}%` },
            { label: "Viento", value: `${tel.windSpeed} km/h` },
            { label: "Temp. ext.", value: `${tel.temp} C` },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
              <span className="text-[10px] text-muted-foreground">{row.label}</span>
              <span className="text-[11px] font-mono text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Battery bar */}
      <div className="mt-4 p-3 rounded-lg border border-border bg-background">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-muted-foreground">Bateria</span>
          <span className={cn(
            "text-[11px] font-mono font-semibold",
            tel.battery > 50 ? "text-primary" : tel.battery > 20 ? "text-amber-400" : "text-red-400"
          )}>
            {Math.round(tel.battery)}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              tel.battery > 50 ? "bg-primary" : tel.battery > 20 ? "bg-amber-400" : "bg-red-400"
            )}
            style={{ width: `${tel.battery}%` }}
          />
        </div>
      </div>
    </div>
  )
}
