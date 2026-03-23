"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { SimulatorSidebar } from "./simulator-sidebar"
import { SimulatorTelemetry } from "./simulator-telemetry"
import { SimulatorDetections } from "./simulator-detections"
import { SimulatorMetricsPanel } from "./simulator-metrics-panel"

/* ─── Camera definitions ─── */
const cameras = [
  {
    id: "eo",
    title: "Electro-Optica",
    shortTitle: "EO",
    image: "/images/cam-top.jpg",
    mode: "EO/VISIBLE",
    specs: { resolution: "4K", zoom: "30x", altitude: "5,000m" },
    status: "EN LINEA" as const,
  },
  {
    id: "ir",
    title: "Infrarroja FLIR",
    shortTitle: "IR",
    image: "/images/cam-thermal.jpg",
    mode: "IR/THERMAL",
    specs: { resolution: "640x512", sensitivity: "<40mK", range: "Noche/Dia" },
    status: "EN LINEA" as const,
  },
  {
    id: "ms",
    title: "Multiespectral",
    shortTitle: "MS",
    image: "/images/cam-angled.jpg",
    mode: "MULTI/NDVI",
    specs: { bands: "5 Bandas", processing: "IA a bordo", output: "NDVI" },
    status: "CALIBRANDO" as const,
  },
  {
    id: "ai",
    title: "Seguimiento IA",
    shortTitle: "AI",
    image: "/images/cam-tracking.jpg",
    mode: "AI/TRACK",
    specs: { classes: "12", latency: "<120ms", targets: "Multi" },
    status: "EN LINEA" as const,
  },
]

/* ─── Simulated telemetry hook ─── */
export function useTelemetry() {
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
    flightTime: 0, // seconds
    distanceCovered: 187.4,
    fuelRate: 2.1,
    pitch: 2.3,
    roll: -1.1,
    yaw: 142,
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
        flightTime: prev.flightTime + 1,
        distanceCovered: +(prev.distanceCovered + 0.05).toFixed(1),
        fuelRate: +(Math.max(1.5, Math.min(3.0, prev.fuelRate + (Math.random() - 0.5) * 0.2))).toFixed(1),
        pitch: +(prev.pitch + (Math.random() - 0.5) * 1.5).toFixed(1),
        roll: +(prev.roll + (Math.random() - 0.5) * 1.2).toFixed(1),
        yaw: (prev.heading + Math.round((Math.random() - 0.5) * 4) + 360) % 360,
      }))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return data
}

/* ─── Format seconds to HH:MM:SS ─── */
function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

/* ─── Simulated AI parameters ─── */
const defaultParams = {
  confidenceThreshold: 0.75,
  nmsThreshold: 0.45,
  maxDetections: 50,
  trackingEnabled: true,
  autoAlert: true,
}

