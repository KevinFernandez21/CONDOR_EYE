export function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
              <path d="M12 4C8 4 4 8 2 12c2 0 4 2 5 4 1-2 3-4 5-4s4 2 5 4c1-2 3-4 5-4-2-4-6-8-10-8z" fill="currentColor"/>
              <circle cx="12" cy="10" r="2" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>
          <span className="text-sm text-muted-foreground">Condor Eye</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Plataforma ISR con inteligencia artificial. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Docs
          </a>
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            API
          </a>
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  )
}
