import Link from "next/link";

export function NavBar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-white/10 pb-6 text-sm text-white/80">
      <Link href="/" className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-white">
          ::
        </span>
        <div className="flex flex-col">
          <span className="text-base font-semibold text-white">Dasdasadasasdas</span>
          <span className="text-xs uppercase tracking-[0.3em] text-white/50">
            Chaos Studio
          </span>
        </div>
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        <a className="transition hover:text-white" href="#features">
          Features
        </a>
        <a className="transition hover:text-white" href="#workflow">
          Workflow
        </a>
        <a className="transition hover:text-white" href="#cta">
          Updates
        </a>
      </nav>
      <a
        href="#cta"
        className="inline-flex items-center justify-center rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/80 transition hover:border-white/40 hover:text-white"
      >
        Enter Lab
      </a>
    </header>
  );
}