/* ─── Main Simulator Component ─── */
export function SimulatorView() {
  const [activeCamera, setActiveCamera] = useState(0)
  const [sidebarTab, setSidebarTab] = useState<"controls" | "metrics">("controls")
  const [params, setParams] = useState(defaultParams)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showOverlays, setShowOverlays] = useState(true)

  const telemetry = useTelemetry()

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", onFs)
    return () => document.removeEventListener("fullscreenchange", onFs)
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "1") setActiveCamera(0)
      if (e.key === "2") setActiveCamera(1)
      if (e.key === "3") setActiveCamera(2)
      if (e.key === "4") setActiveCamera(3)
      if (e.key === "f" || e.key === "F") toggleFullscreen()
      if (e.key === "o" || e.key === "O") setShowOverlays((p) => !p)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggleFullscreen])

  const cam = cameras[activeCamera]

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* ── Top bar ── */}
      <header className="shrink-0 flex items-center justify-between px-4 py-2 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                <path d="M12 4C8 4 4 8 2 12c2 0 4 2 5 4 1-2 3-4 5-4s4 2 5 4c1-2 3-4 5-4-2-4-6-8-10-8z" fill="currentColor"/>
                <circle cx="12" cy="10" r="2" fill="currentColor" opacity="0.6"/>
              </svg>
            </div>
            <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
              Condor Eye
            </span>
          </Link>
          <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
            <span className="px-2 py-0.5 rounded bg-secondary">SIMULADOR ISR</span>
            <span>|</span>
            <span>Mision ISR-EC-2026-047</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Mission timer */}
          <div className="hidden md:flex items-center gap-2 text-[10px] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary">EN VIVO</span>
            <span className="text-muted-foreground">{formatTime(telemetry.flightTime)}</span>
          </div>

          {/* Battery */}
          <div className="flex items-center gap-1.5">
            <div className={cn(
              "w-5 h-2.5 rounded-sm border",
              telemetry.battery > 50 ? "border-primary" : telemetry.battery > 20 ? "border-amber-400" : "border-red-400"
            )}>
              <div
                className={cn(
                  "h-full rounded-sm transition-all",
                  telemetry.battery > 50 ? "bg-primary" : telemetry.battery > 20 ? "bg-amber-400" : "bg-red-400"
                )}
                style={{ width: `${telemetry.battery}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">{Math.round(telemetry.battery)}%</span>
          </div>

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded hover:bg-secondary transition-colors"
            aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
              {isFullscreen ? (
                <>
                  <path d="M8 3v3a2 2 0 0 1-2 2H3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 8h-3a2 2 0 0 1-2-2V3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 16h3a2 2 0 0 1 2 2v3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 21v-3a2 2 0 0 1 2-2h3" strokeLinecap="round" strokeLinejoin="round" />
                </>
              ) : (
                <>
                  <path d="M8 3H5a2 2 0 0 0-2 2v3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 16v3a2 2 0 0 0 2 2h3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
            </svg>
          </button>

          {/* Back to landing */}
          <Link
            href="/"
            className="hidden sm:inline-flex text-[11px] text-muted-foreground hover:text-foreground transition-colors"
          >
            Salir
          </Link>
        </div>
      </header>

      {/* ── Main content: sidebar + viewport + panels ── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar: camera selector + controls */}
        <SimulatorSidebar
          cameras={cameras}
          activeCamera={activeCamera}
          setActiveCamera={setActiveCamera}
          sidebarTab={sidebarTab}
          setSidebarTab={setSidebarTab}
          params={params}
          setParams={setParams}
          showOverlays={showOverlays}
          setShowOverlays={setShowOverlays}
        />

        {/* Center: main camera viewport */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Camera viewport */}
          <div className="flex-1 relative bg-background">
            <Image
              src={cam.image}
              alt={cam.title}
              fill
              className="object-cover"
              priority
            />

            {showOverlays && (
              <>
                {/* Scanline */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 4px)",
                  }}
                />

                {/* Top-left HUD */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <div className="px-2.5 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-foreground">
                    {cam.mode} -- CAM {String(activeCamera + 1).padStart(2, "0")}
                  </div>
                  <div className="px-2.5 py-1 bg-background/70 backdrop-blur-sm rounded text-[10px] font-mono text-muted-foreground">
                    {telemetry.gpsLat.toFixed(4)}, {telemetry.gpsLng.toFixed(4)}
                  </div>
                </div>

                {/* Top-right: signal + status */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-background/70 backdrop-blur-sm rounded">
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      cam.status === "EN LINEA" ? "bg-primary animate-pulse" : "bg-amber-400 animate-pulse"
                    )} />
                    <span className="text-[10px] font-mono text-foreground uppercase">{cam.status}</span>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-background/70 backdrop-blur-sm rounded">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="text-[10px] font-mono text-foreground">{telemetry.signalStrength}%</span>
                  </div>
                </div>

                {/* Center crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="text-primary/40">
                    <line x1="32" y1="4" x2="32" y2="22" stroke="currentColor" strokeWidth="1" />
                    <line x1="32" y1="42" x2="32" y2="60" stroke="currentColor" strokeWidth="1" />
                    <line x1="4" y1="32" x2="22" y2="32" stroke="currentColor" strokeWidth="1" />
                    <line x1="42" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="1" />
                    <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1" />
                    <circle cx="32" cy="32" r="2" fill="currentColor" />
                  </svg>
                </div>

                {/* AI bounding boxes (only on AI cam) */}
                {activeCamera === 3 && (
                  <>
                    <div className="absolute top-[18%] left-[22%] w-[14%] h-[18%] border-2 border-primary/80 rounded-sm animate-pulse">
                      <span className="absolute -top-5 left-0 text-[9px] font-mono text-primary bg-background/70 px-1.5 py-0.5 rounded">
                        Vehiculo {(97.3 + (Math.random() - 0.5) * 2).toFixed(1)}%
                      </span>
                    </div>
                    <div className="absolute top-[40%] left-[55%] w-[10%] h-[22%] border-2 border-amber-400/80 rounded-sm animate-pulse" style={{ animationDelay: "0.5s" }}>
                      <span className="absolute -top-5 left-0 text-[9px] font-mono text-amber-400 bg-background/70 px-1.5 py-0.5 rounded">
                        Persona {(94.1 + (Math.random() - 0.5) * 2).toFixed(1)}%
                      </span>
                    </div>
                    <div className="absolute top-[60%] left-[35%] w-[16%] h-[14%] border-2 border-primary/60 rounded-sm animate-pulse" style={{ animationDelay: "1s" }}>
                      <span className="absolute -top-5 left-0 text-[9px] font-mono text-primary bg-background/70 px-1.5 py-0.5 rounded">
                        Vehiculo {(91.5 + (Math.random() - 0.5) * 2).toFixed(1)}%
                      </span>
                    </div>
                  </>
                )}

                {/* Bottom HUD bar */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded">
                      ALT {telemetry.altitude}m
                    </span>
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded">
                      HDG {telemetry.heading}{'°'}
                    </span>
                    <span className="text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded">
                      SPD {telemetry.speed} km/h
                    </span>
                    <span className="hidden sm:inline text-[10px] font-mono text-foreground bg-background/70 backdrop-blur-sm px-2.5 py-1 rounded">
                      PITCH {telemetry.pitch}{'°'} ROLL {telemetry.roll}{'°'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-500/80 backdrop-blur-sm rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
                    <span className="text-[10px] font-mono text-foreground font-semibold">REC</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bottom strip: camera quick-switch */}
          <div className="shrink-0 flex items-center gap-1 px-3 py-2 bg-card border-t border-border overflow-x-auto">
            {cameras.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActiveCamera(i)}
                className={cn(
                  "relative shrink-0 w-24 h-14 rounded-md overflow-hidden border-2 transition-all",
                  activeCamera === i ? "border-primary" : "border-border hover:border-muted-foreground/40"
                )}
              >
                <Image src={c.image} alt={c.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-background/40" />
                <span className="absolute bottom-0.5 left-1 text-[8px] font-mono text-foreground">
                  {c.shortTitle}
                </span>
                {activeCamera === i && (
                  <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
            <div className="ml-auto hidden md:flex items-center gap-3 text-[9px] font-mono text-muted-foreground">
              <span className="px-1.5 py-0.5 rounded bg-secondary">1-4</span> Cambiar cam
              <span className="px-1.5 py-0.5 rounded bg-secondary">F</span> Fullscreen
              <span className="px-1.5 py-0.5 rounded bg-secondary">O</span> Overlays
            </div>
          </div>
        </div>

        {/* Right panel: detections + telemetry + metrics */}
        <div className="hidden lg:flex flex-col w-80 border-l border-border bg-card overflow-hidden">
          {/* Panel tab switcher */}
          <div className="shrink-0 flex border-b border-border">
            {(["detections", "telemetry", "metrics"] as const).map((tab) => (
              <PanelTabButton key={tab} tab={tab} />
            ))}
          </div>
          {/* Panel content */}
          <RightPanelContent telemetry={telemetry} params={params} />
        </div>
      </div>
    </div>
  )
}

/* ─── Right panel uses its own internal state ─── */
function PanelTabButton({ tab }: { tab: string }) {
  return null // Placeholder - actual implementation below
}

function RightPanelContent({ telemetry, params }: { telemetry: ReturnType<typeof useTelemetry>; params: typeof defaultParams }) {
  const [activeTab, setActiveTab] = useState<"detections" | "telemetry" | "metrics">("detections")

  return (
    <>
      {/* Tab switcher - re-implement inline */}
      <div className="shrink-0 flex border-b border-border -mt-[1px]">
        {(["detections", "telemetry", "metrics"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-2.5 text-[10px] font-mono uppercase tracking-wider transition-colors border-b-2",
              activeTab === tab
                ? "text-primary border-primary bg-primary/5"
                : "text-muted-foreground border-transparent hover:text-foreground"
            )}
          >
            {tab === "detections" ? "Detecciones" : tab === "telemetry" ? "Telemetria" : "Metricas"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "detections" && <SimulatorDetections confidenceThreshold={params.confidenceThreshold} />}
        {activeTab === "telemetry" && <SimulatorTelemetry telemetry={telemetry} />}
        {activeTab === "metrics" && <SimulatorMetricsPanel />}
      </div>
    </>
  )
}
