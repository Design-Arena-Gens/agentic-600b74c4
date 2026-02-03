export function CTASection() {
  return (
    <section className="mt-24 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-[1px]">
      <div className="relative rounded-[inherit] bg-[#050313]/80 px-8 py-12 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,_rgba(103,232,249,0.25),_transparent_60%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_30%,_rgba(157,93,246,0.28),_transparent_65%)]" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
              Early Access Wave
            </span>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Join the builders turning stray syllables into full-spectrum systems.
            </h2>
            <p className="text-base text-white/75">
              We ship weekly drops featuring export presets, performance packs, and experimental
              motion shaders. Get the release notes direct in your inbox.
            </p>
          </div>
          <form className="flex w-full max-w-md flex-col gap-3 text-sm">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                placeholder="you@studio.com"
                className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Get Updates
              </button>
            </div>
            <p className="text-xs text-white/60">
              No spam. Just luminous research notes, live session invites, and creative recipes.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

