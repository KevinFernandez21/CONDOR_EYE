export function ContactSection() {
  return (
    <section id="contacto" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-mono text-primary tracking-wider uppercase mb-4">
          Siguiente Paso
        </p>
        <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground text-balance">
          Lleva la vigilancia aerea al siguiente nivel
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed text-lg max-w-2xl mx-auto">
          Solicita acceso a la plataforma completa. Configura tus modelos, conecta tus sensores
          y comienza a operar misiones ISR con inteligencia artificial en tiempo real.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:demo@aerovigil.ec"
            className="px-8 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity text-sm"
          >
            Solicitar Demo Completa
          </a>
          <a
            href="#"
            className="px-8 py-3.5 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors text-sm"
          >
            Ver Documentacion API
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="p-5 rounded-xl border border-border bg-background">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">Plataforma</p>
            <p className="text-sm text-foreground">SaaS + Edge Deployment</p>
          </div>
          <div className="p-5 rounded-xl border border-border bg-background">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">Soporte</p>
            <p className="text-sm text-foreground">soporte@aerovigil.ec</p>
          </div>
          <div className="p-5 rounded-xl border border-border bg-background">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">Version</p>
            <p className="text-sm text-primary font-medium font-mono">v2.0 -- Production Ready</p>
          </div>
        </div>
      </div>
    </section>
  )
}
