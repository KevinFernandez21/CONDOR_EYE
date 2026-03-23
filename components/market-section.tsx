"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

const marketData = [
  { name: "LATAM 2024", value: 3581.4, fill: "var(--chart-3)" },
  { name: "LATAM 2030", value: 8507.6, fill: "var(--chart-1)" },
  { name: "Global ISR 2024", value: 65700, fill: "var(--chart-3)" },
  { name: "Global ISR 2030", value: 92300, fill: "var(--chart-1)" },
]

const latamData = [
  { year: "2024", value: 3581 },
  { year: "2025", value: 4136 },
  { year: "2026", value: 4777 },
  { year: "2027", value: 5517 },
  { year: "2028", value: 6372 },
  { year: "2029", value: 7359 },
  { year: "2030", value: 8508 },
]

export function MarketSection() {
  return (
    <section id="mercado" className="py-24 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
            Oportunidad de Mercado
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
            Un mercado de $92.3B en plena expansion
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            America Latina se proyecta como una de las regiones con mayor crecimiento en adopcion
            de drones, con un CAGR del 15.5% entre 2025 y 2030.
          </p>
        </div>

        {/* Market size comparison */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* LATAM growth chart */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6">
              Proyeccion Mercado LATAM (USD M)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={latamData} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={{ stroke: "var(--border)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--foreground)",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}M`, "Ingresos"]}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {latamData.map((entry, index) => (
                      <Cell
                        key={entry.year}
                        fill={index === latamData.length - 1 ? "var(--chart-1)" : "var(--chart-3)"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Market data cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                region: "America Latina",
                current: "$3,581M",
                projected: "$8,508M",
                cagr: "15.5%",
                year: "2030",
              },
              {
                region: "Global ISR",
                current: "$65,700M",
                projected: "$92,300M",
                cagr: "5.9%",
                year: "2030",
              },
              {
                region: "Global UAV OEM",
                current: "$26,120M",
                projected: "$40,560M",
                cagr: "9.2%",
                year: "2030",
              },
            ].map((item) => (
              <div
                key={item.region}
                className="p-5 rounded-xl border border-border bg-card flex-1"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">{item.region}</span>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                    CAGR {item.cagr}
                  </span>
                </div>
                <div className="flex items-end gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">2024</p>
                    <p className="text-lg font-mono text-muted-foreground">{item.current}</p>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <svg width="40" height="12" viewBox="0 0 40 12" className="text-primary">
                      <path d="M0 6h34l-5-5M34 6l-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{item.year}</p>
                    <p className="text-lg font-mono text-primary font-semibold">{item.projected}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Competitors note */}
            <div className="p-5 rounded-xl border border-primary/20 bg-primary/5">
              <p className="text-sm text-foreground font-medium">Competencia Regional</p>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Brasil (Harpia/Embraer + Elbit, Santos Lab), Colombia (Navigator X2, Iris),
                Chile (Lascar). Ecuador puede capitalizar especializacion en territorios remotos
                y modelo de costos optimizado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
