export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-medium text-white/70">
        Dasdasadasasdas - Chaos Composition Studio
      </p>
      <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em]">
        <a href="#" className="transition hover:text-white/90">
          Release Notes
        </a>
        <a href="#" className="transition hover:text-white/90">
          Community
        </a>
        <a href="#" className="transition hover:text-white/90">
          Experiments API
        </a>
      </div>
    </footer>
  );
}
