import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm font-extrabold">
          AVTO<span className="text-primary">LOYIHA</span>
        </p>
        <nav className="flex gap-6 text-sm text-muted-foreground" aria-label="Quyi menyu">
          <Link to="/mashinalar" className="hover:text-foreground">
            Mashinalar
          </Link>
          <Link to="/aloqa" className="hover:text-foreground">
            Aloqa
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">© Avtoloyiha</p>
      </div>
    </footer>
  );
}
