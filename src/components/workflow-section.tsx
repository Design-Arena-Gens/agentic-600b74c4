const steps = [
  {
    label: "1",
    title: "Capture chaos",
    detail: "Drop any stray lyric, prompt fragment, or notebook scribble into the input core.",
  },
  {
    label: "2",
    title: "Decode resonance",
    detail: "The engine harmonises palettes, sonic waves, and prompt language in milliseconds.",
  },
  {
    label: "3",
    title: "Ship creative systems",
    detail: "Export colors, copy prompts, and feed wave arrays straight into your toolchain.",
  },
];

export function WorkflowSection() {
  return (
    <section className="mt-24 grid gap-10 rounded-3xl border border-white/10 bg-black/40 p-10 text-white/80">
      <header className="flex flex-col gap-3 text-left">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
          Flow Diagram
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          From raw noise to launch-ready assets in under a minute.
        </h2>
        <p className="max-w-2xl text-base">
          Out-of-the-box export recipes let you plug Dasdasadasasdas into design tools, DAWs,
          and creative-coding pipelines with zero extra wiring.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <article
            key={step.title}
            className="relative flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-6"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-black/40 text-lg font-semibold text-white">
              {step.label}
            </span>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="text-sm leading-relaxed text-white/70">{step.detail}</p>
            {index < steps.length - 1 ? (
              <div className="absolute inset-y-10 -right-3 hidden w-px bg-gradient-to-b from-transparent via-white/30 to-transparent md:block" />
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

