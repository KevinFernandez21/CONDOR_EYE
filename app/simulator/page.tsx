import { SimulatorView } from "@/components/simulator/simulator-view"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Condor Eye | Simulador ISR Interactivo",
  description: "Simulador en tiempo real con perspectivas de camara, detecciones IA, telemetria y metricas de modelo.",
}

export default function SimulatorPage() {
  return <SimulatorView />
}
