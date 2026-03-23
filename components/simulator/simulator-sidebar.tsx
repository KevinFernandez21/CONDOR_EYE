"use client"

import { cn } from "@/lib/utils"
import type { Dispatch, SetStateAction } from "react"

interface Camera {
  id: string
  title: string
  shortTitle: string
  image: string
  mode: string
  specs: Record<string, string>
  status: "EN LINEA" | "CALIBRANDO"
}

interface Params {
  confidenceThreshold: number
  nmsThreshold: number
  maxDetections: number
  trackingEnabled: boolean
  autoAlert: boolean
}

interface SimulatorSidebarProps {
  cameras: Camera[]
  activeCamera: number
  setActiveCamera: (i: number) => void
  sidebarTab: "controls" | "metrics"
  setSidebarTab: (t: "controls" | "metrics") => void
  params: Params
  setParams: Dispatch<SetStateAction<Params>>
  showOverlays: boolean
  setShowOverlays: (v: boolean) => void
}

export function SimulatorSidebar({
  cameras,
  activeCamera,
  setActiveCamera,
  params,
  setParams,
  showOverlays,
  setShowOverlays,
}: SimulatorSidebarProps) {
  const cam = cameras[activeCamera]

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card overflow-y-auto">
      {/* Camera selector */}
      <div className="p-3 border-b border-border">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
          Perspectiva
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {cameras.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveCamera(i)}
              className={cn(
                "flex items-center gap-2 px-2.5 py-2 rounded-md text-[11px] font-medium transition-all border",
                activeCamera === i
                  ? "bg-primary/10 text-primary border-primary/40"
                  : "bg-secondary text-secondary-foreground border-border hover:border-muted-foreground/40"
              )}
            >
              <span className={cn(
                "w-1.5 h-1.5 rounded-full shrink-0",
                c.status === "EN LINEA" ? "bg-primary" : "bg-amber-400"
              )} />
              {c.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Active camera info */}
      <div className="p-3 border-b border-border">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
          Sensor Activo
        </p>
        <p className="text-sm font-medium text-foreground">{cam.title}</p>
        <p className="text-[10px] font-mono text-muted-foreground mt-0.5">{cam.mode}</p>
        <div className="mt-3 flex flex-col gap-1">
          {Object.entries(cam.specs).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground capitalize">{key}</span>
              <span className="text-[10px] font-mono text-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Parameters */}
      <div className="p-3 border-b border-border">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
          Parametros IA
        </p>

        {/* Confidence threshold slider */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-muted-foreground">Confianza min.</span>
            <span className="text-[10px] font-mono text-primary">{(params.confidenceThreshold * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="0.99"
            step="0.01"
            value={params.confidenceThreshold}
            onChange={(e) => setParams((p) => ({ ...p, confidenceThreshold: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* NMS threshold slider */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-muted-foreground">NMS Threshold</span>
            <span className="text-[10px] font-mono text-primary">{(params.nmsThreshold * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.01"
            value={params.nmsThreshold}
            onChange={(e) => setParams((p) => ({ ...p, nmsThreshold: parseFloat(e.target.value) }))}
            className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Max detections */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-muted-foreground">Max detecciones</span>
            <span className="text-[10px] font-mono text-primary">{params.maxDetections}</span>
          </div>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={params.maxDetections}
            onChange={(e) => setParams((p) => ({ ...p, maxDetections: parseInt(e.target.value) }))}
            className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[10px] text-muted-foreground">Tracking</span>
            <button
              onClick={() => setParams((p) => ({ ...p, trackingEnabled: !p.trackingEnabled }))}
              className={cn(
                "w-8 h-4 rounded-full transition-colors relative",
                params.trackingEnabled ? "bg-primary" : "bg-secondary"
              )}
            >
              <span className={cn(
                "absolute top-0.5 w-3 h-3 rounded-full bg-foreground transition-all",
                params.trackingEnabled ? "left-4" : "left-0.5"
              )} />
            </button>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[10px] text-muted-foreground">Auto-alerta</span>
            <button
              onClick={() => setParams((p) => ({ ...p, autoAlert: !p.autoAlert }))}
              className={cn(
                "w-8 h-4 rounded-full transition-colors relative",
                params.autoAlert ? "bg-primary" : "bg-secondary"
              )}
            >
              <span className={cn(
                "absolute top-0.5 w-3 h-3 rounded-full bg-foreground transition-all",
                params.autoAlert ? "left-4" : "left-0.5"
              )} />
            </button>
          </label>
        </div>
      </div>

      {/* Display controls */}
      <div className="p-3">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
          Display
        </p>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[10px] text-muted-foreground">HUD Overlays</span>
          <button
            onClick={() => setShowOverlays(!showOverlays)}
            className={cn(
              "w-8 h-4 rounded-full transition-colors relative",
              showOverlays ? "bg-primary" : "bg-secondary"
            )}
          >
            <span className={cn(
              "absolute top-0.5 w-3 h-3 rounded-full bg-foreground transition-all",
              showOverlays ? "left-4" : "left-0.5"
            )} />
          </button>
        </label>
      </div>
    </aside>
  )
}
