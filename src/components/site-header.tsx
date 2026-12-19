import { Link } from "@tanstack/react-router";

const linkClass =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="font-display text-base font-extrabold tracking-tight sm:text-lg">
          AVTO<span className="text-primary">LOYIHA</span>
        </Link>
        <nav className="flex items-center gap-5 sm:gap-8" aria-label="Asosiy menyu">
          <Link to="/mashinalar" className={linkClass}>
            Mashinalar
          </Link>
          <Link to="/aloqa" className={linkClass}>
            Aloqa
          </Link>
        </nav>
      </div>
    </header>
  );
}
